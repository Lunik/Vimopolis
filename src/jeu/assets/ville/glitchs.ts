/* Les glitchs, sur la carte comme en combat : une grille de pixels magenta qui tremble,
   doublée d’un fantôme sombre, et deux yeux blancs. */

import { hash } from '../../../commun/hash';
import { RM } from '../../../commun/mouvement';
import { eteindre, lueur } from './outils';
import { COULEURS_VILLE } from './palette';
import { TOKENS } from '../../../design/tokens';

/* Le motif de chaque glitch, ligne par ligne (1 = pixel allumé). */
const MOTIFS_GLITCHS: Record<string, string[]> = {
  c1: ['01110', '11111', '10101', '11111', '01010'],
  c2: ['1000001', '0111110', '1101011', '1111111', '1011101', '0100010'],
  i1: ['11011', '11111', '10101', '11011', '10001'],
  i2: ['011110', '111111', '110011', '111111', '011110', '001100'],
  boucle: ['001111100', '011000110', '110000011', '100000001', '110000011', '011000110', '001111100'],
  o1: ['110011', '111111', '011110', '111111', '110011'],
  o2: ['0111110', '1111111', '1010101', '1111111', '0110110', '0100010'],
  o3: ['1010101', '0111110', '1101011', '0111110', '1010101'],
  v1: ['1100011', '1110111', '0111110', '1101011', '1111111', '0011100'],
  v2: ['111100', '011110', '001111', '011110', '111100'],
  v3: ['1010101', '1010101', '1111111', '1010101', '1010101', '1000001'],
  r1: ['0011100', '0111110', '1101011', '1111111', '1111111', '1010101'],
  r2: ['011111110', '000010000', '110111011', '111111111'],
  r3: ['1110111', '1010101', '1110111', '1111111', '0110110'],
  archiviste: [
    '111111111',
    '110111011',
    '111111111',
    '111000111',
    '111111111',
    '111000111',
    '111111111',
    '011000110',
    '011000110'
  ],
  golem: [
    '000111000',
    '000111000',
    '111111111',
    '101111101',
    '101111101',
    '000111000',
    '001101100',
    '011000110',
    '011000110'
  ],
  repetiteur: [
    '000111000',
    '001111100',
    '011111110',
    '110101011',
    '111111111',
    '011111110',
    '010111010',
    '110000011',
    '100000001'
  ]
};

/* Les yeux : la ligne, puis les colonnes. */
const YEUX_GLITCHS: Record<string, [number, number[]]> = {
  c1: [2, [1, 3]],
  c2: [2, [2, 4]],
  i1: [2, [1, 3]],
  i2: [2, [1, 4]],
  boucle: [3, [3, 5]],
  o1: [1, [1, 4]],
  o2: [2, [2, 4]],
  o3: [2, [2, 4]],
  repetiteur: [3, [3, 5]],
  v1: [3, [2, 4]],
  v2: [1, [2, 4]],
  v3: [2, [2, 4]],
  golem: [1, [3, 5]],
  r1: [2, [2, 4]],
  r2: [2, [2, 6]],
  r3: [1, [1, 5]],
  archiviste: [1, [2, 6]]
};

/* La taille de chaque glitch sur la carte, en cases. */
export const TAILLE_GLITCHS: Record<string, number> = {
  c1: 0.9,
  c2: 1.2,
  i1: 0.9,
  i2: 1,
  boucle: 1.5,
  o1: 1,
  o2: 1.1,
  o3: 1.1,
  repetiteur: 1.6,
  v1: 1.1,
  v2: 1,
  v3: 1.1,
  golem: 1.7,
  r1: 1,
  r2: 1.1,
  r3: 1.1,
  archiviste: 1.7
};

/* Dessine le glitch id centré en (x, y), de taille s ; phase désynchronise son tremblement. */
export function dessinerGlitch(g, x, y, s, now, phase, id) {
  const P = MOTIFS_GLITCHS[id],
    w = P[0].length,
    px = s / (w + 1),
    oy = y - (px * P.length) / 2 + (RM ? 0 : Math.sin(now / 300 + phase) * px * 0.3),
    ox = x - (px * w) / 2;
  const tick = RM ? 0 : Math.floor(now / 110 + phase),
    dx = RM ? px * 0.25 : ((hash(tick, phase | 0) % 3) - 1) * px * 0.3 + px * 0.2;
  (
    [
      [TOKENS.perso.magentaSombre, -dx, 0.9],
      [COULEURS_VILLE.magenta, dx, 1]
    ] as [string, number, number][]
  ).forEach(([col, off, a]) => {
    g.fillStyle = col;
    g.globalAlpha = a;
    if (a === 1) lueur(g, COULEURS_VILLE.magenta, s * 0.22);
    /* Un seul tracé par passe : en SVG, chaque rectangle isolé recevrait son propre flou de lueur. */
    g.beginPath();
    P.forEach((row, i) => {
      const sh = !RM && hash(tick, i + 9) % 6 === 0 ? px * 0.6 : 0;
      for (let j = 0; j < w; j++)
        if (row[j] === '1') g.rect(ox + j * px + off + sh, oy + i * px, px - 0.6, px - 0.6);
    });

    g.fill();

    eteindre(g);
  });

  g.globalAlpha = 1;
  const [ey, xs] = YEUX_GLITCHS[id];
  g.fillStyle = TOKENS.neon.glace;
  lueur(g, TOKENS.neon.glace, s * 0.1);
  g.beginPath();
  xs.forEach(j => g.rect(ox + j * px + px * 0.2 + dx, oy + ey * px + px * 0.2, px * 0.6, px * 0.6));
  g.fill();
  eteindre(g);
}
