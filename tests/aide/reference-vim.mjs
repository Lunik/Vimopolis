/* Rejoue des cas dans le vrai Vim et écrit ce qu’il en sort : le texte, le curseur et le registre sans nom.
   C’est ainsi qu’est produit tests/vim-reference.json, que tests/vim.test.ts compare à l’émulateur.

     node tests/aide/reference-vim.mjs cas.json > resultats.json

   Un registre de lignes est écrit sans son saut de ligne final ; un bloc a le type « b ».

   cas.json : [{ "src": "un\ndeux", "touches": "jdd" }, …]. Dans les touches, « ⎋ » est Échap et « ␖ » est Ctrl-v.
   Vim est lancé sans configuration (vim -N -u NONE), avec les réglages de Vimopolis : shiftwidth=2 et
   expandtab. Il faut Vim 9 sur la machine : ce script ne tourne pas dans la CI. */

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const cas = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const dossier = mkdtempSync(join(tmpdir(), 'vim-reference-'));

/* Les touches en notation de :normal, entre guillemets doubles. */
const enNotation = t =>
  [...t]
    .map(k => (k === '⎋' ? '\\<Esc>' : k === '␖' ? '\\<C-v>' : k === '"' ? '\\"' : k === '\\' ? '\\\\' : k))
    .join('');

const resultats = cas.map(({ src, touches }, i) => {
  const texte = join(dossier, `texte-${i}.txt`),
    sortie = join(dossier, `sortie-${i}.json`),
    script = join(dossier, `script-${i}.vim`);
  writeFileSync(texte, src + '\n');
  writeFileSync(
    script,
    [
      'set encoding=utf-8 shiftwidth=2 expandtab',
      'normal! gg0',
      `execute "normal! ${enNotation(touches)}"`,
      "let s:t = getregtype('\"')",
      `call writefile([json_encode({'texte': join(getline(1, '$'), "\\n"), 'r': line('.') - 1, 'c': charcol('.') - 1, 'registre': getreg('"'), 'type': s:t[0] ==# "\\<C-v>" ? 'b' : s:t})], '${sortie}')`,
      'qall!'
    ].join('\n')
  );
  execFileSync('vim', ['-N', '-u', 'NONE', '-i', 'NONE', '-n', '-es', '-S', script, texte], {
    stdio: 'ignore'
  });
  const r = JSON.parse(readFileSync(sortie, 'utf8'));
  /* Un registre de lignes finit par un saut de ligne dans Vim ; la référence l’écrit sans. */
  const registre = r.type === 'V' ? r.registre.replace(/\n$/, '') : r.registre;
  /* Un registre vide n’a pas de type dans Vim ; la référence lui donne « v ». */
  return { src, touches, texte: r.texte, r: r.r, c: r.c, registre, type: r.type || 'v' };
});

process.stdout.write(JSON.stringify(resultats, null, 2) + '\n');
