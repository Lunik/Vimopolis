/* Le Marché des Opérateurs, la troisième zone. La Famiglia a racheté le marché couvert : des caisses de souris
   invendues barrent les allées, une passerelle a été coupée aux ciseaux, des dalles CLIC piègent la dernière allée.
   On le remonte du sud au nord, une allée après l’autre : sa carte, ses alliés, ses glitchs. */

import { JEU } from '../../etat';
import { texte } from '../../i18n';

export const CARTE_MARCHE_OPERATEURS = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T,,CCCC,CCCC,CCCC,,,,,,,ET',
  'T,TTMMMMTTTTTTTTWWWWWTTTTT',
  'T,,,,,,,    ,,,,,,,,,,,,,T',
  'TTTMMMMTTTTTTTTMMMMTTTTT,T',
  'T,LLLL    ,,,,,,,,,,,,,,,T',
  'T,TTTMMMMTTTTTTTTMMMMTTTTT',
  'TP,,,,,,,,F===F===F===,,,T',
  'TTMMMMTTTTTTMMMMMTTTTTTT,T',
  'TD,,,,,===,==,===,,,,,,,,T',
  'TTMMMMTTTTMMMMMMTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];

export const DEPART_MARCHE_OPERATEURS = { r: 12, c: 2 };

export const ALLIES_MARCHE_OPERATEURS = [
  { id: 'katia3', qui: 'katia', r: 12, c: 3, genre: 'kea' },
  { id: 'ping3', qui: 'ping', r: 10, c: 23, genre: 'ping' }
];

export const GLITCHS_MARCHE_OPERATEURS = [
  { id: 'o1', r: 12, c: 20 },
  { id: 'o2', r: 6, c: 21 },
  { id: 'o3', r: 4, c: 18 },
  { id: 'repetiteur', r: 4, c: 21 }
];

/* Les deux coupures de la passerelle, à combler : la première à l’est du tronçon gravé, la seconde plus haut. */
export const COUPURES = { criee: [8, 9], haute: [6, 8] };

export const coupureComblee = (nom: keyof typeof COUPURES) =>
  JEU.M[COUPURES[nom][0]][COUPURES[nom][1]] !== ' ';

/* Les lettres déjà gravées : le tronçon de passerelle à la Criée (« PONT »), et les dalles CLIC. */
export function lettresDuMarche(): Record<string, string> {
  const lettres: Record<string, string> = {};
  [...texte('jeu.zones.marcheOperateurs.carte.troncon')].forEach((ch, i) => (lettres[`8,${2 + i}`] = ch));
  CARTE_MARCHE_OPERATEURS[4].split('').forEach((t, c) => {
    if (t === 'C') lettres[`4,${c}`] = 'CLIC'[(c - 3) % 5] || 'C';
  });
  return lettres;
}
