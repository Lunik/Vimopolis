/* Les Coffres des Registres, la cinquième zone. Sous le Grand Écran, les chambres fortes de la Famiglia : Don Puntatore
   y a rangé « tout ce que les gens copient » dans une seule étagère, où chaque copie écrase la précédente.
   Deux failles (« V ») coupent le quartier du nord au sud et le séparent en trois : le hall des coffres à l’ouest,
   une galerie étroite au centre, l’aile est et les Archives. On ne les écrit pas : seule une dalle déjà écrite,
   copiée puis posée, y tient. Il en faut deux, de quatre lettres chacune : « PONT » (rangée 4) pour la première,
   « RAIL » (rangée 10) pour la seconde.
   La rue principale (rangée 7) est barrée de casiers piégés (« X ») : il faut les arracher avec {d}, qui écrase
   le registre sans nom. D’où les coffres : un registre nommé garde sa copie, et {0} garde la dernière.
   Le Doublon garde le départ de la rue, le Fantôme le bord de la seconde faille, l’Écrasé l’aile est,
   l’Archiviste le sas, au nord-est. Le terminal de Root est au sud-ouest ; deux coffres décoratifs, au nord. */

import { JEU } from '../../etat';
import { texte } from '../../i18n';

export const CARTE_COFFRES_REGISTRES = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T..K.K....VVVV..VVVV.....T',
  'T...RRRRR.VVVV..VVVV.RRRRT',
  'T...RRRRR.VVVV..VVVV.RRERT',
  'T...LLLL..VVVV..VVVV.....T',
  'T...RRRRR.VVVV..VVVV.RR..T',
  'T...RRRRR.VVVV..VVVV.RR..T',
  'T,,,,,XXXXVVVVX,VVVV,,,,,T',
  'T...RRRRR.VVVV..VVVV.....T',
  'T...RRRRR.VVVV..VVVV.RRRRT',
  'T...LLLL..VVVV..VVVV.RRRRT',
  'T...RRRRR.VVVV..VVVV.....T',
  'TD..RRRRR.VVVV..VVVV.RR..T',
  'T.......P.VVVV..VVVV.RR..T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];

export const DEPART_COFFRES_REGISTRES = { r: 12, c: 2 };

export const ALLIES_COFFRES_REGISTRES = [{ id: 'ping5', qui: 'ping', r: 12, c: 3, genre: 'ping' }];

export const GLITCHS_COFFRES_REGISTRES = [
  { id: 'r3', r: 7, c: 3 },
  { id: 'r1', r: 7, c: 15 },
  { id: 'r2', r: 7, c: 21 },
  { id: 'archiviste', r: 4, c: 23 }
];

/* Les deux coupures de la rue principale, à combler : la première à l’est des casiers du hall, la seconde à l’est de
   la galerie. On vérifie la case la plus éloignée de la rive d’où l’on pose. */
export const COUPURES_COFFRES = {
  pont: [[7, 13]],
  rail: [[7, 19]]
};

/* Les bords des coupures, d’où l’on pose : là, et seulement là, les indices parlent de la faille. */
export const BORDS_COUPURES_COFFRES = ['7,9', '7,15'];

export const failleCoffreComblee = (nom: keyof typeof COUPURES_COFFRES) =>
  COUPURES_COFFRES[nom].some(([r, c]) => JEU.M[r][c] !== 'V');

/* Les lettres déjà gravées : « PONT » et « RAIL », deux tronçons de passerelle, et le nom des deux coffres du hall. */
export const TRONCONS = {
  pont: { r: 4, c: 4 },
  rail: { r: 10, c: 4 }
};

export function lettresDesCoffres(): Record<string, string> {
  const lettres: Record<string, string> = { '1,3': 'a', '1,5': 'b' };
  const graver = (nom: 'pont' | 'rail') =>
    [...texte(`jeu.zones.coffresRegistres.carte.${nom}`)].forEach(
      (ch, i) => (lettres[`${TRONCONS[nom].r},${TRONCONS[nom].c + i}`] = ch)
    );
  graver('pont');
  graver('rail');
  return lettres;
}
