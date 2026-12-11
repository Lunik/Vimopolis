/* Les formes que plusieurs personnages partagent : le corps néon, les bras et les mains,
   le texte décoratif, la flèche de la Famiglia, la fumée. */

import { RM } from '../../../commun/mouvement';
import { COULEURS } from './palette';
import { contour, ctx, ellipse, enDetail, ligne, lueur, opts, remplir, sansLueur } from './pinceau';
import { TOKENS } from '../../../design/tokens';

/* Le corps à contour néon */
export function corps(chemin, role, lumiere?: [number, number, number, number]) {
  remplir(COULEURS.corps);
  chemin();
  ctx.fill();
  if (enDetail() && lumiere) {
    ctx.save();
    chemin();
    ctx.clip();
    remplir(COULEURS.corpsHl);
    ctx.globalAlpha = 0.55;
    ellipse(lumiere[0], lumiere[1], lumiere[2], lumiere[3]);
    ctx.fill();
    ctx.restore();
  }

  lueur(role, 10);
  contour(role);
  chemin();
  ctx.stroke();
  sansLueur();
}

/* Texte décoratif (étiquettes, fragments corrompus), seulement sur le portrait. */
export function mot(t, x, y, px, c, a = 1) {
  if (!enDetail()) return;
  ctx.globalAlpha = a;
  ctx.font = `700 ${px}px ${TOKENS.police.dessin}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  remplir(c);
  ctx.fillText(t, x, y);
  ctx.globalAlpha = 1;
}
export const bras = (x, y, rx, ry, a, c = COULEURS.violet) => {
  if (!enDetail()) return;
  remplir(COULEURS.corps);
  contour(c, 1.8);
  ellipse(x, y, rx, ry, a);
  ctx.fill();
  ctx.stroke();
};
export const main = (x, y, r, c = COULEURS.violet) => {
  if (!enDetail()) return;
  remplir(COULEURS.corpsHl);
  contour(c, 1.4);
  ellipse(x, y, r, r);
  ctx.fill();
  ctx.stroke();
};
/* Le pointeur de Don Puntatore, réutilisé pour son ombre et ses sbires. */
export const FLECHE = [
  [28, 12],
  [28, 88],
  [45, 74],
  [56, 97],
  [68, 92],
  [57, 70],
  [82, 70]
];

/* Fumée organique : une volute qui ondule, s’élargit et s’efface en montant. */
export function fumee(x, y, haut, phase, c = TOKENS.neon.glace, a0 = 0.5) {
  if (!enDetail()) return;
  const t = RM ? 0 : opts.t,
    n = 16,
    a1 = ctx.globalAlpha;
  const p = s => [x + Math.sin(s * 5.5 - t / 520 + phase * 6) * (0.8 + s * 4.5) + s * 3, y - s * haut];
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const s0 = i / n,
      [x0, y0] = p(s0),
      [x1, y1] = p((i + 1) / n);
    ctx.globalAlpha = a1 * a0 * (1 - s0) * Math.min(1, s0 * 4 + 0.3);
    contour(c, 1.7 - s0 * 0.9);
    ligne([
      [x0, y0],
      [x1, y1]
    ]);

    ctx.stroke();
  }

  ctx.globalAlpha = a1;
}
