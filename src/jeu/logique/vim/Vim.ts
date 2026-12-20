/* Un petit Vim, assez complet pour les combats : modes Normal, Insertion et Visuel, opérateurs d, c, y,
   > , < et g~, r, x, ~, p et P, annulation (u) et répétition (.). Le mode Visuel est dans visuel.ts. */

import { analyserCommande } from './analyse';
import { estChiffre } from './caracteres';
import { classeCaractere, derniereColonne, premierNonBlanc } from './caracteres';
import { mouvement, objetTexte } from './mouvements';
import type { GenreVisuel } from '../types';
import type { RejeuVisuel, Selection } from './visuel';
import {
  decalerLigne,
  entrerEnVisuel,
  finirInsertionEnBloc,
  rallumer,
  rejouerVisuel,
  toucheVisuelle
} from './visuel';

/** Une insertion en bloc ({Ctrl}{v} puis {I}, {A} ou {c}) : ce qu’il faudra recopier sur les autres lignes. */
export interface InsertionEnBloc {
  r1: number;
  r2: number;
  col: number;
  /* La colonne de gauche du bloc. */
  debut: number;
  /* La première ligne avant l’insertion. */
  ligne: string;
  /* {I} et {A} : après {Échap}, le curseur revient au coin du bloc ; après {c}, il reste au bout du texte écrit. */
  ajout: boolean;
  /* {A} : compléter de blancs les lignes trop courtes ; fin : {A} après {$}, au bout de chaque ligne. */
  pad: boolean;
  fin?: boolean;
}

/** Un registre nommé (a à z) ou le registre 0 : une copie de ce que le registre sans nom tenait au moment de l’écriture. */
export interface Registre {
  texte: string;
  lignes: boolean;
  bloc: boolean;
  largeur: number;
}

/** Les noms de registre acceptés après {"} : a à z, 0 (la dernière copie) et _ (le trou noir). {A} et les autres sont refusés. */
export const estNomDeRegistre = (k: string) => /^[a-z0_]$/.test(k);

export class Vim {
  /* Le texte, ligne par ligne, et la position du curseur. */
  L!: string[];
  r = 0;
  c = 0;
  /* La colonne voulue : j et k y reviennent après une ligne plus courte. */
  want = 0;
  mode: 'normal' | 'insert' | 'visual' = 'normal';
  /* La sélection en cours (en mode Visuel), la dernière (pour {g}{v}), la dernière opération en Visuel (pour {.}),
     et l’insertion en bloc en cours. */
  sel: Selection | null = null;
  derniereSel: { sel: Selection; r: number; c: number; want: number } | null = null;
  dernierVisuel: RejeuVisuel | null = null;
  bloc: InsertionEnBloc | null = null;
  /* Les touches de la commande en cours de frappe (3, d, 2w…). */
  t: string[] = [];
  /* Les états précédents, pour u. */
  undo: { L: string[]; r: number; c: number }[] = [];
  /* La dernière modification, pour la rejouer avec « . » ; rec l’enregistre pendant qu’on la tape. */
  last: string[] | null = null;
  rec: string[] | null = null;
  replay = false;
  /* Le registre : ce que d, c, x et y ont pris, pour p et P. regLignes : il tient des lignes entières
     (dd, yy, dj…), séparées par « \n », que p et P posent comme des lignes. */
  reg = '';
  regLignes = false;
  /* Le registre tient un bloc ({Ctrl}{v} puis {y}) : une colonne de morceaux, de largeurBloc caractères. */
  regBloc = false;
  largeurBloc = 0;
  /* Les registres nommés (a à z) et le registre 0, que seule une copie sans nom remplit. Le registre sans nom,
     ci-dessus, reste celui de p : il suit la dernière écriture, nommée ou non. */
  nommes: Record<string, Registre> = {};
  /* Le registre demandé par la commande en cours ({"}{a}{y}{w}), ou null. */
  cible: string | null = null;

  constructor(lines: string[]) {
    this.reset(lines);
  }

