/* Des nombres aux bits, des bits aux octets, des octets au texte en base 32 de Crockford, et retour. */

export const ALPHABET_BASE32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export function bitsEcrire(champs) {
  const bits = [];
  for (const [v, n] of champs) for (let i = n - 1; i >= 0; i--) bits.push(Math.floor(v / 2 ** i) % 2);
  const o = [];
  for (let i = 0; i < bits.length; i += 8)
    o.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0) << (8 - Math.min(8, bits.length - i)));
  return o;
}

export function bitsLire(octets) {
  let pos = 0;
  const bits = octets.flatMap(o => [7, 6, 5, 4, 3, 2, 1, 0].map(i => (o >> i) & 1));
  return n => {
    let v = 0;
    for (let i = 0; i < n; i++) v = v * 2 + bits[pos++];
    return v;
  };
}

export function base32Ecrire(octets) {
  const bits = octets.flatMap(o => [7, 6, 5, 4, 3, 2, 1, 0].map(i => (o >> i) & 1));
  let s = '';
  for (let i = 0; i < bits.length; i += 5)
    s += ALPHABET_BASE32[bits.slice(i, i + 5).reduce((a, b) => a * 2 + b, 0)];
  return s;
}

export function base32Lire(s) {
  const bits = [...s].flatMap(c => {
      const v = ALPHABET_BASE32.indexOf(c);
      return [4, 3, 2, 1, 0].map(i => (v >> i) & 1);
    }),
    o = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) o.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
  return o;
}
