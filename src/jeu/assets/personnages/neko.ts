/* Néko-chan : l’hologramme aux oreilles de chat qui veille sur Root. */

import { RM } from '../../../commun/mouvement';
import { mot } from './formes';
import type { Perso } from './types';
import { COULEURS } from './palette';
import { contour, ctx, ellipse, enDetail, ligne, lueur, opts, polygone, remplir, sansLueur } from './pinceau';
import { visage } from './visage';
import { TOKENS, alpha } from '../../../design/tokens';

export const NEKO: Perso = {
  nom: 'Néko-chan',
  c: COULEURS.violet,
  forme: 'triangle',
  role: 'Alliée · intelligence holographique de Root',
  essence:
    'La seule à pouvoir dire à Root d’aller dormir. Douce, inquiète pour lui, toujours en projection. « Ganbatte ! »',
  signes: [
    ['Triangle', 'une robe triangulaire, des couettes qui tombent droit le long du corps'],
    ['Hologramme', 'translucide, lignes de balayage sur la robe, elle scintille'],
    ['Oreilles de chat', 'deux triangles au-dessus de la tête, visibles à 44 px'],
    [
      'Sur le portrait',
      'faisceau et socle de projecteur, nœud dans les cheveux, mèches, joues violettes, volants, cœur et étincelles en ASCII'
    ]
  ],
  palette: [
    [TOKENS.neon.glace, 'glace'],
    [TOKENS.neon.violet, 'violet']
  ],
  expr: 'joie',
  ligne: 'Ganbatte, Cursy ! Root-senpai compte sur toi <3',
  dessin(e) {
    const a0 = RM ? 0.82 : 0.74 + 0.1 * Math.sin(opts.t / 260);
    if (enDetail() || opts.seule) {
      remplir(alpha(TOKENS.neon.violet, 0.12));
      polygone([
        [40, 96],
        [60, 96],
        [72, 26],
        [28, 26]
      ]);

      ctx.fill();
      remplir(COULEURS.corpsHl);
      contour(COULEURS.violet, 1.2);
      ellipse(50, 96, 11, 2.5);
      ctx.fill();
      ctx.stroke();
    }

    ctx.globalAlpha = a0;
    lueur(COULEURS.violet, 8);
    remplir(alpha(TOKENS.neon.glace, 0.72));
    contour(COULEURS.violet, 1.8);
    const couette = s => {
      ctx.beginPath();
      ctx.moveTo(50 + s * 13, 42);
      ctx.quadraticCurveTo(50 + s * 22, 54, 50 + s * 18, 72);
      ctx.quadraticCurveTo(50 + s * 15, 56, 50 + s * 9, 47);
      ctx.closePath();
    };

    couette(-1);
    ctx.fill();
    ctx.stroke();
    couette(1);
    ctx.fill();
    ctx.stroke();
    polygone([
      [50, 52],
      [67, 88],
      [33, 88]
    ]);

    ctx.fill();
    ctx.stroke();
    polygone([
      [36, 33],
      [39, 16],
      [47, 28]
    ]);

    ctx.fill();
    ctx.stroke();
    polygone([
      [64, 33],
      [61, 16],
      [53, 28]
    ]);

    ctx.fill();
    ctx.stroke();
    ellipse(50, 39, 16, 15);
    ctx.fill();
    ctx.stroke();
    sansLueur();
    if (enDetail()) {
      contour(COULEURS.violet, 1.2);
      ligne([
        [35.5, 85],
        [40, 81],
        [44.5, 85],
        [50, 81],
        [55.5, 85],
        [60, 81],
        [64.5, 85]
      ]);

      ctx.stroke();
      ligne([
        [42, 27],
        [44, 33]
      ]);

      ctx.stroke();
      ligne([
        [50, 25],
        [49, 31]
      ]);

      ctx.stroke();
      ligne([
        [58, 27],
        [56, 33]
      ]);

      ctx.stroke();
      remplir(COULEURS.violet);
      polygone([
        [57, 25],
        [64, 21],
        [63, 29]
      ]);

      ctx.fill();
      polygone([
        [57, 25],
        [51, 20],
        [52, 28]
      ]);

      ctx.fill();
      ellipse(57, 25, 1.6, 1.6);
      ctx.fill();
      remplir(alpha(TOKENS.neon.violet, 0.35));
      ellipse(40.5, 46, 3, 1.5);
      ctx.fill();
      ellipse(59.5, 46, 3, 1.5);
      ctx.fill();
    }

    visage(50, 33.3, e, {
      ecran: false,
      c: COULEURS.nuit,
      sombre: true,
      a: 0.8,
      clip: () => ellipse(50, 39, 16, 15)
    });

    if (enDetail()) {
      remplir(alpha(TOKENS.nuit.fond, 0.2));
      for (let y = 56; y < 90; y += 3.5) ctx.fillRect(28, y, 44, 1);
      mot('<3', 77, 28, 7, COULEURS.violet, a0);
      (
        [
          ['+', 22, 22],
          ['*', 82, 52],
          ['+', 18, 76]
        ] as [string, number, number][]
      ).forEach(([c, x, y], i) =>
        mot(
          c,
          x,
          y + (RM ? 0 : Math.sin(opts.t / 400 + i) * 2),
          7,
          COULEURS.glace,
          0.4 + 0.4 * ((i + Math.floor(opts.t / 500)) % 2)
        )
      );
    }

    ctx.globalAlpha = 1;
  }
};
