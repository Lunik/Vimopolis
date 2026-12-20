/* La carte de la ville et ce qui l’occupe.
   Codes des cases : « . » sol, « , » rue, « T » mur, « R » toit, « # » façade, « ~ » flux de données,
   « W » tour, « o » bloc corrompu, « D » porte, « P » borne holo, « S » simulateur, « E » sas,
   « F » fleur de néon, « L » dalle écrite, « » (espace) ligne vide à écrire.
   Au Marché des Opérateurs : « = » caisse, « C » dalle CLIC posée sur le vide, « M » auvent d’étal,
   « B » panneau d’affichage (on le lit avec {K}), « V » la faille, un vide trop profond pour qu’on y écrive : seule une dalle déjà écrite, posée, y tient.
   Au Quartier Visuel : « G » enseigne allumée (en majuscules : on y monte, mais elle retient), « g » enseigne
   éteinte (en minuscules : on y marche), « Q » pan d’immeuble mobile, qu’on découpe en bloc.
   Aux Coffres des Registres : « X » casier piégé (il retient Cursy comme une caisse, et il s’arrache avec {d}),
   « K » coffre (on le lit avec {K} : il dit ce qu’il garde). */

import { JEU, zoneCourante } from '../etat';

export const LARGEUR_CARTE = 26;
export const HAUTEUR_CARTE = 15;

/* Une case « vide » (espace) est une ligne pas encore écrite : on ne la traverse pas, on l’écrit. */
export const SOLIDES = 'TR#~WM VQ';

export const estFaille = (r: number, c: number) => JEU.M[r]?.[c] === 'V';

/* Cases où l’on se pose pour agir : comme dans Vim, {x} et {K} visent ce qui est sous le curseur. */
export const ACTIVES = 'DoPSEBK';

/* Cases qui retiennent Cursy, comme un mot retient le curseur : on n’en ressort que par où l’on est entré.
   Le bloc corrompu de Petit-Octet, les caisses et les dalles CLIC du Marché, les enseignes allumées du Quartier Visuel. */
export const RETIENT = 'o=CGX';
export const retient = (r: number, c: number) => RETIENT.includes(JEU.M[r]?.[c]);

export const pnjs = () => zoneCourante().pnj;
export const glitchs = () => zoneCourante().glitchs;

export const pnjEn = (r: number, c: number) => pnjs().find(p => p.r === r && p.c === c);

/* Les cadres de la Famiglia : un cadre intact endort le glitch qu’il garde. On ne l’atteint pas. */
export const cadres = () => zoneCourante().cadres || [];
export const cadreIntact = (id: string) => !JEU.vus.has('cadre:' + id);
export const glitchEndormi = (id: string) => cadres().some(cd => cd.garde === id && cadreIntact(cd.id));

export const glitchEn = (r: number, c: number) =>
  glitchs().find(m => m.r === r && m.c === c && JEU.vivants[m.id] && !glitchEndormi(m.id));

const glitchEndormiEn = (r: number, c: number) =>
  glitchs().some(m => m.r === r && m.c === c && JEU.vivants[m.id] && glitchEndormi(m.id));

export const estBloquee = (r: number, c: number) =>
  r < 0 ||
  r >= HAUTEUR_CARTE ||
  c < 0 ||
  c >= LARGEUR_CARTE ||
  SOLIDES.includes(JEU.M[r][c]) ||
  glitchEndormiEn(r, c);

/* Un bloc corrompu (ou une caisse) retient Cursy : on n’en ressort que par où l’on est entré. */
export const retenuParLeBloc = (nr: number, nc: number) =>
  retient(JEU.r, JEU.c) && JEU.entree && (nr !== JEU.entree[0] || nc !== JEU.entree[1]);
