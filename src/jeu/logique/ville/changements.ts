/* Le dernier changement, que {.} rejoue au Marché des Opérateurs.
   Comme dans Vim, un changement va du premier caractère de la commande (le compte, l’opérateur) jusqu’au
   {Échap} qui ferme l’Insertion : {d}{w}, {x}, {p}, ou {c}{w} avec le texte tapé. On garde ses touches,
   et {.} les rejoue sans compter de frappes. */

import { JEU, zoneCourante } from '../etat';

let rejeu = false;

/* {.} est-il en train de rejouer ? Pendant le rejeu, rien n’est noté. */
export const enRejeu = () => rejeu;

const note = () => !rejeu && !!zoneCourante().operateurs;

/* Une nouvelle commande commence : ni compte ni opérateur en attente. */
export function nouvelleCommande() {
  if (note()) JEU.saisie = [];
}

export function noterTouche(k: string) {
  if (note()) JEU.saisie.push(k);
}

/* La commande en cours a changé la ville : c’est elle que {.} rejouera. */
export function changementFini() {
  if (note()) JEU.dernier = [...JEU.saisie];
}

/* Rejoue des touches, une à une, avec jouer ; s’arrête si Cursy quitte la ville (une rencontre). */
export function rejouer(touches: string[], jouer: (k: string) => void) {
  rejeu = true;
  try {
    for (const k of touches) {
      if (JEU.mode !== 'monde') break;
      jouer(k);
    }
  } finally {
    rejeu = false;
  }
}
