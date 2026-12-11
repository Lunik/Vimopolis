/* Petit-Octet, la première zone : sa carte, ses alliés et ses glitchs. */

import { HAUTEUR_CARTE, LARGEUR_CARTE } from '../../ville/carte';

export function carteDePetitOctet() {
  const M = Array.from({ length: HAUTEUR_CARTE }, (_, r) =>
    Array.from({ length: LARGEUR_CARTE }, (_, c) =>
      r === 0 || r === HAUTEUR_CARTE - 1 || c === 0 || c === LARGEUR_CARTE - 1 ? 'T' : '.'
    )
  );

  const set = (r, c, ch) => {
    M[r][c] = ch;
  };

  for (let r = 1; r < HAUTEUR_CARTE - 1; r++) for (let c = 14; c <= 17; c++) set(r, c, '~');
  set(7, 16, '.');
  for (let c = 1; c <= 13; c++) set(8, c, 'T');
  set(8, 6, 'o');
  for (let c = 2; c <= 4; c++) {
    set(9, c, 'R');
    set(10, c, '#');
  }

  set(10, 3, 'D');
  for (let c = 9; c <= 11; c++) {
    set(9, c, 'R');
    set(10, c, '#');
  }

  set(10, 10, 'D');
  for (let r = 9; r <= 13; r++) set(r, 6, ',');
  set(12, 8, 'P');
  [
    [12, 2],
    [13, 3],
    [11, 12],
    [13, 11],
    [12, 12]
  ].forEach(([r, c]) => set(r, c, 'F'));
  for (let r = 4; r <= 7; r++) {
    set(r, 5, 'T');
    set(r, 7, 'T');
    set(r, 6, ',');
  }

  for (let c = 6; c <= 12; c++) set(3, c, ',');
  set(2, 10, 'S');
  [
    [1, 2],
    [2, 2],
    [5, 2],
    [6, 3],
    [5, 10],
    [7, 9],
    [1, 9],
    [1, 11]
  ].forEach(([r, c]) => set(r, c, 'T'));
  set(4, 12, 'P');
  for (let c = 18; c <= 21; c++) set(7, c, ',');
  for (let r = 4; r <= 6; r++) set(r, 21, ',');
  for (let r = 1; r <= 2; r++) for (let c = 20; c <= 22; c++) set(r, c, 'W');
  set(3, 21, 'E');
  for (let r = 9; r <= 13; r++) for (let c = 18; c <= 24; c++) if ((r * 2 + c) % 4 === 0) set(r, c, 'T');
  [
    [10, 19],
    [12, 22],
    [5, 23],
    [2, 18]
  ].forEach(([r, c]) => set(r, c, 'F'));
  return M;
}

export const DEPART_PETIT_OCTET = { r: 11, c: 6 };

export const ALLIES_PETIT_OCTET = [
  { id: 'doyenne', nom: 'Root', r: 12, c: 4, genre: 'root' },
  { id: 'forge', nom: 'Camarade Katia', r: 12, c: 10, genre: 'kea' },
  { id: 'passeur', nom: 'Ping, farmeur', r: 6, c: 12, genre: 'ping' }
];

export const GLITCHS_PETIT_OCTET = [
  { id: 'c1', r: 5, c: 6 },
  { id: 'c2', r: 5, c: 21 }
];
