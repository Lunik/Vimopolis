/* Le mode Visuel du petit Vim : {v} par caractères, {V} par lignes, {Ctrl}{v} par bloc.
   On choisit d’abord : les mouvements déplacent le curseur, l’ancre reste où {v} l’a posée, et tout ce qui
   va de l’une à l’autre est sélectionné. On agit ensuite : {d} {x} {y} {c} {s} {r} {~} {u} {U} {>} {<} {p},
   et en bloc {I} et {A}, qui écrivent la même chose sur chaque ligne.
   Les réglages sont ceux de Vimopolis : shiftwidth=2, expandtab, et selection=inclusive comme Vim. */

import type { GenreVisuel } from '../types';
import type { Vim } from './Vim';
import { analyserCommande } from './analyse';
import { derniereColonne, estChiffre, premierNonBlanc } from './caracteres';
import { mouvement } from './mouvements';

/** Le décalage d’un {>} : deux espaces, comme partout dans Vimopolis. */
export const LARGEUR_DECALAGE = 2;

/** Une sélection : l’ancre (ar, ac) et le genre ; le curseur, c’est celui de l’éditeur. */
export interface Selection {
  genre: GenreVisuel;
  ar: number;
  ac: number;
}

/** Une plage sélectionnée, bornes comprises. fin : la sélection va jusqu’au bout de chaque ligne ({$}). */
export interface Plage {
  genre: GenreVisuel;
  r1: number;
  c1: number;
  r2: number;
  c2: number;
  fin: boolean;
}

/** Une sélection rejouée par {.} : sa taille, et les touches de l’opération. */
export interface RejeuVisuel {
  genre: GenreVisuel;
  lignes: number;
  /* Par caractères sur une ligne : le nombre de caractères ; en bloc : la largeur. */
  largeur: number;
  fin: boolean;
  touches: string[];
}

const GENRE_DE_LA_TOUCHE: Record<string, GenreVisuel> = { v: 'v', V: 'V', '<C-v>': 'b' };

export const estToucheVisuelle = (k: string) => k in GENRE_DE_LA_TOUCHE;

const inverser = (ch: string) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase());

/* La plage courante, de haut en bas et de gauche à droite. */
export function plageCourante(v: Vim): Plage {
  const s = v.sel!,
    avant = s.ar < v.r || (s.ar === v.r && s.ac <= v.c);
  const [r1, c1, r2, c2] = avant ? [s.ar, s.ac, v.r, v.c] : [v.r, v.c, s.ar, s.ac];
  /* En bloc, c’est la colonne voulue qui compte : après {j} sur une ligne plus courte, le bloc garde sa largeur. */
  if (s.genre === 'b') {
    const col = v.want === Infinity ? v.c : v.want;
    return { genre: 'b', r1, r2, c1: Math.min(s.ac, col), c2: Math.max(s.ac, col), fin: v.want === Infinity };
  }

  return { genre: s.genre, r1, c1, r2, c2, fin: v.want === Infinity };
}

/** Les cases sélectionnées, ligne par ligne : [ligne, début, fin exclue]. Pour l’affichage. */
export function casesSelectionnees(v: Vim): [number, number, number][] {
  if (v.mode !== 'visual' || !v.sel) return [];
  const p = plageCourante(v),
    out: [number, number, number][] = [];
  for (let r = p.r1; r <= p.r2; r++) {
    const n = v.L[r].length;
    if (p.genre === 'V') out.push([r, 0, Math.max(1, n)]);
    else if (p.genre === 'b') out.push([r, p.c1, p.fin ? Math.max(n, p.c1 + 1) : p.c2 + 1]);
    else {
      const s = r === p.r1 ? p.c1 : 0,
        e = r === p.r2 && !p.fin ? p.c2 + 1 : Math.max(n, s + 1);
      out.push([r, s, e]);
    }
  }

  return out;
}

