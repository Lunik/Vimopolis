/* Compatibilité : les codes produits par l’ancien site statique (avant React) restent lisibles,
   et le nouveau moteur réécrit exactement les mêmes codes pour le même profil et le même sel. */
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import * as X from '../src/jeu/logique';

const cas: { profil: any; sel: number; code: string }[] = JSON.parse(
  readFileSync(new URL('./codes-v1.json', import.meta.url), 'utf8')
);

test('les codes de l’ancien site sont là', () => {
  expect(cas.length).toBeGreaterThan(0);
});

test.each(cas)('$code se relit et se réécrit à l’identique', ({ profil, sel, code }) => {
  const lu = X.codeLire(code);
  expect(lu.erreur).toBeFalsy();
  expect(lu.records).toEqual(profil.records);
  expect(X.codeEcrire(profil, sel)).toBe(code);
});
