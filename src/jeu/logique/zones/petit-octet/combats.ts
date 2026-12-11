/* Les glitchs de Petit-Octet : le parasite (f, x) et l’écho (w, dw, r). */

import type { DefCombat } from '../../types';

export const COMBATS_PETIT_OCTET: Record<string, DefCombat> = {
  c1: {
    nom: 'Glitch parasite',
    src: 'le chqat doort',
    tgt: 'le chat dort',
    par: 6,
    xp: 10,
    lecon: '{f} puis une lettre place le curseur sur cette lettre. {x} efface le caractère sous le curseur.'
  },
  c2: {
    nom: 'Glitch écho',
    src: 'le pont pont est soljde',
    tgt: 'le pont est solide',
    par: 7,
    xp: 15,
    lecon:
      '{w} saute au mot suivant, {dw} efface un mot entier. {r} puis une lettre remplace le caractère sous le curseur.'
  }
};
