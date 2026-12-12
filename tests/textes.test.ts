/* Les textes anglais et français se répondent : mêmes clés, mêmes répliques, mêmes touches {…}
   et mêmes valeurs {{…}}. Une clé oubliée dans une langue fait échouer le test. */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const dossier = (l: string) => new URL(`../src/i18n/${l}/`, import.meta.url);
const lire = (l: string, f: string) => JSON.parse(readFileSync(new URL(f, dossier(l)), 'utf8'));
const erreurs: string[] = [];
let n = 0;

/* Les touches se comparent en ensemble : l’anglais peut les citer dans un autre ordre. */
const touches = (s: string) =>
  [...s.matchAll(/(?<!\{)\{([^{}]+)\}(?!\})/g)]
    .map(m => m[1])
    .sort()
    .join(' ');
const valeurs = (s: string) =>
  [...new Set([...s.matchAll(/\{\{\s*(\w+)[^}]*\}\}/g)].map(m => m[1]))].sort().join(' ');
const balises = (s: string) =>
  [...s.matchAll(/<\/?(\w+)\s*\/?>/g)]
    .map(m => m[0])
    .sort()
    .join(' ');

function comparer(fr: any, en: any, chemin: string): unknown {
  if (typeof fr === 'string') {
    n++;
    if (typeof en !== 'string') return erreurs.push(`${chemin} : absent ou d’un autre type en anglais`);
    if (!en.trim()) erreurs.push(`${chemin} : vide en anglais`);
    for (const [nom, f] of [
      ['touches', touches],
      ['valeurs', valeurs],
      ['balises', balises]
    ] as const)
      if (f(fr) !== f(en))
        erreurs.push(`${chemin} : ${nom} différentes\n    fr : ${f(fr)}\n    en : ${f(en)}`);
    return;
  }
  if (Array.isArray(fr)) {
    if (!Array.isArray(en) || en.length !== fr.length)
      return erreurs.push(`${chemin} : pas le même nombre de répliques`);
    return fr.forEach((x, i) => comparer(x, en[i], `${chemin}[${i}]`));
  }
  if (!en || typeof en !== 'object') return erreurs.push(`${chemin} : absent en anglais`);
  const pluriel = (k: string) => k.replace(/_(zero|one|two|few|many|other)$/, '');
  for (const k of Object.keys(fr)) {
    if (k in en) comparer(fr[k], en[k], `${chemin}.${k}`);
    else if (
      !/_(zero|one|two|few|many|other)$/.test(k) ||
      !Object.keys(en).some(e => pluriel(e) === pluriel(k))
    )
      erreurs.push(`${chemin}.${k} : absent en anglais`);
  }
  for (const k of Object.keys(en))
    if (!(k in fr) && !/_(zero|one|two|few|many|other)$/.test(k))
      erreurs.push(`${chemin}.${k} : absent en français`);
}

test('les textes français et anglais se répondent', () => {
  for (const f of readdirSync(dossier('fr'))) comparer(lire('fr', f), lire('en', f), f.replace('.json', ''));
  expect(n).toBeGreaterThan(900);
  expect(erreurs, `${erreurs.length} écarts entre le français et l’anglais`).toEqual([]);
});
