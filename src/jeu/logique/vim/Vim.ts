/* Un petit Vim, assez complet pour les combats : mode Normal et Insertion, opérateurs d et c,
   r, x, ~, p, annulation (u) et répétition (.). */

import { analyserCommande } from './analyse';
import { classeCaractere, derniereColonne, premierNonBlanc } from './caracteres';
import { mouvement, objetTexte } from './mouvements';

export class Vim {
  /* Le texte, ligne par ligne, et la position du curseur. */
  L!: string[];
  r = 0;
  c = 0;
  /* La colonne voulue : j et k y reviennent après une ligne plus courte. */
  want = 0;
  mode: 'normal' | 'insert' = 'normal';
  /* Les touches de la commande en cours de frappe (3, d, 2w…). */
  t: string[] = [];
  /* Les états précédents, pour u. */
  undo: { L: string[]; r: number; c: number }[] = [];
  /* La dernière modification, pour la rejouer avec « . » ; rec l’enregistre pendant qu’on la tape. */
  last: string[] | null = null;
  rec: string[] | null = null;
  replay = false;
  /* Le registre : ce que d, c et x ont retiré, pour p. */
  reg = '';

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
  }

  setPos(r: number, c: number, want?: number) {
    this.r = r;
    this.c = c;
    this.want = want === undefined ? c : want;
  }

  /* Une touche, comme la recevrait Vim. */
  key(k) {
    if (this.mode === 'insert') return this.ins(k);
    if (k === '<Esc>') {
      this.t = [];
      return;
    }

    this.t.push(k);
    const p = analyserCommande(this.t);
    if (p === 'more') return;
    const toks = this.t;
    this.t = [];
    if (p !== 'bad') this.exec(p, toks);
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
      for (const k of this.last) this.key(k);
      this.replay = false;
      return true;
    }

    if (p.type === 'move') {
      const t = mouvement(L, r, c, this.want, p.m, p.n, false);
      if (!t) return false;
      this.setPos(t.r, t.c, t.want);
      return true;
    }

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
        this.reg = line.slice(c, c + n);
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
        L[r] = L[r].slice(0, c - n) + L[r].slice(c);
        this.setPos(r, c - n);
        break;
      }
      case 'p': {
        if (!this.reg) {
          ok = false;
          break;
        }

        const at = Math.min(c + 1, L[r].length);
        L[r] = L[r].slice(0, at) + this.reg + L[r].slice(at);
        this.setPos(r, at + this.reg.length - 1);
        break;
      }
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
    if (p.lineop) {
      if (p.op === 'd') {
        this.reg = L[r];
        L[r] = '';
        this.setPos(r, 0);
        return true;
      }

      L[r] = '';
      this.setPos(r, 0);
      this.mode = 'insert';
      return true;
    }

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

  /* Retire les colonnes s à e de la ligne r (dans le registre) ; c passe ensuite en Insertion. */
  opRange(op, r, s, e) {
    const L = this.L;
    this.reg = L[r].slice(s, Math.max(s, e));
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
      this.setPos(r, Math.max(0, Math.min(c - 1, derniereColonne(L, r))));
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
