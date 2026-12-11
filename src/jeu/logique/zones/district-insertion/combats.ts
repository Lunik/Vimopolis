/* Les glitchs du District Insertion : la lacune (i, a), le tronqueur (I, A) et la Boucle infinie (o). */

import type { DefCombat } from '../../types';

/* Les glitchs du district ; regles.ts les ajoute à COMBATS une fois tous les modules chargés. */
export const COMBATS_DISTRICT_INSERTION: Record<string, DefCombat> = {
  i1: {
    nom: 'Glitch lacune',
    src: 'la ue est vde',
    tgt: 'la rue est vide',
    par: 9,
    xp: 15,
    lecon:
      '{i} insère avant le curseur, {a} juste après. Le glitch n’est débogué qu’une fois revenu en mode Normal : {Échap}.'
  },
  i2: {
    nom: 'Glitch tronqueur',
    src: 'ue sans fi',
    tgt: 'rue sans fin',
    par: 6,
    xp: 15,
    lecon: '{I} insère au début de la ligne, {A} à la fin, où que soit le curseur.'
  },
  boucle: {
    nom: 'Glitch · la Boucle infinie',
    src: 'tant que vrai\ntourner',
    tgt: 'tant que vrai :\n  tourner\nsortir',
    par: 17,
    xp: 25,
    lecon:
      '{A} ajoute en fin de ligne, {I} au début, {o} ouvre une ligne en dessous. {Échap} entre chaque insertion.'
  }
};
