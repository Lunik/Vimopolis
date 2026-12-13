/* Une partie complète du Marché des Opérateurs, de l’ascenseur jusqu’au monte-charge de la Halle,
   avec le piège du registre au-dessus de la faille. */
import { expect, test } from 'vitest';
import { LANGUE, solutionTapee } from './aide/langue';
import { instantane, passerDialogue, taper, trace } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

test('Le Marché des Opérateurs se termine, étape par étape', async () => {
  const { noter, texte } = trace();
  const etat = (l: string) =>
    noter(
      l.padEnd(14),
      '|',
      JEU.mode,
      `(${JEU.r},${JEU.c})`,
      'reg',
      X.texteRegistre(JEU.reg) || '∅',
      'cap',
      [...JEU.cap].join(','),
      '|',
      X.quete(),
      '|',
      JEU.msg
    );
  const combattre = (id: string) => {
    passerDialogue(30);
    expect(JEU.combat?.id).toBe(id);
    taper(solutionTapee(id));
    expect(JEU.combat.fini).toBe('victoire');
    taper('<CR>');
    passerDialogue(30);
    etat(id + ' fin');
  };

  X.lancerZone('operateurs');
  passerDialogue(30);
  etat('départ');

  /* L’étal de Katia, puis l’allée des caisses. */
  taper('l K');
  passerDialogue(30);
  etat('katia');
  expect(JEU.cap.has('d')).toBe(true);
  taper('2l');
  etat('caisses');
  taper('d $');
  etat('d$');
  expect(JEU.M[12].join('').includes('=')).toBe(false);
  taper('$');
  combattre('o1');

  /* La Criée : le terminal de Root installe {y} et {p}, puis Néko {P}. */
  taper('2k 2k 6h K');
  passerDialogue(30);
  etat('root');
  expect(JEU.cap.has('y') && JEU.cap.has('P')).toBe(true);

  /* La faille ne s’écrit pas : {a} au bord est refusé, le registre de caisses y tombe. */
  taper('j 4l');
  etat('sur PONT');
  taper('3l a');
  etat('a refusé');
  expect(JEU.ins).toBeFalsy();
  taper('p');
  etat('caisses tombent');
  expect(X.coupureComblee('criee')).toBe(false);

  /* {y}{w} sur le tronçon gravé, puis {p} au bord : la passerelle est comblée. */
  taper('3h y w');
  etat('yw');
  taper('3l p');
  etat('p');
  expect(X.coupureComblee('criee')).toBe(true);

  /* La rive est : Ping installe {.}. */
  taper('l 2j l j 2l K');
  passerDialogue(30);
  etat('ping');
  expect(JEU.cap.has('.')).toBe(true);

  /* Les deux étals : {d}{0}, puis {.}. */
  taper('3l 4k');
  etat('étal A');
  taper('d 0');
  etat('d0');
  taper('4h 2k .');
  etat('.');
  expect(JEU.M[6].join('').includes('=') || JEU.M[8].join('').includes('=')).toBe(false);
  taper('3h h');
  combattre('o2');
  expect(JEU.cap.has('c')).toBe(true);

  /* Le piège : le dernier {d} a écrasé PONT dans le registre ; les caisses tombent dans la faille. */
  taper('2h P');
  etat('piège');
  expect(X.coupureComblee('haute')).toBe(false);

  /* Recopier PONT sur la passerelle posée, revenir, {P}. */
  taper('6l 2j 4l 3j 6h 2k 4h y w');
  etat('recopie');
  expect(X.texteRegistre(JEU.reg)).toBe(LANGUE === 'en' ? 'SPAN' : 'PONT');
  taper('4l 2j 6l 3k 4h 2k 6h P');
  etat('P');
  expect(X.coupureComblee('haute')).toBe(true);

  /* Le belvédère, puis l’allée des CLIC : {c}{w}, quatre lettres, {Échap}, puis {.}. */
  taper('4h 2k 2h 2k 2l l');
  etat('CLIC 1');
  taper('c w abcd <Esc>');
  etat('cw');
  taper('5l l .');
  etat('CLIC 2 .');
  expect(JEU.M[2].join('').includes('C')).toBe(false);
  taper('l');
  combattre('o3');

  /* La Halle : le Répétiteur, puis le monte-charge. */
  taper('3l j');
  combattre('repetiteur');
  taper('k 2l K');
  passerDialogue(30);
  etat('fin');
  expect(JEU.fin).toBe(true);
  await instantane('parcours-operateurs', texte());
});

test('Le panneau du belvédère se lit, une affichette de plus à chaque lecture', () => {
  X.lancerZone('operateurs');
  passerDialogue(30);
  JEU.r = 1;
  JEU.c = 4;
  const lus: string[] = [];
  for (let i = 0; i < 5; i++) {
    X.jouerTouche('K');
    expect(JEU.mode).toBe('dialogue');
    expect(JEU.dlg.qui).toBe('panneau');
    lus.push(JEU.dlg.lignes[0]);
    passerDialogue(30);
  }
  expect(new Set(lus).size).toBe(4);
  expect(lus[4]).toBe(lus[0]);
});