  /* Repart d’un texte neuf, en mode Normal, sans historique. */
  reset(lines) {
    this.L = lines.slice();
    this.r = 0;
    this.c = 0;
    this.want = 0;
    this.mode = 'normal';
    this.t = [];
    this.undo = [];
    this.last = null;
    this.rec = null;
    this.replay = false;
    this.reg = '';
    this.regLignes = false;
    this.regBloc = false;
    this.largeurBloc = 0;
    this.nommes = {};
    this.cible = null;
    this.sel = null;
    this.derniereSel = null;
    this.dernierVisuel = null;
    this.bloc = null;
  }

  /** Le genre de la sélection en cours, ou null hors du mode Visuel. */
  get visuel(): GenreVisuel | null {
    return this.mode === 'visual' && this.sel ? this.sel.genre : null;
  }

  setPos(r: number, c: number, want?: number) {
    this.r = r;
    this.c = c;
    this.want = want === undefined ? c : want;
  }

  /* Une touche, comme la recevrait Vim. */
  key(k) {
    if (this.mode === 'insert') return this.ins(k);
    if (this.mode === 'visual') return toucheVisuelle(this, k);
    if (k === '<Esc>') {
      this.t = [];
      return;
    }

    this.t.push(k);
    /* {"}{a} se glisse avant le compte ou après lui ({"}{a}{3}{y}{w}, {3}{"}{a}{y}{w}) : on le retire pour lire le reste. */
    let t = this.t,
      nom: string | null = null;
    let i = 0;
    while (i < t.length && estChiffre(t[i]) && !(t[i] === '0' && i === 0)) i++;
    if (t[i] === '"') {
      if (i + 1 >= t.length) return;
      if (!estNomDeRegistre(t[i + 1])) {
        this.t = [];
        return;
      }

      nom = t[i + 1];
      t = [...t.slice(0, i), ...t.slice(i + 2)];
    }

    const p = analyserCommande(t);
    if (p === 'more') return;
    const toks = this.t;
    this.t = [];
    if (p === 'bad') return;
    this.cible = nom;
    try {
      this.exec(p, toks);
    } finally {
      this.cible = null;
    }
  }

