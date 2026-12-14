/* Les objectifs des combats du Quartier Visuel sont le minimum de frappes possible.
   Le solveur par changements (voir aide/solveur-changements.ts) y essaie aussi le mode Visuel :
   une sélection ({v}, {V} ou {Ctrl}{v} puis un mouvement) et son opération, les décalages et {g}{~}.
   - L’Inverti, sur une ligne, est prouvé en laissant tout faire.
   - Le Décaleur et la Colonne sont courts : on les prouve aussi en laissant tout faire.
   Le Golem n’est pas prouvé : avec le Visuel, sa recherche grandit d’environ treize fois toutes les deux frappes
   (4 s jusqu’à 6 frappes, une minute jusqu’à 8), et son objectif est à 15. On vérifie seulement que sa solution
   de référence, jouée dans le petit Vim, répare bien le texte en 15 frappes ; elle a aussi été vérifiée dans Vim. */
import { expect, test } from 'vitest';
import { SOLUTION } from './aide/langue';
import * as X from '../src/jeu/logique';
import { resoudreParChangements } from './aide/solveur-changements';

const { COMBATS } = X;
const lisible = (chemin: string[]) => chemin.join(' ');

for (const id of ['v1', 'v2', 'v3'])
  test(`l’objectif de ${id} est le minimum de frappes`, () => {
    const { src, tgt, par } = COMBATS[id];
    const s = resoudreParChangements(src, tgt, par, { visuel: true });
    expect(s, `${id} sans solution en ${par} frappes`).not.toBeNull();
    expect(s!.cout, `${id} : minimum ${s!.cout}, par ${lisible(s!.chemin)}`).toBe(par);
  });

test('la solution de référence du Golem répare le texte en 15 frappes', () => {
  const { src, tgt, par } = COMBATS.golem;
  const v = new X.Vim(src.split('\n'));
  for (const k of SOLUTION.golem) v.key(k);
  expect(v.L.join('\n')).toBe(tgt);
  expect(SOLUTION.golem.length).toBe(par);
});
