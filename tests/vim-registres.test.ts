/* Les registres nommés du petit Vim des combats font comme le vrai : chaque cas de vim-registres.json a été rejoué
   dans Vim 9 (tests/aide/reference-vim.mjs), qui a noté le texte, le curseur, le registre sans nom et les registres
   a, b et 0. On rejoue ici les mêmes touches dans l’émulateur. {"}{A} n’est pas émulé : il n’a donc pas de cas. */
import { expect, test } from 'vitest';
import { Vim } from '../src/jeu/logique/vim/Vim';
import CAS from './vim-registres.json';

const touches = (t: string) => [...t].map(k => (k === '⎋' ? '<Esc>' : k));
const type = (g?: { texte: string; lignes: boolean; bloc: boolean }) =>
  !g ? 'v' : g.bloc ? 'b' : g.lignes ? 'V' : 'v';

for (const cas of CAS)
  test(`${cas.touches} sur ${JSON.stringify(cas.src)}`, () => {
    const v = new Vim(cas.src.split('\n'));
    for (const k of touches(cas.touches)) v.key(k);
    const nom = (n: string) => ({ registre: v.nommes[n]?.texte ?? '', type: type(v.nommes[n]) });
    expect({
      texte: v.L.join('\n'),
      r: v.r,
      c: v.c,
      registre: v.reg,
      type: v.regBloc ? 'b' : v.regLignes ? 'V' : 'v',
      regs: { a: nom('a'), b: nom('b'), '0': nom('0') }
    }).toEqual({
      texte: cas.texte,
      r: cas.r,
      c: cas.c,
      registre: cas.registre,
      type: cas.type,
      regs: cas.regs
    });
  });

test('{"}{A} et les autres noms sont refusés : la commande est abandonnée', () => {
  const v = new Vim(['un deux']);
  for (const k of ['"', 'A']) v.key(k);
  expect(v.t).toEqual([]);
  expect(v.nommes).toEqual({});
});