export function entrerEnVisuel(v: Vim, k: string) {
  v.sel = { genre: GENRE_DE_LA_TOUCHE[k], ar: v.r, ac: v.c };
  v.mode = 'visual';
  v.t = [];
}

/* Quitte le mode Visuel ; la sélection est gardée pour {g}{v}. */
export function sortirDuVisuel(v: Vim) {
  if (v.sel) v.derniereSel = { sel: { ...v.sel }, r: v.r, c: v.c, want: v.want };
  v.sel = null;
  v.mode = 'normal';
  v.t = [];
}

/** {g}{v} : rallume la dernière sélection. */
export function rallumer(v: Vim) {
  const d = v.derniereSel;
  if (!d) return false;
  const r = Math.min(d.r, v.L.length - 1),
    ar = Math.min(d.sel.ar, v.L.length - 1);
  v.sel = { ...d.sel, ar, ac: Math.min(d.sel.ac, derniereColonne(v.L, ar)) };
  v.setPos(r, Math.min(d.c, derniereColonne(v.L, r)), d.want === Infinity ? Infinity : undefined);
  v.mode = 'visual';
  return true;
}

/* Une touche en mode Visuel. */
export function toucheVisuelle(v: Vim, k: string) {
  if (k === '<Esc>') return sortirDuVisuel(v);
  v.t.push(k);
  const t = v.t;
  let i = 0,
    n1 = '';
  while (i < t.length && estChiffre(t[i]) && !(t[i] === '0' && n1 === '')) n1 += t[i++];
  if (i >= t.length) return;
  const n = n1 ? +n1 : 0,
    cle = t[i];

  /* Changer de genre, ou quitter en retapant la même touche. */
  if (estToucheVisuelle(cle)) {
    v.t = [];
    if (GENRE_DE_LA_TOUCHE[cle] === v.sel!.genre) return sortirDuVisuel(v);
    v.sel!.genre = GENRE_DE_LA_TOUCHE[cle];
    return;
  }

  if (cle === 'o') {
    v.t = [];
    const s = v.sel!,
      [r, c] = [v.r, v.c];
    v.setPos(s.ar, s.ac);
    s.ar = r;
    s.ac = c;
    return;
  }

  if (cle === 'r') {
    if (i + 1 >= t.length) return;
    v.t = [];
    if (t[i + 1].length !== 1) return;
    return operer(v, 'r', n, [...t], t[i + 1]);
  }

  if (cle === 'g') {
    if (i + 1 >= t.length) return;
    if (t[i + 1] === '~') {
      v.t = [];
      return operer(v, '~', n, [...t]);
    }
  }

  if (cle.length === 1 && 'dxycs~uU><IApP'.includes(cle)) {
    v.t = [];
    return operer(v, cle, n, [...t]);
  }

  /* Le reste est un mouvement, avec son compte. */
  const p = analyserCommande(t);
  if (p === 'more') return;
  v.t = [];
  if (p === 'bad' || p.type !== 'move') return;
  /* Après {$}, le curseur est au-delà du dernier caractère : {h} revient d’abord sur lui. */
  if (p.m.key === 'h' && v.want === Infinity) {
    const n = p.n || 1;
    return v.setPos(v.r, Math.max(0, v.L[v.r].length - n));
  }

  const m = mouvement(v.L, v.r, v.c, v.want, p.m, p.n, false);
  if (!m) return;
  v.setPos(m.r, m.c, m.want);
}

