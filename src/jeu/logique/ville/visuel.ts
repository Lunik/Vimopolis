/* Le mode Visuel dans la ville, au Quartier Visuel : on choisit d’abord, on agit ensuite.
   {v} pose une ancre sous Cursy. Cursy reste au sol : c’est la tête de sélection qui bouge, et elle survole
   les toits, les enseignes et les lignes vides. Tout ce qui va de l’ancre à la tête s’allume.
   - {v} : case par case, dans l’ordre de lecture. Sur plusieurs rangées, la fin de la première,
     les rangées du milieu en entier, le début de la dernière, comme une sélection de Vim.
   - {V} : des rangées entières.
   - {Ctrl}{v} : un rectangle.
   Une rangée, dans la ville, va d’un mur d’enceinte à l’autre.
   La touche suivante agit sur toute la sélection, et la sélection s’éteint :
   {~} retourne les enseignes, {d} brise un cadre (s’il est sélectionné exactement) ou découpe un pan d’immeuble,
   {y} copie un pan, {<} et {>} déplacent les rangées décalées, {I} et {A} écrivent en bloc sur les lignes vides.
   {o} saute à l’autre bout, {Échap} éteint sans rien toucher. */

import type { CaseCopiee, GenreVisuel, Position, VisuelVille } from '../types';
import { FX, JEU, annoncer, enTouches, zoneCourante } from '../etat';
import { HAUTEUR_CARTE, LARGEUR_CARTE, cadreIntact, cadres, estBloquee, estFaille, retient } from './carte';
import { changementFini } from './changements';
import { estVide, poserDalle } from './insertion';
import { indice } from './interactions';
import { texte } from '../i18n';

const V = 'jeu.ville.visuel.';

/* Les bornes de la tête : l’intérieur de l’enceinte. */
const PREMIERE_COLONNE = 1,
  DERNIERE_COLONNE = LARGEUR_CARTE - 2,
  PREMIERE_RANGEE = 1,
  DERNIERE_RANGEE = HAUTEUR_CARTE - 2;

/* La routine qu’il faut pour chaque genre, et qui l’installe (jeu.ville.visuel.quiEnseigne). */
const ROUTINE: Record<GenreVisuel, string> = { v: 'v', V: 'V', b: 'b' };
const GENRE_DE_LA_TOUCHE: Record<string, GenreVisuel> = { v: 'v', V: 'V', '<C-v>': 'b' };
const nomTouche = (g: GenreVisuel) => (g === 'b' ? 'Ctrl-v' : g);

const pasEncore = (k: string, routine: string) =>
  annoncer(
    texte(V + 'pasAppris', { enTouches: enTouches(k), qui: texte(V + 'quiEnseigne.' + routine) }),
    'ko'
  );

/* Les cases allumées, rangée par rangée. */
export function casesSelection(v: VisuelVille): Position[] {
  const avant = v.ar < v.r || (v.ar === v.r && v.ac <= v.c),
    [r1, c1, r2, c2] = avant ? [v.ar, v.ac, v.r, v.c] : [v.r, v.c, v.ar, v.ac];
  const cases: Position[] = [];
  for (let r = r1; r <= r2; r++) {
    let de: number, a: number;
    if (v.genre === 'V') [de, a] = [PREMIERE_COLONNE, DERNIERE_COLONNE];
    else if (v.genre === 'b') [de, a] = [Math.min(v.ac, v.c), Math.max(v.ac, v.c)];
    else {
      de = r === r1 ? c1 : PREMIERE_COLONNE;
      a = r === r2 ? c2 : DERNIERE_COLONNE;
    }
    for (let c = de; c <= a; c++) cases.push([r, c]);
  }
  return cases;
}

/* Les cases d’un rectangle, rangée par rangée. */
const rectangle = (r1: number, c1: number, r2: number, c2: number): Position[] =>
  casesSelection({ genre: 'b', ar: r1, ac: c1, r: r2, c: c2 });

const memes = (a: Position[], b: Position[]) => {
  if (a.length !== b.length) return false;
  const cles = new Set(a.map(([r, c]) => r + ',' + c));
  return b.every(([r, c]) => cles.has(r + ',' + c));
};

/* {v}, {V} ou {Ctrl}{v} en mode Normal : l’ancre se pose sous Cursy. */
export function entrerEnVisuel(k: string) {
  const genre = GENRE_DE_LA_TOUCHE[k];
  if (!JEU.cap.has(ROUTINE[genre])) return pasEncore(k, ROUTINE[genre]);
  JEU.vis = { genre, ar: JEU.r, ac: JEU.c, r: JEU.r, c: JEU.c };
  annoncer(texte(V + 'entre.' + genre), 'ok');
}

