/* Le District Insertion, la deuxième zone. Ici, la Famiglia a effacé des rues entières :
   les cases vides sont des lignes à écrire. Sa carte, ses alliés, ses glitchs, ses passerelles. */

import { JEU } from '../../etat';

export const CARTE_DISTRICT_INSERTION = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T.....    ,,,,,,,,,,~~,,,T',
  'TP....TTTTTTTTTWWWWWTTTT,T',
  'T.....TTTTTTTTTWWWWWTTTToT',
  'T        ,,,,,,,,E,,FTTT,T',
  'TTTTTTTTTTTTTTTTTTTTTTTT,T',
  'TTTTTTTTTTTTTT,,,,,,,   ,T',
  'TTTTTTTTTTTTTTT,.....TTTTT',
  'TTTTTTTTTTTTTTT,.F...TTTTT',
  'TP,,,,,   ,,,,,,TTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];

export const DEPART_DISTRICT_INSERTION = { r: 12, c: 2 };

export const ALLIES_DISTRICT_INSERTION = [
  { id: 'katia2', nom: 'Camarade Katia', r: 12, c: 4, genre: 'kea' },
  { id: 'ping2', nom: 'Ping, farmeur', r: 9, c: 15, genre: 'ping' }
];

export const GLITCHS_DISTRICT_INSERTION = [
  { id: 'i1', r: 12, c: 12 },
  { id: 'i2', r: 4, c: 15 },
  { id: 'boucle', r: 7, c: 13 }
];

/* Les ponts à écrire : la dernière case vide avant la rive. */
export const PASSERELLES = { quai: [12, 9], ping: [9, 23], place: [4, 6], taniere: [7, 8] };

export const passerelleEcrite = nom => JEU.M[PASSERELLES[nom][0]][PASSERELLES[nom][1]] === 'L';