/* L’opération k sur la sélection. toks : les touches tapées depuis l’entrée en Visuel, pour {.}. */
function operer(v: Vim, k: string, n: number, toks: string[], arg?: string) {
  const p = plageCourante(v);
  const genre = p.genre;
  const L = v.L;
  if (k === 'y') {
    prendre(v, p, true);
    const enHaut = v.r === p.r1;
    sortirDuVisuel(v);
    /* Par lignes, le curseur garde sa colonne s’il était sur la première ligne, sinon il va au début. */
    if (genre === 'V') v.setPos(p.r1, enHaut ? v.c : 0);
    else v.setPos(p.r1, Math.min(p.c1, derniereColonne(L, p.r1)));
    return;
  }

  if ('IA'.includes(k) && genre !== 'b') return;

  /* {u} ramène le curseur au début de ce qui a changé. */
  v.undo.push({ L: L.slice(), r: p.r1, c: genre === 'V' ? 0 : p.c1 });
  const rejeu: RejeuVisuel = {
    genre,
    lignes: p.r2 - p.r1 + 1,
    largeur: genre === 'v' && p.r1 === p.r2 ? p.c2 - p.c1 + 1 : genre === 'b' ? p.c2 - p.c1 + 1 : p.c2,
    fin: p.fin,
    touches: toks
  };
  sortirDuVisuel(v);
  const ok = appliquer(v, k, p, n, arg);
  if (!ok) {
    v.undo.pop();
    return;
  }

  if (!v.replay) {
    v.dernierVisuel = rejeu;
    if (v.mode === 'insert') v.rec = ['<visuel>'];
    else v.last = ['<visuel>'];
  }
}

/* Applique k à la plage p ; renvoie faux si rien n’a changé. */
export function appliquer(v: Vim, k: string, p: Plage, n: number, arg?: string): boolean {
  const L = v.L,
    genre = p.genre;
  switch (k) {
    case 'x':
    case 'd':
      supprimer(v, p);
      return true;
    case 's':
    case 'c': {
      if (genre === 'b') {
        supprimer(v, p);
        v.setPos(p.r1, p.c1);
        v.bloc = { r1: p.r1, r2: p.r2, col: p.c1, debut: p.c1, ligne: L[p.r1], ajout: false, pad: false };
        v.mode = 'insert';
        return true;
      }

      if (genre === 'V') return v.opLignes('c', p.r1, p.r2);
      supprimer(v, p);
      v.setPos(p.r1, p.c1);
      v.mode = 'insert';
      return true;
    }
    case '~':
    case 'u':
    case 'U': {
      const f =
        k === '~'
          ? inverser
          : k === 'u'
            ? (ch: string) => ch.toLowerCase()
            : (ch: string) => ch.toUpperCase();
      transformer(v, p, f);
      v.setPos(p.r1, genre === 'V' ? 0 : p.c1);
      return true;
    }
    case 'r':
      transformer(v, p, ch => (ch ? arg! : ch));
      v.setPos(p.r1, genre === 'V' ? 0 : p.c1);
      return true;
    case '>':
    case '<': {
      const fois = n || 1;
      for (let r = p.r1; r <= p.r2; r++) {
        if (genre === 'b') L[r] = decalerBloc(L[r], p.c1, k === '>' ? fois : -fois);
        else L[r] = decalerLigne(L[r], k === '>' ? fois : -fois);
      }

      if (genre === 'b') v.setPos(p.r1, Math.min(p.c1, derniereColonne(L, p.r1)));
      else v.setPos(p.r1, premierNonBlanc(L[p.r1]));
      return true;
    }
    case 'I':
    case 'A': {
      /* En bloc : on écrit sur la première ligne ; {Échap} recopie le texte sur les autres. */
      const col = k === 'I' ? p.c1 : p.fin ? L[p.r1].length : p.c2 + 1;
      if (k === 'A' && !p.fin && L[p.r1].length < col) L[p.r1] = L[p.r1].padEnd(col, ' ');
      v.setPos(p.r1, col);
      v.bloc = {
        r1: p.r1,
        r2: p.r2,
        col,
        debut: p.c1,
        ligne: L[p.r1],
        ajout: true,
        pad: k === 'A' && !p.fin,
        fin: k === 'A' && p.fin
      };
      v.mode = 'insert';
      return true;
    }
    case 'p':
    case 'P': {
      if (!v.reg && !v.regLignes) return false;
      const reg = v.reg,
        lignes = v.regLignes,
        bloc = v.regBloc;
      if (bloc || genre === 'b') return false;
      supprimer(v, p);
      /* {p} garde ce qu’il remplace dans le registre ; {P} laisse le registre tel quel. */
      if (k === 'P') {
        v.reg = reg;
        v.regLignes = lignes;
      }

      if (genre === 'V') {
        const posees = lignes ? reg.split('\n') : [reg];
        const at = Math.min(p.r1, v.L.length);
        if (v.L.length === 1 && v.L[0] === '' && p.r1 === 0 && supprimeTout(p, L))
          v.L.splice(0, 1, ...posees);
        else v.L.splice(at, 0, ...posees);
        v.setPos(at, lignes ? premierNonBlanc(v.L[at]) : 0);
      } else if (lignes) {
        const posees = reg.split('\n'),
          ligne = v.L[p.r1];
        v.L.splice(p.r1, 1, ligne.slice(0, p.c1), ...posees, ligne.slice(p.c1));
        v.setPos(p.r1 + 1, premierNonBlanc(v.L[p.r1 + 1]));
      } else {
        const ligne = v.L[p.r1];
        v.L[p.r1] = ligne.slice(0, p.c1) + reg + ligne.slice(p.c1);
        v.setPos(p.r1, Math.max(0, p.c1 + reg.length - 1));
      }

      return true;
    }
  }

  return false;
}

