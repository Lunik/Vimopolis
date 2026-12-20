/* La langue des tests : le projet Vitest « fr » joue en français, le projet « en » pose LANGUE=en.
   Les combats changent de phrase selon la langue ; leurs solutions sont rangées ici. */
import { i18n } from '../../src/jeu/logique/i18n';

export const LANGUE: 'fr' | 'en' = process.env.LANGUE === 'en' ? 'en' : 'fr';
if (LANGUE !== 'fr') i18n.changeLanguage(LANGUE);

/* Une solution minimale de chaque combat, touche par touche. */
const SOLUTIONS = {
  fr: {
    c1: ['f', 'q', 'x', 'f', 'o', 'x'],
    c2: ['w', 'd', 'w', 'f', 'j', 'r', 'i'],
    i1: ['w', 'i', 'r', '<Esc>', 'w', 'w', 'a', 'i', '<Esc>'],
    i2: ['I', 'r', '<Esc>', 'A', 'n', '<Esc>'],
    boucle: ['A', ' ', ':', '<Esc>', 'j', 'I', ' ', ' ', '<Esc>', 'o', ...'sortir', '<Esc>'],
    o1: ['f', 'a', 'x', 'p'],
    o2: ['w', 'c', 'w', ...'clavier', '<Esc>'],
    o3: ['d', 'w', 'j', '.', 'j', '.', 'j', '.'],
    repetiteur: [
      'd',
      'd',
      'c',
      'i',
      '"',
      ...'clavier',
      '<Esc>',
      'j',
      '.',
      'j',
      '.',
      'G',
      'c',
      'w',
      ...'ouvrir',
      '<Esc>'
    ],
    v1: ['w', 'g', '~', '$'],
    v2: ['j', '>', 'j'],
    v3: ['<C-v>', 'G', 'd'],
    golem: ['j', '<C-v>', '2', 'j', 'c', ' ', ' ', '<Esc>', 'j', 'g', '~', '~', 'G', 'd', 'd'],
    r3: ['2', 'd', 'd', 'p', 'd', 'd', 'p'],
    r1: ['2', 'y', 'y', 'P', 'G', 'd', 'd'],
    r2: ['y', 'y', 'j', 'd', 'd', '"', '0', 'p'],
    archiviste: ['2', 'j', 'd', 'd', 'y', 'y', '2', 'k', 'P']
  },
  en: {
    c1: ['f', 'q', 'x', 'f', 'e', 'x'],
    c2: ['w', 'd', 'w', 'f', 'j', 'r', 'o'],
    i1: ['w', 'i', 'r', '<Esc>', 'f', 't', 'i', 'p', '<Esc>'],
    i2: ['I', 'r', '<Esc>', 'A', 'd', '<Esc>'],
    boucle: ['A', ' ', 'd', 'o', '<Esc>', 'j', 'I', ' ', ' ', '<Esc>', 'o', ...'break', '<Esc>'],
    o1: ['f', 'r', 'x', 'p'],
    o2: ['w', 'c', 'w', ...'console', '<Esc>'],
    o3: ['d', 'w', 'j', '.', 'j', '.', 'j', '.'],
    repetiteur: [
      'd',
      'd',
      'c',
      'i',
      '"',
      ...'keypad',
      '<Esc>',
      'j',
      '.',
      'j',
      '.',
      'G',
      'c',
      'w',
      ...'restart',
      '<Esc>'
    ],
    v1: ['w', 'g', '~', '$'],
    v2: ['j', '>', 'j'],
    v3: ['<C-v>', 'G', 'd'],
    golem: ['j', '<C-v>', '2', 'j', 'c', ' ', ' ', '<Esc>', 'j', 'g', '~', '~', 'G', 'd', 'd'],
    r3: ['2', 'd', 'd', 'p', 'd', 'd', 'p'],
    r1: ['2', 'y', 'y', 'P', 'G', 'd', 'd'],
    r2: ['y', 'y', 'j', 'd', 'd', '"', '0', 'p'],
    archiviste: ['2', 'j', 'd', 'd', 'y', 'y', '2', 'k', 'P']
  }
};
export const SOLUTION: Record<string, string[]> = SOLUTIONS[LANGUE];
/* Le parcours du District Insertion recolle le tronqueur par un détour (A, puis 0 et i) : ce n’est pas sa solution minimale. */
export const DETOUR_TRONQUEUR = LANGUE === 'en' ? 'A d <Esc> 0 i r <Esc>' : 'A n <Esc> 0 i r <Esc>';
/* La même, écrite comme les tests de parcours l’envoient (touches séparées par des espaces). */
export const solutionTapee = (id: string) => SOLUTION[id].join(' ');
