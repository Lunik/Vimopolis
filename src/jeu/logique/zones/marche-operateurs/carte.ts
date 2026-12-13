/* Le Marché des Opérateurs, la troisième zone. La Famiglia a racheté le marché couvert : des caisses de souris
   invendues barrent les allées, la passerelle qui enjambait la faille a été coupée aux ciseaux, des dalles CLIC
   piègent l’allée du nord.
   Une faille (« V ») traverse le marché du nord au sud et le coupe en deux rives. On n’y écrit pas : seule une
   dalle déjà écrite, copiée puis posée, y tient. Rive ouest : l’ascenseur et l’étal de Katia (sud-ouest),
   l’allée des caisses, la Criée et le terminal de Root. La passerelle coupée mène à la rive est : la Serre de Ping
   (sud-est), les deux étals, la passerelle haute, coupée à son tour, qui ramène à l’ouest vers le belvédère
   (nord-ouest), où un vieux panneau raconte le marché d’avant. De là, l’allée des CLIC enjambe la faille jusqu’à la Halle aux enchères (nord-est). */

import { JEU } from '../../etat';
import { texte } from '../../i18n';

export const CARTE_MARCHE_OPERATEURS = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T.F.B.RRRRVVVVVVVVVRRRRRRT',
  'T.....#,,,CCCC,CCCC,....ET',
  'T..F...,TTVVVVVVVVVT.....T',
  'T.....R,,,,VVVVVVTTT.....T',
  'T....RRRR,,VVVVTTTTTTTTTTT',
  'T#MM#MM##,VVVV,,,===,RRRRT',
  'TRRRRRRRRRRVVVVVTTTT,####T',
  'TRRRRRP......VVVVTTT,===,T',
  'TRRRRR....LLLLVVVV,RRRRR,T',
  'T#MM##..F.....VVVV,#####,T',
  'T....RRRRRRR,RRVVV,..F...T',
  'TD...,===,==,TTVVVV......T',
  'T..F.#MMM##M#TVVVVV.F..F.T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];

export const DEPART_MARCHE_OPERATEURS = { r: 12, c: 2 };

export const ALLIES_MARCHE_OPERATEURS = [
  { id: 'katia3', qui: 'katia', r: 12, c: 3, genre: 'kea' },
  { id: 'ping3', qui: 'ping', r: 12, c: 21, genre: 'ping' }
];

export const GLITCHS_MARCHE_OPERATEURS = [
  { id: 'o1', r: 12, c: 12 },
  { id: 'o2', r: 6, c: 16 },
  { id: 'o3', r: 2, c: 19 },
  { id: 'repetiteur', r: 3, c: 22 }
];

/* Les deux coupures de la passerelle, à combler : la première à l’est de la Criée (par la rue du tronçon gravé
   ou par celle d’en dessous), la seconde à l’ouest de l’Usurpateur. On vérifie la case la plus éloignée de la rive
   d’où l’on pose. */
export const COUPURES = {
  criee: [
    [9, 17],
    [10, 17]
  ],
  haute: [[6, 10]]
};

/* Les bords des coupures, d’où l’on pose : là, et seulement là, les indices parlent de la faille. */
export const BORDS_DES_COUPURES = ['9,13', '10,13', '6,14'];

export const coupureComblee = (nom: keyof typeof COUPURES) =>
  COUPURES[nom].some(([r, c]) => JEU.M[r][c] !== 'V');

/* Les lettres déjà gravées : le tronçon de passerelle à la Criée (« PONT »), et les dalles CLIC. */
export const TRONCON = { r: 9, c: 10 };

export function lettresDuMarche(): Record<string, string> {
  const lettres: Record<string, string> = {};
  [...texte('jeu.zones.marcheOperateurs.carte.troncon')].forEach(
    (ch, i) => (lettres[`${TRONCON.r},${TRONCON.c + i}`] = ch)
  );
  CARTE_MARCHE_OPERATEURS[2].split('').forEach((t, c) => {
    if (t === 'C') lettres[`2,${c}`] = 'CLIC'[(c - 10) % 5] || 'C';
  });
  return lettres;
}
