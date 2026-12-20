/* Les tests rejouent la logique du jeu dans Node, sans navigateur.
   Deux projets : « fr » lance tout, « en » rejoue en anglais ce qui dépend des textes (parcours, combats, solveurs),
   pour vérifier qu’aucune règle ne dépend de la langue. Chaque langue garde ses propres instantanés (tests/__instantanes__/<langue>/). */
import { defineConfig } from 'vitest/config';

const EN_AUSSI = [
  'parcours',
  'combats',
  'dialogues',
  'insertion',
  'combats-insertion',
  'combats-operateurs',
  'parcours-operateurs',
  'combats-visuel',
  'parcours-visuel',
  'parcours-registres',
  'etoiles'
];

const projet = (langue: 'fr' | 'en', include: string[]) => ({
  test: {
    name: langue,
    include,
    environment: 'node' as const,
    env: { LANGUE: langue },
    /* Les solveurs explorent des dizaines de milliers d’états. */
    testTimeout: 300_000
  }
});

export default defineConfig({
  test: {
    projects: [
      projet('fr', ['tests/*.test.ts']),
      projet(
        'en',
        EN_AUSSI.map(t => `tests/${t}.test.ts`)
      )
    ]
  }
});
