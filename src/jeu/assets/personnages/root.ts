/* Root : une boule à casque et lunettes rondes, son bol de nouilles, Néko-chan à son côté. */

import { RM } from '../../../commun/mouvement';
import { bras, corps, fumee, main } from './formes';
import { PERSOS, Perso } from './index';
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

export const ROOT: Perso = {
  nom: 'Root',
  c: COULEURS.violet,
  forme: 'cercle',
  role: 'Allié · ingénieur légendaire, chef de la résistance de Petit-Octet',
  essence:
    'Gros, lent à se lever, imbattable au clavier. Il vit de nouilles et de café froid, sous l’œil de Néko-chan.',
  signes: [
    ['Cercle', 'une boule posée au sol, la plus large de la troupe, coiffée d’un gros casque'],
    ['Casque et lunettes rondes', 'pas d’écran : ses yeux ASCII sont directement dans les verres'],
    [
      'Le bol de nouilles',
      'baguettes plantées dans les nouilles, vapeur qui ondule sur le portrait, réduit à un bol sur la carte'
    ],
    [
      'Sur le portrait',
      'bras courts, barbe de trois jours, câble de casque, tache de café, et Néko-chan qui flotte à sa droite en prenant les mêmes expressions que lui'
    ]
  ],
  palette: [
    [TOKENS.neon.violet, 'violet'],
    [TOKENS.perso.corps, 'corps'],
    [TOKENS.neon.glace, 'glace']
  ],
  expr: 'joie',
  ligne: 'Conseil de vieux briscard : un nombre devant une commande la répète. {6l}, et tu es chez elle.',
  dessin(e) {
    bras(21, 74, 7, 11, 0.5);
    corps(() => ellipse(52, 63, 34, 32), COULEURS.violet, [40, 46, 26, 22]);
    if (enDetail()) {
      remplir(alpha(TOKENS.perso.cigare, 0.45));
      ellipse(40, 75, 4, 3, 0.3);
      ctx.fill();
      ellipse(43, 78, 1.6, 1.4);
      ctx.fill();
    }

    visage(52, 40, e, { ecran: false });
    if (enDetail()) {
      remplir(alpha(TOKENS.neon.glace, 0.3));
      for (let i = 0; i < 12; i++) ctx.fillRect(42 + ((i * 37) % 20), 57.5 + ((i * 13) % 3), 0.9, 0.9);
    }

    contour(COULEURS.glace, 1.5);
    ellipse(45, 46.7, 5.8, 5.8);
    ctx.stroke();
    ellipse(59, 46.7, 5.8, 5.8);
    ctx.stroke();
    ligne([
      [50.8, 46.4],
      [53.2, 46.4]
    ]);

    ctx.stroke();
    lueur(COULEURS.violet, 6);
    contour(COULEURS.violet, 3.4);
    ctx.beginPath();
    ctx.arc(52, 48, 30, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    sansLueur();
    remplir(COULEURS.corpsHl);
    contour(COULEURS.violet, 1.8);
    rectArrondi(18, 40, 9, 17, 3);
    ctx.fill();
    ctx.stroke();
    rectArrondi(77, 40, 9, 17, 3);
    ctx.fill();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.violet, 0.7), 1.2);
      ctx.beginPath();
      ctx.moveTo(82, 57);
      ctx.bezierCurveTo(90, 66, 70, 70, 76, 80);
      ctx.stroke();
    }

    bras(78, 80, 6.5, 8, -0.5);
    main(74, 84, 3.6);
    /* Le bol, puis ses nouilles, puis les baguettes qui sortent des nouilles. */
    remplir(COULEURS.glace);
    polygone([
      [70, 71],
      [85, 71],
      [83, 88],
      [72, 88]
    ]);

    ctx.fill();
    remplir(COULEURS.violet);
    ctx.fillRect(71, 76, 13.4, 3);
    if (enDetail()) {
      remplir(COULEURS.corps);
      ellipse(77.5, 71.2, 7.2, 1.6);
      ctx.fill();
      contour(COULEURS.cigare, 1.6);
      ligne([
        [76, 71.6],
        [82, 60.5]
      ]);

      ctx.stroke();
      ligne([
        [79.5, 71.2],
        [86.5, 61.5]
      ]);

      ctx.stroke();
    }

    fumee(74, 67, 22, 0);
    fumee(80, 67, 18, 0.45, TOKENS.neon.glace, 0.35);
    /* Néko-chan flotte près de lui, en grand comme sur la carte. */
    if (!opts.sil && opts.compagne !== false) {
      const [nx, nk] = opts.mini ? [70, 0.36] : [76, 0.3];
      ctx.save();
      ctx.translate(nx, RM ? 2 : 2 + Math.sin(opts.t / 420) * 2);
      ctx.scale(nk, nk);
      PERSOS.neko.dessin(e);
      ctx.restore();
    }
  }
};
