/* Les objectifs des combats du Quartier Visuel sont le minimum de frappes possible.
   Le solveur par changements (voir aide/solveur-changements.ts) y essaie aussi le mode Visuel :
   une sélection ({v}, {V} ou {Ctrl}{v} puis un mouvement) et son opération, les décalages et {g}{~}.
   - L’Inverti, sur une ligne, est prouvé en laissant tout faire.
   - Le Décaleur et la Colonne sont courts : on les prouve aussi en laissant tout faire.
   Le Golem n’est pas encore prouvé : sa recherche, avec le Visuel, est trop longue pour les tests. */
import { expect, test } from 'vitest';
import './aide/langue';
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
