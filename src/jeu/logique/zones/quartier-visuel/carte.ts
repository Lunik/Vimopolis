/* Le Quartier Visuel, la quatrième zone. La Famiglia y a ouvert son Studio Glisser-Déposer : tout a été déplacé
   à la souris, et tout est retombé de travers.
   À l’ouest, les Galeries : le monte-charge d’arrivée et Katia (sud-ouest), les enseignes GALERIE rallumées
   en majuscules, qui barrent la montée vers l’avenue, et la cour des Galeries au nord-ouest, avec son panneau.
   Au centre, les avenues : Ping sur l’avenue, la rangée décalée de deux cases, qui coupe la rue transversale,
   et l’avenue du sud. À l’est, le Chantier : le terminal de Root dans la cour, le cadre de la Famiglia qui endort
   Colonne, le pan d’immeuble mobile, et l’échelle de lignes vides qui monte au belvédère. Au sud-est, la faille,
   qu’on ne borde que par l’ouest, et la place du Grand Écran, où attend le Golem, devant le sas. */

import type { Cadre, Rangee } from '../../types';
import { JEU } from '../../etat';
import { texte } from '../../i18n';

export const CARTE_QUARTIER_VISUEL = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T.B..F..RRRRRRRRRT..B....T',
  'T.......#########T ######T',
  'T.......,,,,,,,,,R T.....T',
  'T....F..RRRR,RRRRR T.....T',
  'TRRRRRRRRRRR,RRRRR T.....T',
  'T###########,#####.....P.T',
  'T,,,,,,,,,,,,,,,,,,,,,,,,T',
  'TGGGGGGGRRRR,RRRR...QQQQ.T',
  'T....RRR  RRRR,RR...QQQQ.T',
  'T.F..RRR####,########RRRRT',
  'T....###R,,,,,,,,VVVV...ET',
  'TD......RRRRRRRRRVVVV....T',
  'T..F....#########.F..F...T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];

export const DEPART_QUARTIER_VISUEL = { r: 12, c: 1 };

export const ALLIES_QUARTIER_VISUEL = [
  { id: 'katia4', qui: 'katia', r: 12, c: 3, genre: 'kea' },
  { id: 'ping4', qui: 'ping', r: 7, c: 9, genre: 'ping' }
];

export const GLITCHS_QUARTIER_VISUEL = [
  { id: 'v1', r: 7, c: 7 },
  { id: 'v2', r: 11, c: 13 },
  { id: 'v3', r: 4, c: 22 },
  { id: 'golem', r: 11, c: 22 }
];

/* Le cadre de la cour du Chantier : un rectangle, qui endort Colonne. */
export const CADRES_QUARTIER_VISUEL: Cadre[] = [
  { id: 'chantier', genre: 'b', r1: 3, c1: 21, r2: 5, c2: 23, garde: 'v3' }
];

/* La rangée décalée : deux cases vides en tête, la rue transversale tombe dans un mur. */
export const RANGEES_QUARTIER_VISUEL: Rangee[] = [{ r: 9, c1: 8, c2: 16 }];

/* La rue transversale passe par cette case une fois la rangée réalignée. */
export const RUE_TRANSVERSALE = { r: 9, c: 12 };
export const rangeeAlignee = () => JEU.M[RUE_TRANSVERSALE.r][RUE_TRANSVERSALE.c] === ',';

/* Les enseignes, sur la montée des Galeries. Elles barrent la montée tant qu’aucune n’est éteinte :
   une seule enseigne éteinte suffit pour passer. */
export const ENSEIGNES = { r: 8, c: 1 };
export const enseignesAllumees = () => !JEU.M[ENSEIGNES.r].includes('g');

/* La faille, et la case d’où l’on y pose le pan. */
export const BORD_DE_LA_FAILLE = { r: 11, c: 16 };
export const failleCouverte = () => JEU.M[11][17] !== 'V';

/* L’échelle du Chantier : quatre lignes vides empilées, de la cour au belvédère. */
export const PIED_DE_L_ECHELLE = { r: 6, c: 18 };

export function lettresDuQuartier(): Record<string, string> {
  const lettres: Record<string, string> = {};
  [...texte('jeu.zones.quartierVisuel.carte.enseignes')].forEach(
    (ch, i) => (lettres[`${ENSEIGNES.r},${ENSEIGNES.c + i}`] = ch)
  );
  return lettres;
}
