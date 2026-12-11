/* La carte de la ville et ce qui l’occupe.
   Codes des cases : « . » sol, « , » rue, « T » mur, « R » toit, « # » façade, « ~ » flux de données,
   « W » tour, « o » bloc corrompu, « D » porte, « P » borne holo, « S » simulateur, « E » sas,
   « F » fleur de néon, « L » dalle écrite, « » (espace) ligne vide à écrire. */

import { JEU, zoneCourante } from '../etat';

export const LARGEUR_CARTE = 26;
export const HAUTEUR_CARTE = 15;

/* Une case « vide » (espace) est une ligne pas encore écrite : on ne la traverse pas, on l’écrit. */
export const SOLIDES = 'TR#~W ';

/* Cases où l’on se pose pour agir : comme dans Vim, {x} et {K} visent ce qui est sous le curseur. */
export const ACTIVES = 'DoPSE';

export const pnjs = () => zoneCourante().pnj;
export const glitchs = () => zoneCourante().glitchs;

export const pnjEn = (r: number, c: number) => pnjs().find(p => p.r === r && p.c === c);

export const glitchEn = (r: number, c: number) =>
  glitchs().find(m => m.r === r && m.c === c && JEU.vivants[m.id]);

export const estBloquee = (r: number, c: number) =>
  r < 0 || r >= HAUTEUR_CARTE || c < 0 || c >= LARGEUR_CARTE || SOLIDES.includes(JEU.M[r][c]);

/* Un bloc corrompu retient Cursy : on n’en ressort que par où l’on est entré. */
export const retenuParLeBloc = (nr: number, nc: number) =>
  JEU.M[JEU.r][JEU.c] === 'o' && JEU.entree && (nr !== JEU.entree[0] || nc !== JEU.entree[1]);
