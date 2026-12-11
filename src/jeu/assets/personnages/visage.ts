/* Le visage en ASCII, commun à toute la troupe. */

import { COULEURS } from './palette';
import { contour, ctx, lueur, opts, rectArrondi, remplir, sansLueur } from './pinceau';
import { TOKENS } from '../../../design/tokens';

/* Grille de visage commune : même écran 26 × 16, yeux au même tiers, même police pour toute la troupe.
   Les visages sont en pur ASCII. */
export const VISAGES = {
  neutre: ['o', '_', 'o'],
  joie: ['^', '_', '^'],
  colere: ['o', 'n', 'o'],
  surprise: ['O', 'o', 'O'],
  suffisant: ['-', 'u', '-']
};
export const FACE = { w: 26, h: 16, px: 9, ecart: 7 };
export function visage(cx, top, e, o: any = {}) {
  const w = FACE.w,
    h = FACE.h,
    cadre = () => rectArrondi(cx - w / 2, top, w, h, 4.5);
  if (o.ecran !== false) {
    remplir(COULEURS.term);
    cadre();
    ctx.fill();
    if (o.bord && !opts.sil) {
      contour(o.bord, 1.2);
      ctx.stroke();
    }
  }

  let [g1, m, g2] = VISAGES[e] || VISAGES.neutre;
  if (opts.cligne && (e === 'neutre' || e === 'joie')) g1 = g2 = '-';
  const px = FACE.px * (opts.mini ? 1.25 : 1),
    ey = top + h * 0.42,
    ec = FACE.ecart,
    c = o.c || COULEURS.glace;
  ctx.save();
  (o.clip || cadre)();
  ctx.clip();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${px}px ${TOKENS.police.dessin}`;
  ctx.globalAlpha *= o.a || 1;
  remplir(c);
  if (!o.sombre) lueur(c, 5);
  ctx.fillText(g1, cx - ec, ey);
  ctx.fillText(g2, cx + ec, ey);
  if (!opts.mini || e === 'surprise')
    ctx.fillText(m, cx, (opts.mini ? top + h * 0.86 : top + h * 0.8) - (m === '_' ? px * 0.3 : 0));
  if (e === 'colere') {
    ctx.font = `700 ${px * 0.8}px ${TOKENS.police.dessin}`;
    ctx.fillText('\\', cx - ec, ey - px * 0.52);
    ctx.fillText('/', cx + ec, ey - px * 0.52);
  }

  sansLueur();
  ctx.restore();
}
