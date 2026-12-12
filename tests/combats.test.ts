/* Les combats de Petit-Octet : se déconnecter avec :q!, perdre, et revenir à la planque. */
import { expect, test } from 'vitest';
import './aide/langue';
import { instantane, passerDialogue } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

test('fuite avec :q!, défaite, puis retour à la planque', async () => {
  X.lancerZone();
  Object.assign(JEU, { dlg: null, mode: 'monde', r: 6, c: 6 });

  /* Entrer dans le premier combat, puis s’en déconnecter. */
  X.jouerTouche('k');
  passerDialogue(Infinity);
  expect(JEU.mode).toBe('combat');
  for (const k of ':q!') X.jouerTouche(k);
  X.jouerTouche('<CR>');
  X.jouerTouche('<CR>');
  expect(JEU.mode).toBe('monde');
  const fuite = [JEU.r, JEU.c, JEU.msg];

  /* Y revenir et frapper au hasard : le délai expire, l’intégrité tombe à zéro. */
  X.jouerTouche('k');
  X.jouerTouche('k');
  passerDialogue(Infinity);
  let i = 0;
  while (!JEU.combat.fini && i++ < 60) X.jouerTouche('l');
  expect(JEU.combat.fini).toBe('defaite');
  expect(JEU.pv).toBe(0);
  const coups = i;

  /* Le crash renvoie à la planque, intégrité rendue. */
  X.jouerTouche('<CR>');
  passerDialogue(Infinity);
  expect(JEU.mode).toBe('monde');
  expect(JEU.pv).toBe(JEU.pvMax);
  const retour = [JEU.r, JEU.c];

  /* Les flèches sont confisquées. */
  X.jouerTouche('<Fleche>');
  await instantane('combats', { fuite, coups, retour, fleche: JEU.msg });
});