const supprimeTout = (p: Plage, L: string[]) => p.r1 === 0 && L.length === 1;

/* Met le contenu de la plage dans le registre. */
function prendre(v: Vim, p: Plage, copie = false) {
  const L = v.L;
  if (p.genre === 'V') {
    v.prendre(L.slice(p.r1, p.r2 + 1).join('\n'), true, copie);
    return;
  }

  if (p.genre === 'b') {
    const morceaux = [];
    for (let r = p.r1; r <= p.r2; r++) morceaux.push(L[r].slice(p.c1, p.fin ? undefined : p.c2 + 1));
    v.prendre(
      morceaux.join('\n'),
      false,
      copie,
      p.fin ? Math.max(...morceaux.map(m => m.length)) : p.c2 - p.c1 + 1
    );
    return;
  }

  v.prendre(texteParCaracteres(L, p), false, copie);
}

/* Par caractères, la sélection prend le saut de ligne quand elle déborde du bout de sa dernière ligne. */
const prendLeSaut = (L: string[], p: Plage) => (p.fin || p.c2 >= L[p.r2].length) && p.r2 < L.length - 1;

function texteParCaracteres(L: string[], p: Plage) {
  const saut = prendLeSaut(L, p);
  if (p.r1 === p.r2) return L[p.r1].slice(p.c1, p.c2 + 1) + (saut ? '\n' : '');
  const morceaux = [L[p.r1].slice(p.c1)];
  for (let r = p.r1 + 1; r < p.r2; r++) morceaux.push(L[r]);
  morceaux.push(L[p.r2].slice(0, p.c2 + 1));
  return morceaux.join('\n') + (saut ? '\n' : '');
}

function supprimer(v: Vim, p: Plage) {
  prendre(v, p);
  const L = v.L;
  if (p.genre === 'V') {
    L.splice(p.r1, p.r2 - p.r1 + 1);
    if (!L.length) L.push('');
    const nr = Math.min(p.r1, L.length - 1);
    v.setPos(nr, premierNonBlanc(L[nr]));
    return;
  }

  if (p.genre === 'b') {
    for (let r = p.r1; r <= p.r2; r++) L[r] = L[r].slice(0, p.c1) + (p.fin ? '' : L[r].slice(p.c2 + 1));
    v.setPos(p.r1, Math.min(p.c1, derniereColonne(L, p.r1)));
    return;
  }

  const saut = prendLeSaut(L, p);
  const reste = saut ? L[p.r2 + 1] : L[p.r2].slice(p.c2 + 1);
  L.splice(p.r1, p.r2 - p.r1 + 1 + (saut ? 1 : 0), L[p.r1].slice(0, p.c1) + reste);
  v.setPos(p.r1, Math.min(p.c1, derniereColonne(L, p.r1)));
}

