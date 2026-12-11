/* La camarade Katia : un trapèze à chapka, marteau et ruban adhésif. */

import { RM } from '../../../commun/mouvement';
import { corps, main } from './formes';
import type { Perso } from './types';
import { COULEURS } from './palette';
import {
  contour,
  ctx,
  ellipse,
  enDetail,
  ligne,
  lueur,
  opts,
  polygone,
  rectArrondi,
  remplir,
  sansLueur
} from './pinceau';
import { visage } from './visage';
import { TOKENS, alpha } from '../../../design/tokens';

export const KATIA: Perso = {
  nom: 'Camarade Katia',
  c: COULEURS.violet,
  forme: 'trapèze',
  role: 'Alliée · bricoleuse de l’atelier de patchs',
  essence:
    'Elle répare tout avec un marteau et du ruban adhésif. Directe, chaleureuse, n’a peur de rien. « Davaï ! »',
  signes: [
    ['Trapèze', 'un corps qui s’évase vers le bas, coiffé d’une chapka'],
    ['Chapka', 'calotte bombée, bandeau de fourrure et rabats qui tombent le long des joues'],
    ['Lunettes de soudeuse', 'deux cercles autour des yeux ASCII, sans écran'],
    [
      'La clé à molette',
      'une vraie, tenue en diagonale : mâchoire fixe, mâchoire mobile, molette et trou au bout du manche'
    ],
    ['Sur le portrait', 'salopette, ceinture à outils, bottes, étincelles']
  ],
  palette: [
    [TOKENS.neon.violet, 'violet'],
    [TOKENS.perso.fourrure, 'fourrure'],
    [TOKENS.neon.glace, 'glace']
  ],
  expr: 'joie',
  ligne: 'Davaï, Cursy, entre ! Ici, on répare tout avec un marteau et du ruban adhésif.',
  dessin(e) {
    if (enDetail()) {
      remplir(COULEURS.fourrure);
      contour(COULEURS.violet, 1.4);
      rectArrondi(33, 88, 13, 7, 3);
      ctx.fill();
      ctx.stroke();
      rectArrondi(54, 88, 13, 7, 3);
      ctx.fill();
      ctx.stroke();
    }

    const tronc = () =>
      polygone([
        [36, 43],
        [64, 43],
        [71, 92],
        [29, 92]
      ]);
    corps(tronc, COULEURS.violet, [40, 52, 20, 26]);
    if (enDetail()) {
      ctx.save();
      tronc();
      ctx.clip();
      remplir(TOKENS.perso.tablier);
      ctx.fillRect(28, 64, 44, 28);
      ctx.restore();
      contour(alpha(TOKENS.neon.violet, 0.6), 1.4);
      ligne([
        [40, 58],
        [39, 65]
      ]);

      ctx.stroke();
      ligne([
        [60, 58],
        [61, 65]
      ]);

      ctx.stroke();
      remplir(COULEURS.glace);
      ellipse(39, 66, 1.5, 1.5);
      ctx.fill();
      ellipse(61, 66, 1.5, 1.5);
      ctx.fill();
      remplir(COULEURS.cigare);
      polygone([
        [31, 80],
        [69, 80],
        [69.6, 85],
        [30.4, 85]
      ]);

      ctx.fill();
      remplir(COULEURS.glace);
      ctx.fillRect(48, 80.5, 4, 4);
      remplir(COULEURS.glace);
      ctx.fillRect(57, 75, 2, 6);
      remplir(COULEURS.violet);
      ctx.fillRect(61, 76, 2.4, 5);
      remplir(COULEURS.fourrure);
      ctx.fillRect(36, 74, 2.4, 7);
    }

    if (enDetail()) {
      remplir(COULEURS.corps);
      contour(COULEURS.violet, 1.8);
      ellipse(31, 60, 4.6, 13, 0.28);
      ctx.fill();
      ctx.stroke();
      main(27.6, 73, 3.8);
    }

    visage(50, 44, e, { ecran: false });
    contour(COULEURS.violet, 1.6);
    ellipse(43, 50.7, 5.6, 5.6);
    ctx.stroke();
    ellipse(57, 50.7, 5.6, 5.6);
    ctx.stroke();
    ligne([
      [48.6, 50.5],
      [51.4, 50.5]
    ]);

    ctx.stroke();
    if (enDetail()) {
      remplir(COULEURS.glace);
      ctx.globalAlpha = 0.45;
      ellipse(40.8, 48.4, 1.4, 0.9);
      ctx.fill();
      ellipse(54.8, 48.4, 1.4, 0.9);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    /* Chapka : rabats, calotte bombée, puis bandeau de fourrure par-dessus. */
    remplir(COULEURS.corpsHl);
    contour(COULEURS.violet, 1.8);
    rectArrondi(27, 37, 9, 21, 4);
    ctx.fill();
    ctx.stroke();
    rectArrondi(64, 37, 9, 21, 4);
    ctx.fill();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.glace, 0.4), 1);
      ligne([
        [31.5, 58],
        [30.5, 66]
      ]);

      ctx.stroke();
      ligne([
        [68.5, 58],
        [69.5, 66]
      ]);

      ctx.stroke();
    }

    const calotte = () => {
      ctx.beginPath();
      ctx.moveTo(31, 36);
      ctx.bezierCurveTo(31, 24, 40, 20.5, 50, 20.5);
      ctx.bezierCurveTo(60, 20.5, 69, 24, 69, 36);
      ctx.closePath();
    };

    remplir(COULEURS.corpsHl);
    calotte();
    ctx.fill();
    contour(COULEURS.violet, 1.8);
    calotte();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.violet, 0.45), 1);
      ctx.beginPath();
      ctx.moveTo(50, 21);
      ctx.quadraticCurveTo(48.5, 27, 50, 33);
      ctx.stroke();
    }

    remplir(COULEURS.fourrure);
    contour(COULEURS.violet, 1.8);
    rectArrondi(27, 32, 46, 9, 4.5);
    ctx.fill();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.glace, 0.25), 1);
      for (let i = 0; i < 9; i++) {
        const x = 30.5 + i * 4.6;
        ligne([
          [x, 34 + (i % 2) * 2],
          [x + 1.4, 37 + (i % 2) * 2]
        ]);

        ctx.stroke();
      }
    }
    /* Clé à molette, dessinée dans son axe puis tournée en diagonale. */
    const cle = () => {
      rectArrondi(0, -2.6, 31, 5.2, 2.6);
      ctx.fill();
      ctx.stroke();
      polygone([
        [29, -4.6],
        [34, -7.6],
        [44, -7],
        [44.6, -3],
        [37, -2.4],
        [37, 2.4],
        [42, 2.6],
        [42, 6.6],
        [34, 7],
        [29, 4.6]
      ]);

      ctx.fill();
      ctx.stroke();
    };

    const sc = Math.hypot(24, 46) / 44.6;
    ctx.save();
    ctx.translate(64, 86);
    ctx.rotate(Math.atan2(-46, 24));
    ctx.scale(sc, sc);
    remplir(COULEURS.glace);
    contour(COULEURS.violet, 1.1 / sc);
    lueur(COULEURS.violet, 6);
    cle();
    sansLueur();
    if (enDetail()) {
      contour(COULEURS.corps, 0.9);
      for (const x of [32.6, 34.2, 35.8]) {
        ligne([
          [x, 3.2],
          [x, 6]
        ]);

        ctx.stroke();
      }
    }

    ctx.restore();
    main(69, 76, 4.2);
    if (enDetail()) {
      contour(COULEURS.glace, 1.1);
      const p = RM ? 0.5 : (opts.t / 400) % 1;
      ctx.globalAlpha = 1 - p;
      for (const a of [-0.5, 0, 0.5]) {
        const r = 6 + p * 8,
          b = Math.PI * 1.65 + a;
        ligne([
          [91 + Math.cos(b) * r * 0.4, 34 + Math.sin(b) * r * 0.4],
          [91 + Math.cos(b) * r * 0.75, 34 + Math.sin(b) * r * 0.75]
        ]);

        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }
  }
};
