/* Les glitchs du District Insertion : la lacune (i, a), le tronqueur (I, A) et la Boucle infinie (o). */

import type { DefCombat } from '../../types';
import { texte } from '../../i18n';

/* Les glitchs du district ; regles.ts les ajoute à COMBATS une fois tous les modules chargés. */
export const COMBATS_DISTRICT_INSERTION: Record<string, DefCombat> = {
  i1: {
    get nom() {
      return texte('jeu.combats.i1.nom');
    },
    get src() {
      return texte('jeu.combats.i1.src');
    },
    get tgt() {
      return texte('jeu.combats.i1.tgt');
    },
    par: 9,
    xp: 15,
    get lecon() {
      return texte('jeu.combats.i1.lecon');
    }
  },
  i2: {
    get nom() {
      return texte('jeu.combats.i2.nom');
    },
    get src() {
      return texte('jeu.combats.i2.src');
    },
    get tgt() {
      return texte('jeu.combats.i2.tgt');
    },
    par: 6,
    xp: 15,
    get lecon() {
      return texte('jeu.combats.i2.lecon');
    }
  },
  boucle: {
    get nom() {
      return texte('jeu.combats.boucle.nom');
    },
    get src() {
      return texte('jeu.combats.boucle.src');
    },
    get tgt() {
      return texte('jeu.combats.boucle.tgt');
    },
    par: 17,
    xp: 25,
    get lecon() {
      return texte('jeu.combats.boucle.lecon');
    }
  }
};
