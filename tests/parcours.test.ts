/* Une partie complète de Petit-Octet, de la planque de Root jusqu’au sas de la tour. */
import { expect, test } from 'vitest';
import { solutionTapee } from './aide/langue';
import { instantane, passerDialogue, taper, trace } from './aide/jeu';
import * as X from '../src/jeu/logique';

const { JEU } = X;

/* Le chemin le plus court dans le Simulateur de bond, en bonds de 1 à 3 cases (recherche en largeur). */
function resoudreSimulateur(): string[] {
  const P = X.SIMULATEUR_CLES,
    D = X.SIMULATEUR_SORTIE;
  type Etat = { r: number; c: number; want: number; p: number; path: string[] };
  const vus = new Set<string>();
  let file: Etat[] = [{ r: 0, c: 0, want: 0, p: 0, path: [] }];
  while (file.length) {
    const suivante: Etat[] = [];
    for (const s of file)
      for (const k of 'hjklwbe')
        for (const n of [1, 2, 3]) {
          const t = X.mouvementDansGrille(X.SIMULATEUR_GRILLE, s.r, s.c, s.want, k, n);
          if (!t || X.estDansLeVide(t.r, t.c)) continue;
          let p = s.p;
          P.forEach(([a, b], i) => {
            if (a === t.r && b === t.c) p |= 1 << i;
          });
          const path = [...s.path, (n > 1 ? n : '') + k];
          if (t.r === D[0] && t.c === D[1] && p === 3) return path;
          const cle = [t.r, t.c, t.want, p].join();
          if (!vus.has(cle)) {
            vus.add(cle);
            suivante.push({ r: t.r, c: t.c, want: t.want, p, path });
          }
        }
    file = suivante;
  }
  throw new Error('simulateur sans solution');
}

test('Petit-Octet se termine, étape par étape', async () => {
  const { noter, texte } = trace();
  const etat = (l: string) =>
    noter(
      l.padEnd(14),
      '|',
      JEU.mode,
      `(${JEU.r},${JEU.c})`,
      'niv',
      String(JEU.niv),
      'xp',
      String(JEU.xp),
      'pv',
      String(JEU.pv),
      'cap',
      [...JEU.cap].join(','),
      '|',
      X.quete(),
      '|',
      JEU.msg
    );

  X.lancerZone();
  passerDialogue(30);
  taper('j h h K');
  passerDialogue(30);
  etat('doyenne');
  taper('6l K');
  passerDialogue(30);
  etat('forge');
  expect(JEU.cap.has('x')).toBe(true);
  taper('4h 3k k');
  etat('sur bloc');
  taper('l');
  etat('retenu');
  taper('x');
  passerDialogue(30);
  etat('rocher');
  taper('k k k');
  etat('vers c1');
  passerDialogue(30);
  etat('c1 intro');
  expect(JEU.combat?.id).toBe('c1');
  taper(solutionTapee('c1'));
  expect(JEU.combat.fini).toBe('victoire');
  etat('c1 combat');
  taper('<CR>');
  passerDialogue(30);
  etat('c1 fin');

  /* Le sanctuaire : se placer sous lui, puis parler. */
  taper('2k 4l k');
  etat('vers S');
  taper('K');
  passerDialogue(30);
  etat('sanctuaire');
  expect(JEU.mode).toBe('enigme');
  const route = resoudreSimulateur();
  noter('simulateur', route.join(' '));
  for (const tok of route) for (const ch of tok) X.jouerTouche(ch);
  expect(JEU.enig.fini).toBeTruthy();
  taper('<CR>');
  passerDialogue(30);
  etat('après énigme');

  /* Le gué : bondir deux fois par-dessus le flux. */
  taper('3l 5j');
  etat('gué');
  taper('w');
  etat('w1');
  taper('w');
  etat('w2');
  taper('2k l l l');
  etat('chemin');
  taper('k');
  passerDialogue(30);
  etat('c2 combat');
  expect(JEU.combat?.id).toBe('c2');
  noter(JEU.combat.def.src, '->', JEU.combat.def.tgt);
  taper(solutionTapee('c2'));
  expect(JEU.combat.fini).toBe('victoire');
  taper('<CR>');
  passerDialogue(30);
  etat('c2 fin');
  taper('k k');
  etat('sur sas');
  taper('K');
  passerDialogue(30);
  etat('fin');

  expect(JEU.fin).toBe(true);
  await instantane('parcours', texte());
});