  /* Exécute une commande complète (voir analyserCommande). */
  exec(p, toks) {
    const L = this.L,
      r = this.r,
      c = this.c;
    if (p.type === 'u') {
      const s = this.undo.pop();
      if (!s) return false;
      this.L = s.L;
      this.setPos(s.r, Math.min(s.c, derniereColonne(s.L, s.r)));
      return true;
    }

    if (p.type === '.') {
      if (!this.last || this.replay) return false;
      this.replay = true;
      if (this.last[0] === '<visuel>') rejouerVisuel(this, this.last.slice(1));
      else for (const k of this.last) this.key(k);
      this.replay = false;
      return true;
    }

    if (p.type === 'visuel') {
      entrerEnVisuel(this, p.k);
      return true;
    }

    if (p.type === 'gv') return rallumer(this);

    if (p.type === 'move') {
      const t = mouvement(L, r, c, this.want, p.m, p.n, false);
      if (!t) return false;
      this.setPos(t.r, t.c, t.want);
      return true;
    }

    /* Copier ne change pas le texte : ni annulation, ni « . ». */
    if (p.type === 'Y' || (p.type === 'op' && p.op === 'y')) return this.copier(p);

    this.undo.push({ L: L.slice(), r, c });
    let ok = true;
    switch (p.type) {
      case 'x': {
        const line = L[r];
        if (!line.length) {
          ok = false;
          break;
        }

        const n = Math.min(p.n || 1, line.length - c);
        this.prendre(line.slice(c, c + n));
        L[r] = line.slice(0, c) + line.slice(c + n);
        this.setPos(r, Math.min(c, derniereColonne(L, r)));
        break;
      }
      case 'X': {
        if (c === 0) {
          ok = false;
          break;
        }

        const n = Math.min(p.n || 1, c);
        this.prendre(L[r].slice(c - n, c));
        L[r] = L[r].slice(0, c - n) + L[r].slice(c);
        this.setPos(r, c - n);
        break;
      }
      case 'p':
      case 'P':
        ok = this.cible
          ? this.collerRegistre(this.cible, p.type === 'P', p.n || 1)
          : this.coller(p.type === 'P', p.n || 1);
        break;
      case '~': {
        const line = L[r];
        if (!line.length) {
          ok = false;
          break;
        }

        const n = Math.min(p.n || 1, line.length - c);
        const seg = [...line.slice(c, c + n)]
          .map(ch => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
          .join('');
        L[r] = line.slice(0, c) + seg + line.slice(c + n);
        this.setPos(r, Math.min(c + n, derniereColonne(L, r)));
        break;
      }
      case 'D':
        ok = this.opRange('d', r, c, L[r].length);
        break;
      case 'C':
        ok = this.opRange('c', r, c, L[r].length);
        break;
      case 's':
        ok = this.opRange('c', r, c, Math.min(L[r].length, c + (p.n || 1)));
        break;
      case 'r': {
        const n = p.n || 1;
        if (c + n > L[r].length) {
          ok = false;
          break;
        }

        L[r] = L[r].slice(0, c) + p.arg.repeat(n) + L[r].slice(c + n);
        this.setPos(r, c + n - 1);
        break;
      }
      case 'i':
        this.mode = 'insert';
        break;
      case 'a':
        this.c = Math.min(c + 1, L[r].length);
        this.mode = 'insert';
        break;
      case 'I':
        this.c = premierNonBlanc(L[r]);
        this.mode = 'insert';
        break;
      case 'A':
        this.c = L[r].length;
        this.mode = 'insert';
        break;
      case 'o':
        L.splice(r + 1, 0, '');
        this.setPos(r + 1, 0);
        this.mode = 'insert';
        break;
      case 'O':
        L.splice(r, 0, '');
        this.setPos(r, 0);
        this.mode = 'insert';
        break;
      case 'op':
        ok = this.op(p);
        break;
    }

    if (!ok) {
      this.undo.pop();
      return false;
    }

    if (!this.replay) {
      if (this.mode === 'insert') this.rec = toks.slice();
      else this.last = toks.slice();
    }

    return true;
  }

  /* Un opérateur (d, c) appliqué à un mouvement, à un objet de texte, ou à la ligne (dd, cc). */
  op(p) {
    const L = this.L,
      r = this.r,
      c = this.c;
    if (p.op === '>' || p.op === '<') return this.decaler(p);
    if (p.op === 'g~') return this.inverserCasse(p);
    if (p.lineop) return this.opLignes(p.op, r, Math.min(L.length - 1, r + (p.n || 1) - 1));

    if (p.obj) {
      const o = objetTexte(L, r, c, p.obj.kind, p.obj.ch);
      if (!o) return false;
      return this.opRange(p.op, r, o.s, o.e + 1);
    }

    let m = p.m;
    if (p.op === 'c' && m.key === 'w' && classeCaractere(L[r][c]) !== 0) {
      if ((p.n || 1) === 1 && classeCaractere(L[r][c + 1]) !== classeCaractere(L[r][c]))
        return this.opRange('c', r, c, c + 1);
      m = { key: 'e' };
    }

    const t = mouvement(L, r, c, this.want, m, p.n, true);
    if (!t) return false;
    /* j, k, gg et G emportent des lignes entières. */
    if (t.line) return this.opLignes(p.op, Math.min(r, t.r), Math.max(r, t.r));
    let s, e;
    if (t.r > r || t.stuck) {
      s = c;
      e = L[r].length;
    } else if (t.r < r) {
      s = 0;
      e = c;
    } else {
      s = Math.min(c, t.c);
      e = Math.max(c, t.c) + (t.incl ? 1 : 0);
    }

    return this.opRange(p.op, r, s, e);
  }

  /* {>}{>}, {<}{<}, {>} suivi d’un mouvement : des lignes entières se décalent de deux espaces. */
  decaler(p) {
    const L = this.L,
      r = this.r;
    let haut = r,
      bas = Math.min(L.length - 1, r + (p.n || 1) - 1);
    if (!p.lineop) {
      const t = p.obj ? null : mouvement(L, r, this.c, this.want, p.m, p.n, true);
      if (!t) return false;
      haut = Math.min(r, t.r);
      bas = Math.max(r, t.r);
    }

    for (let i = haut; i <= bas; i++) L[i] = decalerLigne(L[i], p.op === '>' ? 1 : -1);
    this.setPos(haut, premierNonBlanc(L[haut]));
    return true;
  }

  /* {g}{~} : retourne la casse de ce que vise le mouvement ; le curseur va au début. */
  inverserCasse(p) {
    const L = this.L,
      r = this.r,
      c = this.c;
    const inv = (s: string) =>
      [...s].map(ch => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase())).join('');
    let haut = r,
      bas = r,
      s = 0,
      e = L[r].length;
    if (p.lineop) bas = Math.min(L.length - 1, r + (p.n || 1) - 1);
    else if (p.obj) {
      const o = objetTexte(L, r, c, p.obj.kind, p.obj.ch);
      if (!o) return false;
      s = o.s;
      e = o.e + 1;
    } else {
      const t = mouvement(L, r, c, this.want, p.m, p.n, true);
      if (!t) return false;
      if (t.line) {
        haut = Math.min(r, t.r);
        bas = Math.max(r, t.r);
      } else if (t.r > r || t.stuck) s = c;
      else if (t.r < r) e = c;
      else {
        s = Math.min(c, t.c);
        e = Math.max(c, t.c) + (t.incl ? 1 : 0);
      }
    }

    if (haut !== bas || p.lineop || (p.m && mouvement(L, r, c, this.want, p.m, p.n, true)?.line)) {
      for (let i = haut; i <= bas; i++) L[i] = inv(L[i]);
      this.setPos(haut, p.lineop ? c : Math.min(c, derniereColonne(L, haut)));
      return true;
    }

    L[r] = L[r].slice(0, s) + inv(L[r].slice(s, e)) + L[r].slice(e);
    this.setPos(r, s);
    return true;
  }

