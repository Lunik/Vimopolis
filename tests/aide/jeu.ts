/* Jouer au clavier dans les tests : une suite de touches, les dialogues qu’on fait défiler, et la trace d’une partie. */
import { expect } from 'vitest';
import { LANGUE } from './langue';
import * as X from '../../src/jeu/logique';

const { JEU } = X;

/* « 6l K <Esc> » : chaque mot est une suite de touches, <…> une touche nommée. */
export function taper(s: string) {
  for (const k of s.split(' ')) {
    if (k.startsWith('<')) X.jouerTouche(k);
    else for (const ch of k) X.jouerTouche(ch);
  }
}

/* Fait défiler le dialogue en cours jusqu’au bout (au plus n répliques). */
export function passerDialogue(n = 40) {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < n) X.jouerTouche('j');
}

/* La trace d’une partie : une ligne par étape, comparée à son instantané. */
export function trace() {
  const lignes: string[] = [];
  return {
    lignes,
    noter: (...morceaux: unknown[]) => {
      lignes.push(morceaux.map(m => (typeof m === 'string' ? m : JSON.stringify(m))).join(' '));
    },
    texte: () => lignes.join('\n')
  };
}

/* Compare une trace à son instantané, rangé par langue : tests/__instantanes__/<langue>/<nom>.txt. */
export async function instantane(nom: string, valeur: unknown) {
  const texte = typeof valeur === 'string' ? valeur : JSON.stringify(valeur, null, 2);
  await expect(texte + '\n').toMatchFileSnapshot(`./__instantanes__/${LANGUE}/${nom}.txt`);
}
