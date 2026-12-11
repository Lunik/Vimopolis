/* Le niveau du Simulateur de bond : trois rangées de plateformes, deux clés, une sortie.
   L’objectif de bonds est calculé une fois pour toutes, par une recherche en largeur. */

import { creerGrille, mouvementDansGrille } from './grille';

export const SIMULATEUR_PLATEFORMES = [
  'gggg~~ssgg~~~ggg~~gs',
  '~~~~~~~~~~~~~~~~~~~s',
  'g~~ss~~ggg~~ss~~gggg'
];

export const SIMULATEUR_CLES = [
    [0, 3],
    [2, 9]
  ],
  SIMULATEUR_SORTIE = [2, 16];

export const SIMULATEUR_GRILLE = creerGrille(SIMULATEUR_PLATEFORMES, ch =>
  ch === '~' ? 0 : ch === 'g' ? 2 : 1
);

export const estDansLeVide = (r: number, c: number) =>
  c >= SIMULATEUR_PLATEFORMES[r].length || SIMULATEUR_PLATEFORMES[r][c] === '~';

export function calculerObjectifBonds() {
  const cle = s => `${s.r},${s.c},${s.want},${s.m}`,
    plein = (1 << SIMULATEUR_CLES.length) - 1;
  const perle = (r: number, c: number) => SIMULATEUR_CLES.findIndex(([a, b]) => a === r && b === c);
  let file = [{ r: 0, c: 0, want: 0, m: 0 }];
  const vu = new Set([cle(file[0])]);
  for (let d = 1; d < 30 && file.length; d++) {
    const suiv = [];
    for (const s of file)
      for (const k of 'hjklwbe')
        for (let n = 1; n <= 6; n++) {
          const t = mouvementDansGrille(SIMULATEUR_GRILLE, s.r, s.c, s.want, k, n);
          if (!t || estDansLeVide(t.r, t.c)) continue;
          const i = perle(t.r, t.c);
          const ns = { r: t.r, c: t.c, want: t.want, m: s.m | (i >= 0 ? 1 << i : 0) };
          if (ns.m === plein && t.r === SIMULATEUR_SORTIE[0] && t.c === SIMULATEUR_SORTIE[1]) return d;
          const k2 = cle(ns);
          if (vu.has(k2)) continue;
          vu.add(k2);
          suiv.push(ns);
        }
    file = suiv;
  }

  return 99;
}

export const SIMULATEUR_OBJECTIF = calculerObjectifBonds();
