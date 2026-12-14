/* Lit une suite de touches en mode Normal et dit ce qu’elle demande : un mouvement, une commande,
   un opérateur avec son mouvement… ou « more » s’il manque des touches, « bad » si elle ne veut rien dire. */

import { estChiffre } from './caracteres';

export const MOUVEMENTS = new Set(['h', 'j', 'k', 'l', 'w', 'b', 'e', '0', '^', '$', 'G']);

export const COMMANDES_SIMPLES = new Set([
  'x',
  'X',
  'D',
  'C',
  's',
  'u',
  '.',
  'i',
  'a',
  'I',
  'A',
  'o',
  'O',
  '~',
  'Y'
]);

export function analyserCommande(t) {
  let i = 0,
    n1 = '';
  while (i < t.length && estChiffre(t[i]) && !(t[i] === '0' && n1 === '')) n1 += t[i++];
  if (i >= t.length) return 'more';
  const n = n1 ? +n1 : 0;
  const mot = () => {
    if (i >= t.length) return 'more';
    const m = t[i++];
    if (MOUVEMENTS.has(m)) return { key: m };
    if (m === 'g') {
      if (i >= t.length) return 'more';
      return t[i++] === 'g' ? { key: 'gg' } : 'bad';
    }

    if (m.length === 1 && 'fFtT'.includes(m)) {
      if (i >= t.length) return 'more';
      const a = t[i++];
      return a.length === 1 ? { key: m, arg: a } : 'bad';
    }

    return 'bad';
  };

  const k = t[i];
  /* {v}, {V} et {Ctrl}{v} ouvrent le mode Visuel ; {g}{v} rallume la dernière sélection ; {g}{~} est un opérateur. */
  if (k === 'v' || k === 'V' || k === '<C-v>') return { type: 'visuel', k, n };
  if (k === 'g' && i + 1 < t.length && (t[i + 1] === 'v' || t[i + 1] === '~')) {
    if (t[i + 1] === 'v') return { type: 'gv', n };
    i += 2;
    return operateur('g~');
  }

  if (MOUVEMENTS.has(k) || k === 'g' || (k.length === 1 && 'fFtT'.includes(k))) {
    const m = mot();
    return typeof m === 'string' ? m : { type: 'move', m, n };
  }

  i++;
  if (COMMANDES_SIMPLES.has(k)) return { type: k, n };
  if (k === 'p' || k === 'P') return { type: k, n };
  if (k === 'r') {
    if (i >= t.length) return 'more';
    return t[i].length === 1 ? { type: 'r', arg: t[i], n } : 'bad';
  }

  if (k === 'd' || k === 'c' || k === 'y' || k === '>' || k === '<') return operateur(k);
  return 'bad';

  /* Un opérateur et ce qu’il vise : un mouvement, un objet de texte, ou la ligne ({d}{d}, {>}{>}, {g}{~}{~}). */
  function operateur(k: string) {
    let n2 = '';
    while (i < t.length && estChiffre(t[i]) && !(t[i] === '0' && n2 === '')) n2 += t[i++];
    if (i >= t.length) return 'more';
    const nn = (n || 1) * (n2 ? +n2 : 1),
      aN = !!(n || n2);
    const double = k === 'g~' ? t[i] === '~' || (t[i] === 'g' && t[i + 1] === '~') : t[i] === k;
    if (k === 'g~' && t[i] === 'g' && i + 1 >= t.length) return 'more';
    if (double) return { type: 'op', op: k, lineop: true, n: nn };
    if ((t[i] === 'i' || t[i] === 'a') && k !== '>' && k !== '<') {
      const kind = t[i++];
      if (i >= t.length) return 'more';
      return t[i].length === 1 ? { type: 'op', op: k, obj: { kind, ch: t[i] }, n: nn } : 'bad';
    }

    const m = mot();
    if (typeof m === 'string') return m;
    return { type: 'op', op: k, m, n: aN ? nn : 0 };
  }
}
