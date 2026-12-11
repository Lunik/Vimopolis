/* Ping, le farmeur : un ovale à sac à dos, antenne et diode de latence. */

import { RM } from '../../../commun/mouvement';
import { corps, mot } from './formes';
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
  rectArrondi,
  remplir,
  sansLueur
} from './pinceau';
import { visage } from './visage';
import { TOKENS, alpha } from '../../../design/tokens';

export const PING: Perso = {
  nom: 'Ping',
  c: COULEURS.violet,
  forme: 'ovale',
  role: 'Allié · farmeur de paquets, campé près du flux',
  essence:
    'Joueur de MMO reconverti, il farme vingt heures par jour et connaît chaque relais du flux. Calcule tout en loot. « Nǐ hǎo ! »',
  signes: [
    ['Ovale', 'une tête ronde sur un corps arrondi, adossé à son sac'],
    ['Sac de randonnée', 'un sac à dos étroit qui dépasse au-dessus des épaules'],
    [
      'Antenne à diode',
      'vissée sur l’arceau du casque, la diode clignote sur le portrait comme sur la carte'
    ],
    [
      'Sur le portrait',
      'casque de téléopérateur d’un seul tenant avec micro-perche et câble qui pend, bretelles et sangle de poitrine, baskets, butin qui monte'
    ]
  ],
  palette: [
    [TOKENS.neon.violet, 'violet'],
    [TOKENS.perso.corpsClair, 'sac'],
    [TOKENS.neon.glace, 'glace']
  ],
  expr: 'joie',
  ligne:
    'Nǐ hǎo, Cursy ! Moi, je farme des paquets dans le flux, vingt heures par jour. Le loot est bon ce soir.',
  dessin(e) {
    /* Sac à dos, plus étroit, qui dépasse au-dessus des épaules. */
    remplir(COULEURS.corpsHl);
    contour(COULEURS.violet, 1.8);
    rectArrondi(29, 36, 44, 43, 9);
    ctx.fill();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.violet, 0.5), 1);
      ligne([
        [33, 42],
        [69, 42]
      ]);

      ctx.stroke();
    }

    if (enDetail()) {
      remplir(COULEURS.glace);
      contour(COULEURS.violet, 1.2);
      rectArrondi(36, 89, 12, 6, 3);
      ctx.fill();
      ctx.stroke();
      rectArrondi(54, 89, 12, 6, 3);
      ctx.fill();
      ctx.stroke();
      remplir(COULEURS.violet);
      ctx.fillRect(38, 92, 8, 1.2);
      ctx.fillRect(56, 92, 8, 1.2);
    }

    corps(() => rectArrondi(34, 50, 34, 42, 13), COULEURS.violet, [40, 58, 16, 20]);
    if (enDetail()) {
      contour(COULEURS.fourrure, 3);
      ligne([
        [40, 52],
        [41, 86]
      ]);

      ctx.stroke();
      ligne([
        [62, 52],
        [61, 86]
      ]);

      ctx.stroke();
      contour(COULEURS.glace, 1);
      ligne([
        [40.5, 66],
        [61.5, 66]
      ]);

      ctx.stroke();
      remplir(COULEURS.glace);
      ctx.fillRect(49, 64.6, 4, 2.8);
    }
    /* Bras simples : un ovale chacun, le long du corps. */
    remplir(COULEURS.corps);
    contour(COULEURS.violet, 1.8);
    ellipse(30.5, 66, 4.6, 13, 0.12);
    ctx.fill();
    ctx.stroke();
    ellipse(71.5, 66, 4.6, 13, -0.12);
    ctx.fill();
    ctx.stroke();
    /* Tête ronde, mèches en bataille, serre-tête à antenne. */
    corps(() => ellipse(51, 37, 15.5, 14.5), COULEURS.violet, [45, 31, 8, 6]);
    visage(51, 32.5, e, { ecran: false });
    /* Casque de téléopérateur bas de gamme, d’un seul tenant : arceau fin, deux écouteurs plats, micro-perche
       qui part de l’écouteur gauche, antenne vissée sur l’arceau, câble qui pend. */
    if (enDetail()) {
      contour(COULEURS.fourrure, 1.2);
      ctx.beginPath();
      ctx.moveTo(34.5, 42);
      ctx.bezierCurveTo(32, 50, 38, 52, 37, 60);
      ctx.stroke();
    }

    contour(COULEURS.violet, 1.8);
    ligne([
      [60.4, 24],
      [65, 11]
    ]);

    ctx.stroke();
    if (RM || Math.floor(opts.t / 700) % 2 === 0) {
      remplir(COULEURS.glace);
      lueur(COULEURS.violet, 8);
      ellipse(65.4, 9.6, 3.2, 3.2);
      ctx.fill();
      sansLueur();
    } else {
      contour(COULEURS.glace, 1);
      ellipse(65.4, 9.6, 2.8, 2.8);
      ctx.stroke();
    }

    contour(COULEURS.glace, 1.8);
    ctx.beginPath();
    ctx.arc(51, 37, 16.2, Math.PI, Math.PI * 2);
    ctx.stroke();
    if (enDetail()) {
      remplir(COULEURS.fourrure);
      ctx.fillRect(33.6, 33, 3.2, 4);
      ctx.fillRect(65.2, 33, 3.2, 4);
    }

    remplir(COULEURS.corpsHl);
    contour(COULEURS.glace, 1.4);
    rectArrondi(31.5, 35.5, 6, 9, 2.5);
    ctx.fill();
    ctx.stroke();
    rectArrondi(64.5, 35.5, 6, 9, 2.5);
    ctx.fill();
    ctx.stroke();
    contour(COULEURS.glace, 1.6);
    ctx.beginPath();
    ctx.moveTo(35, 43.5);
    ctx.quadraticCurveTo(36, 49.5, 43, 48.5);
    ctx.stroke();
    remplir(COULEURS.fourrure);
    contour(COULEURS.glace, 1);
    ellipse(44.6, 48.3, 2.2, 1.8);
    ctx.fill();
    ctx.stroke();
    if (enDetail()) {
      const p = RM ? 0.4 : (opts.t / 1300) % 1;
      mot('+1 loot', 84, 30 - p * 14, 5, COULEURS.glace, 1 - p);
    }
  }
};
