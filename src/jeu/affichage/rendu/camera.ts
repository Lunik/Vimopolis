/* La caméra suit Cursy. Sa position affichée glisse vers sa vraie case : un pas paraît fluide,
   un bond se voit (traînée et petit saut). ZOOM : la ville est zoomée de 35 %. */

import { RM } from '../../../commun/mouvement';
import { tailleCase, vue } from './toiles';
import { HAUTEUR_CARTE, JEU, LARGEUR_CARTE } from '../../logique';

export const ZOOM = 1.35;
export const camera = { x: -1, y: 0 };

/* x, y : Cursy dans la ville ; ex, ey : Cursy dans le Simulateur. 0 : à placer d’un coup. */
export const positionAffichee = { x: 0, y: 0, ex: 0, ey: 0 };

/* Le bond en cours : vrai quand Cursy est loin de sa case, avec la distance qui reste. */
export const bond = { enCours: false, distance: 0, depuisX: 0, depuisY: 0 };

/* Fait avancer Cursy affiché et la caméra d’une image. */
export function suivreCursy() {
  const T = tailleCase,
    VW = LARGEUR_CARTE * T,
    VH = HAUTEUR_CARTE * T,
    vw = vue.l / ZOOM,
    vh = vue.h / ZOOM;
  const tx = (JEU.c + 0.5) * T,
    ty = (JEU.r + 0.5) * T;
  const p = positionAffichee;
  if (!p.x) {
    p.x = tx;
    p.y = ty;
  }

  const d = Math.hypot(tx - p.x, ty - p.y);
  bond.depuisX = p.x;
  bond.depuisY = p.y;
  bond.enCours = d > T * 1.5;
  bond.distance = d;
  p.x += (tx - p.x) * (RM ? 1 : 0.3);
  p.y += (ty - p.y) * (RM ? 1 : 0.3);

  /* La caméra centre Cursy sans sortir de la carte, et rattrape doucement. Une vue plus large
     (ou plus haute) que la carte la garde centrée. */
  const borner = (v: number, max: number) => (max < 0 ? max / 2 : Math.max(0, Math.min(max, v)));
  const cx = borner(p.x - vw / 2, VW - vw),
    cy = borner(p.y - vh / 2, VH - vh);
  if (camera.x < 0 || RM) {
    camera.x = cx;
    camera.y = cy;
  } else {
    camera.x += (cx - camera.x) * 0.1;
    camera.y += (cy - camera.y) * 0.1;
  }
}