  /* Met un morceau de ligne (ou des lignes entières) dans le registre. */
  prendre(texte: string, lignes = false, copie = false, largeurBloc = 0) {
    const nom = this.cible;
    /* Le trou noir ne garde rien : ni le registre sans nom, ni le 0. */
    if (nom === '_') return;
    this.reg = texte;
    this.regLignes = lignes;
    this.regBloc = largeurBloc > 0;
    this.largeurBloc = largeurBloc;
    const registre = { texte, lignes, bloc: largeurBloc > 0, largeur: largeurBloc };
    if (nom) this.nommes[nom] = registre;
    else if (copie) this.nommes['0'] = registre;
  }

  /* {p} et {P} avec {"}{a} : pose le registre demandé, sans changer le registre sans nom. Faux si le registre est vide. */
  collerRegistre(nom: string, avant: boolean, n: number) {
    const g = nom === '_' ? undefined : this.nommes[nom];
    if (!g || (!g.texte && !g.lignes)) return false;
    const sauve = [this.reg, this.regLignes, this.regBloc, this.largeurBloc] as const;
    [this.reg, this.regLignes, this.regBloc, this.largeurBloc] = [g.texte, g.lignes, g.bloc, g.largeur];
    const ok = this.coller(avant, n);
    [this.reg, this.regLignes, this.regBloc, this.largeurBloc] = sauve;
    return ok;
  }

  /* y : copie ce que viserait d, sans rien changer ; le curseur va au début de ce qu’on a copié. */
  copier(p) {
    const L = this.L,
      r = this.r,
      c = this.c;
    if (p.type === 'Y' || p.lineop) {
      this.prendre(L.slice(r, Math.min(L.length, r + (p.n || 1))).join('\n'), true, true);
      return true;
    }

    if (p.obj) {
      const o = objetTexte(L, r, c, p.obj.kind, p.obj.ch);
      if (!o) return false;
      this.prendre(L[r].slice(o.s, o.e + 1), false, true);
      this.setPos(r, o.s);
      return true;
    }

    const t = mouvement(L, r, c, this.want, p.m, p.n, true);
    if (!t) return false;
    if (t.line) {
      const haut = Math.min(r, t.r);
      this.prendre(L.slice(haut, Math.max(r, t.r) + 1).join('\n'), true, true);
      if (t.r < r) this.setPos(t.r, t.c, t.want);
      return true;
    }

    let s, e;
    if (t.r > r || t.stuck) {
      s = c;
      e = L[r].length;
    } else if (t.r < r) {
      s = 0;
      e = c;
    } else {
      s = Math.min(c, t.c);
      e = Math.max(c, t.c) + (t.incl ? 1 : 0);
    }

    this.prendre(L[r].slice(s, Math.max(s, e)), false, true);
    this.setPos(r, s);
    return true;
  }

