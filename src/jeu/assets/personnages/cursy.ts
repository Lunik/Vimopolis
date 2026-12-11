/* Cursy, le héros : un curseur en inverse vidéo, ses quatre touches autour de lui. */

import { RM } from '../../../commun/mouvement';
import { mot } from './formes';
import type { Perso } from './types';
import { COULEURS } from './palette';
import {
  clignote,
  contour,
  ctx,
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

export const CURSY: Perso = {
  nom: 'Cursy',
  c: COULEURS.cyan,
  forme: 'rectangle',
  role: 'Le héros · un curseur que la Famiglia n’a pas réussi à effacer',
  essence: 'Petit, têtu, toujours en train de clignoter. Il ne parle pas : il agit, une frappe à la fois.',
  signes: [
    ['Rectangle plein', 'le seul personnage en inverse vidéo : corps cyan, visage sombre'],
    ['Le clignement', 'tout son corps pâlit une fois toutes les trois secondes, comme un vrai curseur'],
    ['Le soulignement', 'un trait « _ » à ses pieds, reste de son ancienne forme'],
    [
      'Sur le portrait',
      'une traînée de ses positions passées et ses quatre touches qui flottent chacune à son rythme, un peu de travers : k en haut, j en bas, h à gauche, l à droite'
    ]
  ],
  palette: [
    [TOKENS.neon.cyan, 'cyan'],
    [TOKENS.nuit.profonde, 'nuit']
  ],
  expr: 'neutre',
  ligne: '*clignote* Pas de flèches ? Pas grave. J’ai {h}{j}{k}{l}.',
  dessin(e) {
    const dy = enDetail() ? -6 : 0,
      chemin = () => rectArrondi(34, 24 + dy, 32, 64, 7);
    if (enDetail()) {
      remplir(COULEURS.cyan);
      [
        [-16, 0.07],
        [-9, 0.14]
      ].forEach(([dx, a]) => {
        ctx.globalAlpha = a;
        rectArrondi(34 + dx, 24 + dy, 32, 64, 7);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    }

    ctx.globalAlpha = clignote(3000) ? 0.35 : 1;
    remplir(COULEURS.cyan);
    lueur(COULEURS.cyan, 12);
    chemin();
    ctx.fill();
    sansLueur();
    if (enDetail()) {
      ctx.save();
      chemin();
      ctx.clip();
      remplir(alpha(TOKENS.nuit.profonde, 0.12));
      for (let y = 27 + dy; y < 88 + dy; y += 4) ctx.fillRect(34, y, 32, 1.3);
      remplir(alpha(TOKENS.neon.glace, 0.42));
      rectArrondi(37, 28 + dy, 4, 54, 2);
      ctx.fill();
      ctx.restore();
      contour(alpha(TOKENS.nuit.profonde, 0.35), 1.2);
      rectArrondi(37.5, 27.5 + dy, 25, 57, 5);
      ctx.stroke();
    }

    visage(50, 33 + dy, e, { ecran: false, c: COULEURS.nuit, sombre: true, clip: chemin });
    remplir(COULEURS.cyan);
    ctx.globalAlpha *= 0.6;
    rectArrondi(30, 91 + dy, 40, 3.5, 1.5);
    ctx.fill();
    ctx.globalAlpha = 1;
    /* Les touches flottent hors des axes, chacune avec sa phase, sa dérive et sa petite inclinaison. */
    if (enDetail())
      (
        [
          ['k', 57, 13, 0.14],
          ['h', 12, 44, -0.17],
          ['l', 87, 60, 0.11],
          ['j', 42, 90, -0.09]
        ] as [string, number, number, number][]
      ).forEach(([k, x, y, r], i) => {
        const ph = opts.t / 900 + i * 1.9,
          m = RM ? 0 : 1;
        const xx = x + Math.cos(ph * 0.8) * 1.6 * m,
          yy = y + Math.sin(ph) * 1.8 * m,
          rot = r + Math.sin(ph * 0.7) * 0.07 * m;
        ctx.save();
        ctx.translate(xx, yy);
        ctx.rotate(rot);
        remplir(COULEURS.term);
        contour(COULEURS.cyan, 1.3);
        lueur(COULEURS.cyan, 5);
        rectArrondi(-5.5, -5.5, 11, 11, 2.2);
        ctx.fill();
        ctx.stroke();
        sansLueur();
        contour(alpha(TOKENS.neon.cyan, 0.4), 1);
        ligne([
          [-4, 4],
          [4, 4]
        ]);

        ctx.stroke();
        mot(k, 0, -0.5, 7.5, COULEURS.cyan);
        ctx.restore();
      });
  }
};
