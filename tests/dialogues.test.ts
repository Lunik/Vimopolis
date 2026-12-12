/* Les dialogues : chaque allié a plusieurs répliques et les fait tourner quand on lui reparle. */
import { expect, test } from 'vitest';
import './aide/langue';
import { instantane } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

/* Les premières lignes de chaque réplique du dialogue en cours, jusqu’à sa fin. */
function lire() {
  const out: string[] = [];
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 40) {
    out.push(JEU.dlg.nom + ': ' + JEU.dlg.lignes[JEU.dlg.i].slice(0, 70));
    X.jouerTouche('j');
  }
  return out;
}

test('les alliés font tourner leurs répliques', async () => {
  X.lancerZone();
  lire();
  JEU.cap.add('x');
  JEU.cap.add('w');
  JEU.vivants.c1 = false;
  for (const id of ['doyenne', 'passeur', 'forge']) JEU.vus.add(id);
  const repliques: Record<string, string[]> = {};
  for (const id of ['doyenne', 'forge', 'passeur']) {
    const p = X.ALLIES_PETIT_OCTET.find(q => q.id === id);
    repliques[id] = [];
    for (let k = 0; k < 3; k++) {
      X.parler(p);
      repliques[id].push(lire()[0]);
    }
    expect(new Set(repliques[id]).size, id + ' doit changer de réplique').toBeGreaterThan(1);
  }

  /* Une porte fermée devant Cursy : interagir explique pourquoi. */
  JEU.M[10][3] = 'D';
  Object.assign(JEU, { r: 10, c: 3, dir: [-2, -1] });
  X.interagir();
  await instantane('dialogues', { repliques, porte: JEU.msg });
});