function transformer(v: Vim, p: Plage, f: (ch: string) => string) {
  const L = v.L;
  for (let r = p.r1; r <= p.r2; r++) {
    let s = 0,
      e = L[r].length;
    if (p.genre === 'b') {
      s = p.c1;
      e = p.fin ? L[r].length : Math.min(L[r].length, p.c2 + 1);
    } else if (p.genre === 'v') {
      if (r === p.r1) s = p.c1;
      if (r === p.r2 && !p.fin) e = Math.min(L[r].length, p.c2 + 1);
    }

    if (s >= e) continue;
    L[r] = L[r].slice(0, s) + [...L[r].slice(s, e)].map(f).join('') + L[r].slice(e);
  }
}

/** Décale une ligne de fois × shiftwidth ; une ligne vide ne bouge pas. */
export function decalerLigne(ligne: string, fois: number) {
  if (!ligne.length) return ligne;
  const retrait = ligne.length - ligne.trimStart().length,
    nouveau = Math.max(0, retrait + fois * LARGEUR_DECALAGE);
  if (!ligne.trim().length && fois > 0) return ligne;
  return ' '.repeat(nouveau) + ligne.slice(retrait);
}

/* En bloc, {>} pousse le texte à partir de la colonne du bloc ; {<} retire les blancs qui s’y trouvent. */
function decalerBloc(ligne: string, col: number, fois: number) {
  if (ligne.length <= col) return ligne;
  if (fois > 0) {
    let s = col;
    while (s < ligne.length && ligne[s] === ' ') s++;
    if (s >= ligne.length) return ligne;
    return ligne.slice(0, col) + ' '.repeat(fois * LARGEUR_DECALAGE) + ligne.slice(col);
  }

  let e = col;
  while (e < ligne.length && ligne[e] === ' ' && e - col < -fois * LARGEUR_DECALAGE) e++;
  return ligne.slice(0, col) + ligne.slice(e);
}

/** {Échap} après une insertion en bloc : le texte écrit sur la première ligne est recopié sur les autres. */
export function finirInsertionEnBloc(v: Vim) {
  const b = v.bloc!;
  v.bloc = null;
  const L = v.L,
    avant = b.ligne,
    apres = L[b.r1];
  /* Le texte ajouté : ce qui a été inséré à la colonne col, sans saut de ligne. */
  const ajout = apres.length - avant.length;
  if (ajout <= 0 || apres.slice(0, b.col) !== avant.slice(0, b.col)) return;
  const texte = apres.slice(b.col, b.col + ajout);
  if (apres.slice(b.col + ajout) !== avant.slice(b.col)) return;
  for (let r = b.r1 + 1; r <= b.r2; r++) {
    const ligne = L[r];
    if (b.fin) L[r] = ligne + texte;
    else if (ligne.length < b.col) {
      if (b.pad) L[r] = ligne.padEnd(b.col, ' ') + texte;
    } else L[r] = ligne.slice(0, b.col) + texte + ligne.slice(b.col);
  }
}

/** {.} après une opération en Visuel : la même taille de sélection, à partir du curseur. */
export function rejouerVisuel(v: Vim, insertion: string[]) {
  const d = v.dernierVisuel;
  if (!d) return false;
  const L = v.L,
    r2 = Math.min(L.length - 1, v.r + d.lignes - 1);
  let c2 = v.c;
  if (d.genre === 'v' && d.lignes === 1) c2 = Math.min(derniereColonne(L, v.r), v.c + d.largeur - 1);
  else if (d.genre === 'v') c2 = Math.min(derniereColonne(L, r2), d.largeur);
  else if (d.genre === 'b') c2 = v.c + d.largeur - 1;
  v.sel = { genre: d.genre, ar: v.r, ac: v.c };
  v.setPos(r2, c2, d.fin ? Infinity : undefined);
  v.mode = 'visual';
  for (const k of [...d.touches, ...insertion]) v.key(k);
  return true;
}
