/* Le vocabulaire de dessin des personnages.
   Un dessin vise une surface de 100 × 100 et parle l’API du canvas 2D : en pratique un SvgCtx,
   qui le traduit en SVG. Pendant un dessin, ctx est le contexte, opts ses options, echelleLueur
   l’échelle des halos ; brancher() les pose avant chaque dessin. */

import { RM } from '../../../commun/mouvement';
import { COULEURS } from './palette';

/* Options d’un dessin : t (horloge en ms), mini (sprite de carte), sil (silhouette en aplat),
   compagne (Néko-chan à côté de Root), seule (Néko-chan dessinée pour elle-même), cligne (yeux fermés),
   qui (qui parle, voir jeu.locuteurs : il choisit le signe du moniteur des voix sans visage). */
export interface OptionsDessin {
  t: number;
  mini?: boolean;
  sil?: boolean;
  compagne?: boolean;
  seule?: boolean;
  cligne?: boolean;
  qui?: string;
}

export let ctx: any;
export let opts: OptionsDessin;
export let echelleLueur = 1;

export function brancher(contexte: any, options: OptionsDessin, echelle = 1) {
  ctx = contexte;
  opts = options;
  echelleLueur = echelle;
}

/* Un tour complet, en radians. */
export const TOUR = Math.PI * 2;

/* Couleur de remplissage, et de trait ; en silhouette, tout est blanc glace. */
export const remplir = c => {
  ctx.fillStyle = opts.sil ? COULEURS.glace : c;
};
export const contour = (c, w = 2.2) => {
  ctx.strokeStyle = opts.sil ? COULEURS.glace : c;
  ctx.lineWidth = w * (opts.mini ? 1.8 : 1);
};
/* Halo néon autour de ce qui suit ; sansLueur() l’éteint. */
export const lueur = (c, b) => {
  if (opts.sil) return;
  ctx.shadowColor = c;
  ctx.shadowBlur = b * echelleLueur * (opts.mini ? 0.6 : 1);
};
export const sansLueur = () => {
  ctx.shadowBlur = 0;
};
/* Tracés : chacun commence un nouveau chemin, à remplir ou à tracer ensuite. */
export const rectArrondi = (x, y, w, h, r) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};
export const ellipse = (x, y, rx, ry, a = 0) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, a, 0, TOUR);
};
export const polygone = p => {
  ctx.beginPath();
  p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
};
export const ligne = p => {
  ctx.beginPath();
  p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
};
/* Les détails (bras, textures, décor) n’existent qu’en grand : ni sur la carte, ni en silhouette. */
export const enDetail = () => !opts.mini && !opts.sil;
/* Vrai pendant 140 ms à chaque période : un clignement. */
export const clignote = (periode, phase = 0) => !RM && (opts.t + phase) % periode < 140;
