/* Une partie complète des Coffres des Registres, de l’ascenseur jusqu’au sas des Archives :
   Ping et les coffres nommés, le terminal de Root ({"}{0}) et le trou noir, les deux tronçons gardés dans deux coffres
   pendant qu’on arrache les casiers, et les deux failles comblées. */
import { expect, test } from 'vitest';
import { SOLUTION } from './aide/langue';
import { instantane, passerDialogue, taper, trace } from './aide/jeu';
import * as X from '../src/jeu/logique';
import { texte as t } from '../src/jeu/logique/i18n';

const { JEU } = X;

test('Les Coffres des Registres se terminent, étape par étape', async () => {
  const { noter, texte } = trace();
  const coffres = () =>
    ['a', 'b', '0'].map(n => `"${n}=${JEU.regs?.[n] ? X.texteRegistre(JEU.regs[n]) : '∅'}`).join(' ');
  const etat = (l: string) =>
    noter(
      l.padEnd(14),
      '|',
      JEU.mode,
      `(${JEU.r},${JEU.c})`,
      'reg',
      X.texteRegistre(JEU.reg) || '∅',
      coffres(),
      '|',
      X.quete(),
      '|',
      JEU.msg
    );
  const combattre = (id: string) => {
    passerDialogue(30);
    expect(JEU.combat?.id).toBe(id);
    for (const k of SOLUTION[id]) X.jouerTouche(k);
    expect(JEU.combat.fini).toBe('victoire');
    taper('<CR>');
    passerDialogue(30);
    etat(id + ' fin');
  };

  X.lancerZone('registres');
  passerDialogue(30);
  etat('départ');

  /* Ping installe {"} : les coffres nommés. */
  taper('l K');
  passerDialogue(30);
  etat('ping');
  expect(JEU.cap.has('"')).toBe(true);

  /* Le terminal de Root : {"}{0}, puis Néko-chan : {"}{_}. */
  taper('j 5l K');
  passerDialogue(30);
  etat('terminal');
  expect(JEU.cap.has('"0') && JEU.cap.has('"_')).toBe(true);

  /* Le Doublon garde le départ de la rue principale. */
  taper('5h 6k');
  combattre('r3');

  /* Les deux tronçons, chacun dans son coffre. */
  taper('3k l');
  etat('PONT');
  taper('"ayw');
  etat('"ayw');
  expect(X.texteRegistre(JEU.regs!.a)).toBe(t('jeu.zones.coffresRegistres.carte.pont'));
  taper('h 6j l "byw');
  etat('"byw');
  expect(X.texteRegistre(JEU.regs!.b)).toBe(t('jeu.zones.coffresRegistres.carte.rail'));

  /* Les casiers du hall : {d} écrase le registre sans nom, pas les coffres. */
  taper('h 3k 3l');
  etat('casier');
  taper('dw');
  etat('dw');
  expect(JEU.M[7].slice(6, 10).join('')).toBe(',,,,');
  expect(X.texteRegistre(JEU.reg)).toBe('▪▪▪▪');
  expect(X.texteRegistre(JEU.regs!.a)).toBe(t('jeu.zones.coffresRegistres.carte.pont'));

  /* Un {p} sans nom poserait des casiers : ils tombent dans la faille. */
  taper('3l');
  taper('"ap');
  etat('"ap');
  expect(X.failleCoffreComblee('pont')).toBe(true);

  /* Le casier de la galerie, puis le Fantôme au bord de la seconde faille. */
  taper('l dw');
  etat('casier 2');
  taper('l');
  combattre('r1');
  taper('"bp');
  etat('"bp');
  expect(X.failleCoffreComblee('rail')).toBe(true);

  /* L’aile est : l’Écrasé, puis l’Archiviste devant le sas. */
  taper('l');
  etat('aile est');
  taper('l');
  combattre('r2');
  taper('2l 3k');
  combattre('archiviste');
  taper('k K');
  passerDialogue(40);
  etat('sas');

  expect(JEU.fin).toBe(true);
  expect(JEU.resultat?.zone).toBe('registres');
  noter('frappes', JEU.frappes);
  await instantane('parcours-registres', texte());
});
