/* Don Puntatore : la flèche de souris devenue parrain, feutre et cigare. */

import { RM } from '../../../commun/mouvement';
import { FLECHE } from './formes';
import type { Perso } from './types';
import { COULEURS, ROUGE_SOMBRE } from './palette';
import { contour, ctx, enDetail, ligne, lueur, opts, polygone, remplir, sansLueur } from './pinceau';
import { visage } from './visage';
import { TOKENS, alpha } from '../../../design/tokens';

export const PUNTATORE: Perso = {
  nom: 'Don Puntatore',
  c: COULEURS.rouge,
  forme: 'flèche',
  role: 'Antagoniste · parrain de la Famiglia Puntatore',
  essence:
    'Le pointeur de souris devenu parrain. Il a confisqué les flèches du clavier et vend des clics. Poli, menaçant, très content de lui. « Capisce ? »',
  signes: [
    ['Flèche', 'son corps entier est le pointeur classique, plus massif que les alliés'],
    ['Le fedora', 'en feutre, calotte pincée et ruban rouge, enfoncé sur la pointe jusqu’à la cacher'],
    ['L’air suffisant', 'paupières mi-closes « - u - » par défaut ; la colère, il la garde pour vous'],
    ['Une ombre en pointeur', 'même son ombre au sol a la forme d’une flèche'],
    [
      'Sur le portrait',
      'deux sbires-flèches dans son dos, cravate rouge inclinée dans l’axe du pointeur, qui se balance, chaussures bicolores'
    ]
  ],
  palette: [
    [TOKENS.neon.rouge, 'rouge'],
    [TOKENS.perso.costume, 'costume'],
    [TOKENS.perso.feutre, 'feutre'],
    [TOKENS.perso.rougeSombre, 'sbires']
  ],
  expr: 'suffisant',
  ligne: 'Les flèches du clavier, elles sont à moi. Vous voulez bouger ? Vous cliquez. Capisce ?',
  dessin(e) {
    const fleche = () => polygone(FLECHE),
      FEUTRE = TOKENS.perso.feutre;
    if (!opts.sil) {
      remplir(alpha(TOKENS.nuit.noir, 0.5));
      polygone(FLECHE.map(([x, y]) => [x + (y - 12) * 0.28 + 2, 92.5 + (y - 12) * 0.055]));
      ctx.fill();
    }

    if (enDetail())
      for (const [ox, oy, s] of [
        [4, 56, 0.27],
        [64, 22, 0.24]
      ]) {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(s, s);
        remplir(ROUGE_SOMBRE);
        fleche();
        ctx.fill();
        contour(alpha(TOKENS.neon.rouge, 0.55), 4);
        fleche();
        ctx.stroke();
        remplir(COULEURS.glace);
        ctx.globalAlpha = 0.8;
        ctx.fillRect(36, 44, 5, 3);
        ctx.fillRect(46, 44, 5, 3);
        ctx.globalAlpha = 1;
        ctx.restore();
      }
    if (enDetail()) {
      remplir(COULEURS.glace);
      polygone([
        [54, 93],
        [67, 88],
        [70, 93],
        [57, 98]
      ]);

      ctx.fill();
      remplir(COULEURS.costume);
      polygone([
        [54, 93],
        [59, 91],
        [61, 96],
        [57, 98]
      ]);

      ctx.fill();
    }

    remplir(COULEURS.costume);
    fleche();
    ctx.fill();
    if (enDetail()) {
      const a = -0.32 + (RM ? 0 : Math.sin(opts.t / 520) * 0.035);
      ctx.save();
      ctx.translate(43.5, 61);
      ctx.rotate(a);
      remplir(COULEURS.rouge);
      polygone([
        [-2.1, 0],
        [2.1, 0],
        [1.4, 3],
        [-1.4, 3]
      ]);

      ctx.fill();
      polygone([
        [-1.3, 3.4],
        [1.3, 3.4],
        [2.7, 13],
        [0, 16.5],
        [-2.7, 13]
      ]);

      ctx.fill();
      ctx.restore();
    }

    lueur(COULEURS.rouge, 10);
    contour(COULEURS.rouge, 2.4);
    ctx.lineJoin = 'round';
    fleche();
    ctx.stroke();
    sansLueur();
    visage(43, 42, e, { ecran: false, c: COULEURS.rouge });
    /* Fedora en feutre, enfoncé : la calotte cache la pointe de la flèche. */
    ctx.save();
    ctx.translate(31, 21);
    ctx.rotate(-0.14);
    const calotte = () => {
      ctx.beginPath();
      ctx.moveTo(-11, 1);
      ctx.lineTo(-10, -9);
      ctx.quadraticCurveTo(-9, -12.5, -5, -12.5);
      ctx.quadraticCurveTo(0, -10, 5, -12.5);
      ctx.quadraticCurveTo(9, -12.5, 10, -9);
      ctx.lineTo(11, 1);
      ctx.closePath();
    };

    remplir(FEUTRE);
    calotte();
    ctx.fill();
    contour(COULEURS.rouge, 1.8);
    calotte();
    ctx.stroke();
    if (enDetail()) {
      contour(alpha(TOKENS.neon.rouge, 0.45), 1);
      ligne([
        [-5.5, -10.6],
        [-4.6, -6.5]
      ]);

      ctx.stroke();
      ligne([
        [5.5, -10.6],
        [4.6, -6.5]
      ]);

      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3.5, -11.3);
      ctx.quadraticCurveTo(0, -8.3, 3.5, -11.3);
      ctx.stroke();
    }

    remplir(COULEURS.rouge);
    ctx.fillRect(-10.6, -4.6, 21.2, 3);
    if (enDetail()) {
      polygone([
        [6.5, -4.6],
        [9.5, -6.4],
        [9.5, -1.6]
      ]);

      ctx.fill();
    }

    const bord = () => {
      ctx.beginPath();
      ctx.moveTo(-19, -1.5);
      ctx.quadraticCurveTo(-21, 1.5, -15, 2.5);
      ctx.quadraticCurveTo(0, 6.5, 15, 2.5);
      ctx.quadraticCurveTo(21, 1.5, 19, -1.5);
      ctx.quadraticCurveTo(0, 1.5, -19, -1.5);
      ctx.closePath();
    };

    remplir(FEUTRE);
    bord();
    ctx.fill();
    contour(COULEURS.rouge, 1.8);
    bord();
    ctx.stroke();
    ctx.restore();
  }
};