function sortir(t: string, ton: '' | 'ok' | 'ko' = '') {
  JEU.vis = null;
  JEU.pend = '';
  annoncer(t, ton);
}

/* Une touche en mode Visuel. */
export function toucheVisuelle(k: string) {
  const v = JEU.vis!;
  if (k === '<Esc>') return sortir(texte(V + 'eteint'));
  if (k === '<Fleche>') return annoncer(texte('jeu.ville.touches.toucheVille.1'), 'ko');

  /* Changer de genre, ou éteindre en retapant le même. */
  if (GENRE_DE_LA_TOUCHE[k]) {
    const genre = GENRE_DE_LA_TOUCHE[k];
    JEU.pend = '';
    if (genre === v.genre) return sortir(texte(V + 'eteint'));
    if (!JEU.cap.has(ROUTINE[genre])) return pasEncore(k, ROUTINE[genre]);
    v.genre = genre;
    return annoncer(texte(V + 'entre.' + genre), 'ok');
  }

  if (k.length !== 1) return;
  if (/[0-9]/.test(k) && !(k === '0' && JEU.pend === '')) {
    JEU.pend += k;
    return;
  }

  const n = JEU.pend ? +JEU.pend : 1,
    txt = JEU.pend + k;
  JEU.pend = '';
  const DIRS = { h: [0, -1], j: [1, 0], k: [-1, 0], l: [0, 1] };
  if (DIRS[k]) {
    v.r = Math.max(PREMIERE_RANGEE, Math.min(DERNIERE_RANGEE, v.r + DIRS[k][0] * n));
    v.c = Math.max(PREMIERE_COLONNE, Math.min(DERNIERE_COLONNE, v.c + DIRS[k][1] * n));
    return annoncerSelection(txt);
  }

  if (k === '0' || k === '$') {
    v.c = k === '0' ? PREMIERE_COLONNE : DERNIERE_COLONNE;
    return annoncerSelection(txt);
  }

  if (k === 'o') {
    [v.ar, v.ac, v.r, v.c] = [v.r, v.c, v.ar, v.ac];
    return annoncerSelection(txt);
  }

  if (k === '~') return retourner();
  if (k === 'd' || k === 'y') return prendre(k);
  if (k === '<' || k === '>') return decaler(k, n, txt);
  if (k === 'I' || k === 'A') return insererEnBloc(k);
  annoncer(texte(V + 'inconnue', { enTouches: enTouches(txt) }), 'ko');
}

/* La sélection a bougé : combien de cases, et quel cadre elle touche. */
function annoncerSelection(txt: string) {
  const v = JEU.vis!,
    cases = casesSelection(v);
  const hauteur = Math.abs(v.r - v.ar) + 1,
    largeur = Math.abs(v.c - v.ac) + 1;
  const taille =
    v.genre === 'b'
      ? texte(V + 'taille.b', { hauteur, largeur })
      : v.genre === 'V'
        ? texte(V + 'taille.V', { count: hauteur })
        : texte(V + 'taille.v', { count: cases.length });
  annoncer(`${enTouches(txt)} · ${taille}`);
}

/* {~} : les enseignes allumées s’éteignent, les éteintes se rallument. */
function retourner() {
  if (!JEU.cap.has('~')) return pasEncore('~', 'tilde');
  const cases = casesSelection(JEU.vis!).filter(([r, c]) => 'Gg'.includes(JEU.M[r][c]));
  if (!cases.length) return sortir(texte(V + 'retourner.aucune'), 'ko');
  let eteintes = 0;
  for (const [r, c] of cases) {
    const cle = r + ',' + c,
      ch = JEU.lettres[cle] || '';
    if (JEU.M[r][c] === 'G') {
      JEU.M[r][c] = 'g';
      JEU.lettres[cle] = ch.toLowerCase();
      eteintes++;
    } else {
      JEU.M[r][c] = 'G';
      JEU.lettres[cle] = ch.toUpperCase();
    }
    FX.eclat(r, c);
  }
  if (!retient(JEU.r, JEU.c)) JEU.entree = null;
  FX.label('~', JEU.r, JEU.c);
  changementFini();
  const rallumees = cases.length - eteintes;
  sortir(
    rallumees
      ? texte(V + 'retourner.rallumees', { count: rallumees, eteintes })
      : texte(V + 'retourner.eteintes', { count: eteintes }),
    rallumees ? 'ko' : 'ok'
  );
}

