/* Une partie complète du District Insertion, frappe par frappe, avec les cas d’erreur de l’insertion. */
import { expect, test } from 'vitest';
import { DETOUR_TRONQUEUR, SOLUTION, solutionTapee } from './aide/langue';
import { instantane, passerDialogue, taper, trace } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

test('la carte fait 26 × 15', () => {
  expect(X.CARTE_DISTRICT_INSERTION).toHaveLength(15);
  for (const ligne of X.CARTE_DISTRICT_INSERTION) expect(ligne).toHaveLength(26);
});

test('le District Insertion se termine, étape par étape', async () => {
  const { noter, texte } = trace();
  const etat = (l: string) =>
    noter(
      l.padEnd(16),
      '|',
      JEU.mode,
      `(${JEU.r},${JEU.c})`,
      JEU.ins ? 'INS' : '   ',
      'frappes',
      String(JEU.frappes).padStart(3),
      '|',
      X.quete(),
      '|',
      JEU.msg
    );
  const combat = (touches: string) => {
    passerDialogue();
    expect(JEU.mode).toBe('combat');
    taper(touches);
    expect(JEU.combat.fini, `combat ${JEU.combat.id} : ${JEU.combat.vim.L.join('/')}`).toBe('victoire');
    taper('<CR>');
    passerDialogue();
  };

  X.lancerZone('insertion');
  passerDialogue();
  etat('départ');
  taper('a');
  etat('a sans module');
  expect(JEU.ins, 'a sans module').toBeFalsy();
  taper('2l K');
  passerDialogue();
  etat('Katia');
  taper('l l');
  etat('au bord');
  taper('a');
  etat('a');
  expect(JEU.ins, 'a doit passer en Insertion').toBeTruthy();
  taper('v i <BS>');
  etat('effacer');
  taper('d e <Esc>');
  etat('passerelle');
  expect(JEU.M[12][9], 'passerelle du quai').toBe('L');
  expect(JEU.ins).toBeFalsy();
  taper('3l');
  combat(solutionTapee('i1'));
  etat('lacune');
  taper('3l 3k');
  etat('sur Ping');
  taper('K');
  passerDialogue();
  etat('Ping');
  taper('A');
  etat('A');
  taper('k j l <Esc>');
  etat('passerelle 2');
  expect(JEU.M[9][23], 'passerelle de Ping').toBe('L');
  taper('l 3k');
  etat('bloc');
  taper('x 2k');
  etat('rue Haute');
  taper('b');
  combat(DETOUR_TRONQUEUR);
  etat('tronqueur');
  taper('I');
  etat('I');
  taper('o u e s <Esc>');
  etat('place');
  expect(JEU.M[4][6], 'passerelle de la place').toBe('L');
  taper('o');
  etat('o sans routine');
  taper('h j 4h K');
  passerDialogue();
  etat('terminal');
  taper('j 4l o');
  etat('o');
  expect(JEU.r, 'o doit ouvrir une ligne').toBe(7);
  taper('b a s <Esc>');
  etat('ligne ouverte');
  expect(JEU.M[7][8], 'ligne vers la tanière').toBe('L');
  taper('l 4l');
  passerDialogue();
  expect(JEU.mode, 'combat contre la Boucle').toBe('combat');
  for (const k of SOLUTION.boucle) X.jouerTouche(k);
  expect(JEU.combat.fini, 'Boucle : ' + JSON.stringify(JEU.combat.vim.L)).toBe('victoire');
  X.jouerTouche('<CR>');
  passerDialogue();
  etat('Boucle');
  taper('4l');
  etat('ascenseur');
  taper('K');
  passerDialogue();
  etat('fin');

  expect(JEU.fin).toBe(true);
  expect(JEU.resultat.zone).toBe('insertion');
  await instantane('insertion', texte());
});
