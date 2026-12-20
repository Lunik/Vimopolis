/* L’étoile d’or : finir une zone sous son seuil de frappes. Le seuil n’est pas le minimum possible : on ne
   cherche plus à le prouver. C’est la route de référence de chaque zone, une bonne route jouée à la main,
   plus 10 % de marge (arrondi au-dessus). Ce test rejoue chaque route, vérifie qu’elle finit la zone avec
   l’étoile d’or, et que le seuil de ZONES suit bien la règle. Les combats se jouent avec leur solution
   (prouvée minimale par les tests de combats), le Simulateur de bond avec sa route la plus courte. */
import { expect, test } from 'vitest';
import { SOLUTION } from './aide/langue';
import * as X from '../src/jeu/logique';

const { JEU } = X;

const ROUTES: Record<string, string> = {
  'bas-tampon': 'h h j K 6l K 4h 4k x 3k 3k 4l K l 5j 2w 2k w 2k K',
  insertion: '2l K w azzz⎋ w w 3k K Azzz⎋ l 3k x 2k b Izzzz⎋ b j K w j ozzz⎋ w 4l K',
  operateurs:
    'l K d$ $ 4k 6h K j 7l yy p l 2j l j 2l K 3l 4k d0 4h 2k . 0 ' +
    '$ 2j $ 3j 0 2k h yy l 2j $ 3k 0 2k 0 P ' +
    '0 2k 0 2k $ l cwabcd⎋ 2l . l 3l j k $ K',
  visuel:
    '2l K 4k v$~ k 4l 2l K 3l j Vj< 3j l h 4k 6l k 5l K 2h k ␖2k2ld k l ' +
    '3j 3h j ␖j4ld k 7h 4j 4l p 5l 2l K',
  registres: 'l K j 5l K 5h 6k 3k l "ayw h 6j l "byw h 3k 3l dw 3l "ap l dw l "bp l l 2l 3k k K'
};
const SIMULATEUR = 'e 9e 7l';

const passe = () => {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 60) X.jouerTouche('j');
};

const taper = (mot: string) => {
  for (const ch of mot) X.jouerTouche(ch === '⎋' ? '<Esc>' : ch === '␖' ? '<C-v>' : ch);
};

function jouer(route: string) {
  for (const mot of route.split(' ')) {
    taper(mot);
    passe();
    for (let g = 0; g < 4; g++) {
      if (JEU.mode === 'combat') {
        const id = JEU.combat.id;
        for (const k of SOLUTION[id]) X.jouerTouche(k);
        expect(JEU.combat.fini, 'combat ' + id).toBe('victoire');
        X.jouerTouche('<CR>');
        passe();
      }
      if (JEU.mode === 'enigme') {
        for (const t of SIMULATEUR.split(' ')) taper(t);
        expect(JEU.enig.fini).toBeTruthy();
        X.jouerTouche('<CR>');
        passe();
      }
    }
  }
}

for (const z of X.ZONES.filter(z => z.jouable))
  test(`${z.id} : la route de référence finit la zone sous le seuil de l’or`, () => {
    X.lancerZone(z.id);
    passe();
    jouer(ROUTES[z.id]);
    expect(JEU.fin, 'zone non terminée en ' + JEU.frappes).toBe(true);
    expect(z.seuil).toBe(Math.ceil(JEU.frappes * 1.1));
    expect(JEU.frappes).toBeGreaterThanOrEqual(z.plancher);
    expect(JEU.resultat.or).toBe(true);
  });