/* {d} ou {y} : briser un cadre sélectionné exactement, ou prendre un pan d’immeuble. */
function prendre(op: 'd' | 'y') {
  const v = JEU.vis!,
    cases = casesSelection(v);
  const touches = (cd: { r1: number; c1: number; r2: number; c2: number }) =>
    cases.some(([r, c]) => r >= cd.r1 && r <= cd.r2 && c >= cd.c1 && c <= cd.c2);

  /* Un cadre : la même forme, le même genre. */
  for (const cd of cadres().filter(x => cadreIntact(x.id) && touches(x))) {
    const forme = rectangle(cd.r1, cd.c1, cd.r2, cd.c2);
    if (v.genre === cd.genre && memes(cases, forme)) {
      if (op === 'y') return sortir(texte(V + 'cadre.copie'), 'ko');
      JEU.vus.add('cadre:' + cd.id);
      for (const [r, c] of forme) FX.eclat(r, c);
      FX.label(op, JEU.r, JEU.c);
      changementFini();
      return sortir(texte(V + 'cadre.brise'), 'ok');
    }

    if (!cases.some(([r, c]) => JEU.M[r][c] === 'Q')) {
      if (v.genre !== cd.genre) return sortir(texte(V + 'cadre.genre.' + cd.genre), 'ko');
      const t = cases.length > forme.length ? 'large' : cases.length < forme.length ? 'etroite' : 'decalee';
      return sortir(texte(V + 'cadre.' + t, { cases: cases.length, forme: forme.length }), 'ko');
    }
  }

  /* Un pan d’immeuble : il se découpe en bloc. */
  const pan = cases.filter(([r, c]) => JEU.M[r][c] === 'Q');
  if (!pan.length) return sortir(texte(V + 'rien.' + op), 'ko');
  if (v.genre !== 'b') return sortir(texte(V + 'pan.pasEnBloc', { genre: nomTouche(v.genre) }), 'ko');
  const retenu = zoneCourante().panRetenu?.();
  if (retenu) return sortir(retenu, 'ko');
  const r1 = Math.min(...pan.map(p => p[0])),
    r2 = Math.max(...pan.map(p => p[0])),
    c1 = Math.min(...pan.map(p => p[1])),
    c2 = Math.max(...pan.map(p => p[1]));
  const forme = rectangle(r1, c1, r2, c2);
  if (forme.length !== pan.length) return sortir(texte(V + 'pan.troue'), 'ko');

  const h = r2 - r1 + 1,
    w = c2 - c1 + 1,
    reg: CaseCopiee[] = forme.map(() => ({ t: 'Q', ch: '' }));
  JEU.reg = reg;
  JEU.regBloc = { h, w };
  JEU.copie = op === 'y' ? reg : null;
  if (op === 'd')
    for (const [r, c] of forme) {
      JEU.M[r][c] = ',';
      FX.eclat(r, c);
    }
  FX.label(op, JEU.r, JEU.c);
  if (op === 'd') changementFini();
  sortir(texte(V + 'pan.' + op, { hauteur: h, largeur: w }), 'ok');
}

/* {<} et {>} : chaque rangée décalée de la sélection glisse de deux cases, autant de fois que le compte. */
function decaler(k: '<' | '>', n: number, txt: string) {
  if (!JEU.cap.has('V'))
    return sortir(texte(V + 'pasAppris', { enTouches: enTouches(k), qui: texte(V + 'quiEnseigne.V') }), 'ko');
  const v = JEU.vis!,
    r1 = Math.min(v.ar, v.r),
    r2 = Math.max(v.ar, v.r);
  let bouge = 0;
  for (const g of zoneCourante().rangees || []) {
    if (g.r < r1 || g.r > r2) continue;
    const ligne = JEU.M[g.r],
      seg = ligne.slice(g.c1, g.c2 + 1);
    let pas = 0;
    for (let i = 0; i < 2 * n; i++) {
      if (k === '<' && seg[0] === ' ') seg.push(seg.shift()!);
      else if (k === '>' && seg[seg.length - 1] === ' ') seg.unshift(seg.pop()!);
      else break;
      pas++;
    }
    if (!pas) continue;
    ligne.splice(g.c1, seg.length, ...seg);
    for (let c = g.c1; c <= g.c2; c++) FX.eclat(g.r, c);
    /* Cursy, s’il est sur la rangée, glisse avec elle. */
    if (JEU.r === g.r && JEU.c >= g.c1 && JEU.c <= g.c2) JEU.c += k === '<' ? -pas : pas;
    bouge++;
  }

  if (!bouge) return sortir(texte(V + 'decaler.rien', { enTouches: enTouches(txt) }), 'ko');
  FX.label(txt, JEU.r, JEU.c);
  changementFini();
  sortir(
    texte(V + 'decaler.' + (k === '<' ? 'ouest' : 'est'), { enTouches: enTouches(txt), count: bouge }),
    'ok'
  );
}

