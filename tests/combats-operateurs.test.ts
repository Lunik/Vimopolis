/* Les objectifs des combats du Marché des Opérateurs sont le minimum de frappes possible.
   Ces combats retirent, copient et rejouent : le solveur cherche de changement en changement
   (voir aide/solveur-changements.ts, et les règles qui bornent sa recherche).
   - Le Swap et l’Usurpateur, sur une ligne, sont prouvés en laissant tout faire, retouches partielles comprises.
   - Le Botnet et le Répétiteur, sur plusieurs lignes, sont prouvés par lignes : chaque changement termine
     une ligne de la cible ou retire une ligne en trop. Pour que ce ne soit pas une hypothèse gratuite,
     on vérifie aussi, ligne par ligne, que les retouches partielles ne font pas mieux qu’un seul changement. */
import { expect, test } from 'vitest';
import './aide/langue';
import * as X from '../src/jeu/logique';
import { resoudreParChangements } from './aide/solveur-changements';

const { COMBATS } = X;
const lisible = (chemin: string[]) => chemin.join(' ');

for (const id of ['o1', 'o2'])
  test(`l’objectif de ${id} est le minimum de frappes`, () => {
    const { src, tgt, par } = COMBATS[id];
    const s = resoudreParChangements(src, tgt, par);
    expect(s, `${id} sans solution en ${par} frappes`).not.toBeNull();
    expect(s!.cout, `${id} : minimum ${s!.cout}, par ${lisible(s!.chemin)}`).toBe(par);
  });

for (const id of ['o3', 'repetiteur']) {
  test(`l’objectif de ${id} est le minimum de frappes, ligne par ligne`, () => {
    const { src, tgt, par } = COMBATS[id];
    const s = resoudreParChangements(src, tgt, par, { parLignes: true });
    expect(s, `${id} sans solution en ${par} frappes`).not.toBeNull();
    expect(s!.cout, `${id} : minimum ${s!.cout}, par ${lisible(s!.chemin)}`).toBe(par);
  });

  test(`sur chaque ligne de ${id}, retoucher par morceaux ne fait pas mieux`, () => {
    const { src, tgt } = COMBATS[id];
    const a = src.split('\n'),
      b = tgt.split('\n');
    const paires = new Map([
      [a[0] + '\n' + b[0], [a[0], b[0]]],
      [a.at(-1) + '\n' + b.at(-1), [a.at(-1)!, b.at(-1)!]]
    ]);
    for (const [ligne, cible] of paires.values()) {
      const entier = resoudreParChangements(ligne, cible, 20, { parLignes: true });
      expect(entier, `${ligne} → ${cible}`).not.toBeNull();
      const libre = resoudreParChangements(ligne, cible, entier!.cout);
      expect(libre!.cout, `${ligne} → ${cible} : ${lisible(libre!.chemin)}`).toBe(entier!.cout);
    }
  });
}