  /* dd, cc, dj… : les lignes de haut à bas entrent dans le registre ; d les retire, c en laisse
     une vide où écrire. Comme Vim, un texte ne descend jamais sous une ligne vide. */
  opLignes(op, haut, bas) {
    const L = this.L;
    this.prendre(L.slice(haut, bas + 1).join('\n'), true);
    if (op === 'c') {
      L.splice(haut, bas - haut + 1, '');
      this.setPos(haut, 0);
      this.mode = 'insert';
      return true;
    }

    L.splice(haut, bas - haut + 1);
    if (!L.length) L.push('');
    const nr = Math.min(haut, L.length - 1);
    this.setPos(nr, premierNonBlanc(L[nr]));
    return true;
  }

  /* p colle après le curseur, P avant ; des lignes entières se collent en dessous ou au-dessus. */
  coller(avant: boolean, n: number) {
    const L = this.L,
      r = this.r,
      c = this.c;
    if (!this.reg && !this.regLignes) return false;
    if (this.regBloc) return this.collerBloc(avant, n);
    if (this.regLignes) {
      const lignes = this.reg.split('\n');
      const bloc = Array.from({ length: n }, () => lignes).flat();
      const at = avant ? r : r + 1;
      L.splice(at, 0, ...bloc);
      this.setPos(at, premierNonBlanc(L[at]));
      return true;
    }

    const texte = this.reg.repeat(n);
    const at = avant ? c : Math.min(c + 1, L[r].length);
    L[r] = L[r].slice(0, at) + texte + L[r].slice(at);
    this.setPos(r, at + texte.length - 1);
    return true;
  }

  /* Un bloc se colle en colonne : un morceau par ligne, à partir du curseur, chacun complété à la largeur du bloc. */
  collerBloc(avant: boolean, n: number) {
    const L = this.L,
      r = this.r,
      col = avant ? this.c : Math.min(this.c + 1, L[r].length),
      morceaux = this.reg.split('\n');
    morceaux.forEach((m, i) => {
      const rr = r + i;
      if (rr >= L.length) L.push('');
      const ligne = L[rr].padEnd(col, ' '),
        apres = ligne.slice(col),
        texte = Array.from({ length: n }, () => m.padEnd(this.largeurBloc, ' ')).join('');
      L[rr] = ligne.slice(0, col) + (apres.length ? texte : texte.trimEnd()) + apres;
    });
    this.setPos(r, col);
    return true;
  }

  /* Retire les colonnes s à e de la ligne r (dans le registre) ; c passe ensuite en Insertion. */
  opRange(op, r, s, e) {
    const L = this.L;
    this.prendre(L[r].slice(s, Math.max(s, e)));
    L[r] = L[r].slice(0, s) + L[r].slice(Math.max(s, e));
    if (op === 'c') {
      this.setPos(r, s);
      this.mode = 'insert';
    } else this.setPos(r, Math.min(s, derniereColonne(L, r)));
    return true;
  }

  /* Une touche en mode Insertion : un caractère, Effacer, Entrée, ou Échap pour revenir en Normal. */
  ins(k) {
    if (this.rec && !this.replay) this.rec.push(k);
    const L = this.L,
      r = this.r,
      c = this.c;
    if (k === '<Esc>') {
      this.mode = 'normal';
      const b = this.bloc;
      if (b) finirInsertionEnBloc(this);
      if (b?.ajout) this.setPos(b.r1, Math.min(b.debut, derniereColonne(this.L, b.r1)));
      else this.setPos(r, Math.max(0, Math.min(c - 1, derniereColonne(L, r))));
      if (this.rec && !this.replay) {
        this.last = this.rec;
        this.rec = null;
      }

      return;
    }

    if (k === '<BS>') {
      if (c > 0) {
        L[r] = L[r].slice(0, c - 1) + L[r].slice(c);
        this.c = c - 1;
      }

      return;
    }

    if (k.length === 1) {
      L[r] = L[r].slice(0, c) + k + L[r].slice(c);
      this.c = c + 1;
    }
  }
}
