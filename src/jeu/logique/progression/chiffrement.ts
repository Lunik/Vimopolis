/* Signature et brouillage du code de progression.
   Honnêtement : SECRET est lisible dans ce fichier. Le code arrête la triche facile (éditer un JSON, deviner
   un format), pas quelqu’un qui lit le moteur. D’où les contrôles de cohérence de profilValide. */

export const SECRET = 'Cursy·Vimopolis·03h14·la Famiglia ne répète jamais deux fois';

export function hache32(octets) {
  let h1 = 0xdeadbeef,
    h2 = 0x41c6ce57;
  for (const o of octets) {
    h1 = Math.imul(h1 ^ o, 2654435761);
    h2 = Math.imul(h2 ^ o, 1597334677);
  }

  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h1 ^ h2) >>> 0;
}

export const octetsTexte = t => [...new TextEncoder().encode(t)];

export const octets32 = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];

export function fluxDeChiffrement(sel, n) {
  let x = (hache32(octetsTexte(SECRET)) ^ Math.imul(sel + 1, 0x9e3779b1)) >>> 0 || 1;
  const out = [];
  for (let i = 0; i < n; i++) {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    out.push(x >>> 24);
  }

  return out;
}
