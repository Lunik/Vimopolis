/* Le petit Vim des combats fait comme le vrai : chaque cas de vim-reference.json a été rejoué dans
   Vim 9 (vim -N -u NONE, shiftwidth=2, expandtab), qui a noté le texte, le curseur et le registre sans nom
   (tests/aide/reference-vim.mjs). On rejoue ici les mêmes touches dans l’émulateur.
   « ⎋ » est la touche Échap, « ␖ » est Ctrl-v ; un registre en bloc a le type « b ». */
import { expect, test } from 'vitest';
import { Vim } from '../src/jeu/logique/vim/Vim';
import CAS from './vim-reference.json';

const touches = (t: string) => [...t].map(k => (k === '⎋' ? '<Esc>' : k === '␖' ? '<C-v>' : k));

for (const cas of CAS)
  test(`${cas.touches} sur ${JSON.stringify(cas.src)}`, () => {
    const v = new Vim(cas.src.split('\n'));
    for (const k of touches(cas.touches)) v.key(k);
    expect({
      texte: v.L.join('\n'),
      r: v.r,
      c: v.c,
      registre: v.reg,
      type: v.regBloc ? 'b' : v.regLignes ? 'V' : 'v'
    }).toEqual({ texte: cas.texte, r: cas.r, c: cas.c, registre: cas.registre, type: cas.type });
  });