/* {I} et {A} en bloc : les mêmes dalles sur chaque ligne vide du bloc, à gauche ({I}) ou à droite ({A}). */
function insererEnBloc(k: 'I' | 'A') {
  const v = JEU.vis!;
  if (v.genre !== 'b') return sortir(texte(V + 'bloc.pasEnBloc', { enTouches: enTouches(k) }), 'ko');
  if (!JEU.cap.has('bI'))
    return sortir(
      texte(V + 'pasAppris', { enTouches: enTouches(k), qui: texte(V + 'quiEnseigne.bI') }),
      'ko'
    );
  const r1 = Math.min(v.ar, v.r),
    r2 = Math.max(v.ar, v.r),
    c = k === 'I' ? Math.min(v.ac, v.c) : Math.max(v.ac, v.c) + 1;
  JEU.vis = null;
  JEU.ins = { sens: 1, pile: [], txt: '', bloc: { r1, r2, c } };
  annoncer(texte(V + 'bloc.entre', { count: r2 - r1 + 1 }), 'ins');
}

/* Une lettre en insertion en bloc : elle s’écrit sur chaque ligne vide du bloc, à la colonne suivante. */
export function lettreEnBloc(k: string) {
  const ins = JEU.ins!,
    b = ins.bloc!,
    c = b.c + ins.txt.length;
  let posees = 0;
  for (let r = b.r1; r <= b.r2; r++)
    if (estVide(r, c)) {
      poserDalle(r, c, k);
      ins.pile.push({ r, c, depuis: [JEU.r, JEU.c] });
      FX.label(k, r, c);
      posees++;
    }
  if (!posees) return annoncer(texte(V + 'bloc.rienAEcrire'), 'ko');
  ins.txt += k;
  annoncer(texte(V + 'bloc.lettre', { txt: ins.txt, count: posees }), 'ins');
}

/* {Échap} après une insertion en bloc : comme le curseur de Vim, Cursy revient en haut à gauche du bloc,
   s’il peut s’y tenir. */
export function finirBloc() {
  const ins = JEU.ins!,
    b = ins.bloc!;
  JEU.ins = null;
  if (ins.pile.length && !estBloquee(b.r1, b.c) && !estFaille(b.r1, b.c)) {
    JEU.r = b.r1;
    JEU.c = b.c;
    JEU.entree = null;
  }
  changementFini();
  const t = indice();
  annoncer(
    ins.pile.length
      ? texte(V + 'bloc.fini', { count: ins.pile.length, indice: t ? ' ' + t : '' })
      : texte('jeu.ville.insertion.rienEcrit'),
    ins.pile.length ? 'ok' : ''
  );
}

/* {p} et {P} avec un registre pris en bloc : le pan se pose à plat, à l’est ({p}) ou à l’ouest ({P}) de Cursy,
   sur sa rangée et celles du dessous. Il ne tient que sur des lignes vides ou sur la faille, toutes libres. */
export function collerBloc(k: string, txt: string) {
  const { h, w } = JEU.regBloc!,
    c0 = k === 'p' ? JEU.c + 1 : JEU.c - w;
  const cases = rectangle(JEU.r, c0, JEU.r + h - 1, c0 + w - 1);
  const libre = ([r, c]: Position) =>
    c >= PREMIERE_COLONNE && c <= DERNIERE_COLONNE && (estVide(r, c) || estFaille(r, c));
  if (c0 < PREMIERE_COLONNE || !cases.every(libre))
    return annoncer(texte(V + 'pan.pasLaPlace', { enTouches: enTouches(txt), hauteur: h, largeur: w }), 'ko');
  for (const [r, c] of cases) {
    poserDalle(r, c, '▪');
    FX.eclat(r, c);
  }
  /* Comme le curseur de Vim, Cursy finit en haut à gauche de ce qu’il a posé. */
  JEU.c = c0;
  JEU.dir = [0, k === 'p' ? 1 : -1];
  FX.label(txt, JEU.r, JEU.c);
  changementFini();
  annoncer(texte(V + 'pan.pose', { enTouches: enTouches(txt) }), 'ok');
}
