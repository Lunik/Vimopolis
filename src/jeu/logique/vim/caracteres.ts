/* Les classes de caractères de Vim : un « mot » est fait de lettres, de chiffres et de _ ;
   la ponctuation forme ses propres mots ; les blancs séparent. */

export const estMot = ch => ch !== undefined && /[\p{L}\p{N}_]/u.test(ch);

export const classeCaractere = ch => (ch === undefined || ch === ' ' || ch === '\t' ? 0 : estMot(ch) ? 2 : 1);

export const estChiffre = t => /^[0-9]$/.test(t);

export const derniereColonne = (L, r) => Math.max(0, L[r].length - 1);

export const premierNonBlanc = line => {
  const m = line.search(/\S/);
  return m < 0 ? 0 : m;
};
