/* Les glitchs : des grilles de pixels magenta qui rongent les mots. */

import { RM } from '../../../commun/mouvement';
import { mot } from './formes';
import type { Perso } from './types';
import { COULEURS, MAGENTA_SOMBRE } from './palette';
import { ctx, enDetail, lueur, opts, remplir, sansLueur } from './pinceau';
import { TOKENS } from '../../../design/tokens';

export const GLITCHS: Perso = {
  nom: 'Les glitchs',
  c: COULEURS.magenta,
  forme: 'grille',
  role: 'Ennemis · fautes de frappe qui ont pris confiance en elles',
  essence:
    'Le parasite ronge les lettres, l’écho répète tout ce qu’il touche. Ils ne parlent pas : ils déforment.',
  signes: [
    ['Grilles de pixels', 'le parasite est une tique à pattes, l’écho une onde sonore en losange'],
    ['Dédoublement en magenta sombre', 'jamais en cyan, la couleur du joueur'],
    ['Yeux glacés', 'deux pixels clairs, la seule chose fixe chez eux'],
    [
      'Sur le portrait',
      'l’écho traîne deux copies fantômes ; chacun porte au-dessus de lui le mot qu’il a corrompu'
    ]
  ],
  palette: [
    [TOKENS.neon.magenta, 'magenta'],
    [TOKENS.perso.magentaSombre, 'magenta sombre'],
    [TOKENS.neon.glace, 'glace']
  ],
  expr: 'neutre',
  ligne: 'Le pont pont est est soljde soljde…',
  dessin() {
    const motif = (P, ox, oy, px, alpha, yeux) => {
      const w = P[0].length,
        tick = RM ? 0 : Math.floor(opts.t / 110),
        dx = RM ? px * 0.25 : (((tick * 7 + ox) % 3) - 1) * px * 0.3 + px * 0.2;
      (
        [
          [MAGENTA_SOMBRE, -dx, 0.9],
          [COULEURS.magenta, dx, 1]
        ] as [string, number, number][]
      ).forEach(([c, off, a], k) => {
        if (opts.sil && k === 0) return;
        remplir(c);
        ctx.globalAlpha = a * alpha;
        if (k === 1) lueur(COULEURS.magenta, 8);
        P.forEach((row, i) => {
          const sh = !RM && enDetail() && (tick + i * 3) % 7 === 0 ? px * 0.6 : 0;
          for (let j = 0; j < w; j++)
            if (row[j] === '1') ctx.fillRect(ox + j * px + off + sh, oy + i * px, px - 0.8, px - 0.8);
        });

        sansLueur();
      });

      ctx.globalAlpha = alpha;
      remplir(COULEURS.glace);
      lueur(COULEURS.glace, 4);
      yeux.forEach(([i, j]) =>
        ctx.fillRect(ox + j * px + px * 0.2 + dx, oy + i * px + px * 0.2, px * 0.6, px * 0.6)
      );

      sansLueur();
      ctx.globalAlpha = 1;
    };

    const TIQUE = ['10001', '01110', '11111', '01110', '10101'],
      ONDE = ['0001000', '0011100', '1011101', '1111111', '1011101', '0011100'];
    motif(TIQUE, 8, 48, 6.4, 1, [
      [1, 1],
      [1, 3]
    ]);

    if (enDetail()) {
      motif(ONDE, 62, 38, 5.6, 0.18, [
        [2, 2],
        [2, 4]
      ]);

      motif(ONDE, 56, 38, 5.6, 0.35, [
        [2, 2],
        [2, 4]
      ]);

      const j = RM ? 0 : Math.floor(opts.t / 140) % 5 === 0 ? 1.5 : 0;
      mot('chqat', 24 - j, 38, 7, MAGENTA_SOMBRE);
      mot('chqat', 24 + j, 38, 7, COULEURS.magenta);
      mot('pont pont', 68 - j, 26, 7, MAGENTA_SOMBRE);
      mot('pont pont', 68 + j, 26, 7, COULEURS.magenta);
      remplir(COULEURS.magenta);
      for (let i = 0; i < 7; i++) {
        const x = ((i * 37 + Math.floor(opts.t / 300) * 11) % 90) + 5,
          y = 80 + ((i * 17) % 14);
        ctx.globalAlpha = 0.5;
        ctx.fillRect(x, y, 2.4, 2.4);
      }

      ctx.globalAlpha = 1;
    }

    motif(ONDE, 48, 38, 5.6, 1, [
      [2, 2],
      [2, 4]
    ]);
  }
};
