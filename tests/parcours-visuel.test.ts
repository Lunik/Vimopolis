/* Une partie complète du Quartier Visuel, du monte-charge jusqu’au sas du Grand Écran :
   les enseignes retournées, la rangée réalignée, le cadre brisé, le pan découpé puis posé sur la faille,
   et l’échelle écrite en bloc jusqu’au belvédère. */
import { expect, test } from 'vitest';
import { SOLUTION } from './aide/langue';
import { instantane, passerDialogue, taper, trace } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

test('Le Quartier Visuel se termine, étape par étape', async () => {
  const { noter, texte } = trace();
  const etat = (l: string) =>
    noter(
      l.padEnd(14),
      '|',
      JEU.mode,
      `(${JEU.r},${JEU.c})`,
      JEU.vis ? `vis ${JEU.vis.genre} (${JEU.vis.ar},${JEU.vis.ac})→(${JEU.vis.r},${JEU.vis.c})` : '',
      'reg',
      JEU.regBloc ? `bloc ${JEU.regBloc.h}×${JEU.regBloc.w}` : X.texteRegistre(JEU.reg) || '∅',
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

  X.lancerZone('visuel');
  passerDialogue(30);
  etat('départ');

  /* Le terminal de Root, près du monte-charge, installe {v} : Néko-chan devient la tête de sélection. */
  taper('l K');
  passerDialogue(30);
  etat('root départ');
  expect(JEU.cap.has('v')).toBe(true);

  /* Katia installe {~}. Les enseignes retiennent Cursy : {v}{$}{~} éteint celles qu’il faut. */
  taper('l K');
  passerDialogue(30);
  etat('katia');
  expect(JEU.cap.has('~')).toBe(true);
  taper('4k');
  etat('enseigne');
  taper('k');
  etat('retenu');
  taper('v $');
  etat('v$');
  taper('~');
  etat('~');
  expect(JEU.M[8].slice(3, 8).join('')).toBe('ggggg');
  taper('k 4l');
  combattre('v1');

  /* Ping installe {V}, {<} et {>} ; la rangée décalée se réaligne depuis le cul-de-sac. */
  taper('2l K');
  passerDialogue(30);
  etat('ping');
  taper('3l j');
  etat('cul-de-sac');
  taper('j');
  etat('mur');
  taper('V j <');
  etat('Vj<');
  expect(X.rangeeAlignee()).toBe(true);
  taper('3j l');
  combattre('v2');

  /* Le terminal de Root installe {Ctrl}{v}, Néko l’insertion en bloc. */
  taper('h 4k 6l k 5l K');
  passerDialogue(30);
  etat('root');
  expect(JEU.cap.has('b') && JEU.cap.has('bI')).toBe(true);

  /* L’échelle, en bloc, jusqu’au belvédère, puis retour. */
  taper('5h');
  etat('échelle');
  taper('<C-v> 4k I x <Esc>');
  etat('bloc');
  expect(JEU.r).toBe(2);
  taper('k 2l K');
  passerDialogue(30);
  taper('2h 5j');
  etat('redescendu');

  /* Le pan ne se découpe pas tant que Colonne le tient. */
  taper('j l <C-v> j 4l d');
  etat('pan retenu');
  expect(JEU.regBloc).toBeFalsy();

  /* Le cadre : trop large d’abord, puis exactement le rectangle. */
  taper('k 2l k');
  etat('coin');
  taper('<C-v> 2k 3l d');
  etat('trop large');
  taper('<C-v> 2k 2l d');
  etat('cadre brisé');
  taper('k l');
  combattre('v3');

  /* Le pan d’immeuble, en bloc, puis sur la faille. */
  taper('3j 3h j');
  etat('devant le pan');
  taper('<C-v> j 4l d');
  etat('pan');
  expect(JEU.regBloc).toEqual({ h: 2, w: 4 });
  taper('k 7h 4j 4l');
  etat('bord');
  taper('p');
  etat('posé');
  expect(X.failleCouverte()).toBe(true);
  taper('5l');
  combattre('golem');

  taper('2l K');
  passerDialogue(30);
  etat('sas');
  expect(JEU.fin).toBe(true);
  await instantane('parcours-visuel', texte());
});
