/* Les glitchs de Petit-Octet : le parasite (f, x) et l’écho (w, dw, r). */

import type { DefCombat } from '../../types';
import { texte } from '../../i18n';

export const COMBATS_PETIT_OCTET: Record<string, DefCombat> = {
  c1: {
    get nom() {
      return texte('jeu.combats.c1.nom');
    },
    get src() {
      return texte('jeu.combats.c1.src');
    },
    get tgt() {
      return texte('jeu.combats.c1.tgt');
    },
    par: 6,
    xp: 10,
    get lecon() {
      return texte('jeu.combats.c1.lecon');
    }
  },
  c2: {
    get nom() {
      return texte('jeu.combats.c2.nom');
    },
    get src() {
      return texte('jeu.combats.c2.src');
    },
    get tgt() {
      return texte('jeu.combats.c2.tgt');
    },
    par: 7,
    xp: 15,
    get lecon() {
      return texte('jeu.combats.c2.lecon');
    }
  }
};
