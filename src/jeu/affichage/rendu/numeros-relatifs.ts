/* L’implant relatif (set relativenumber) : dans la marge, la distance de chaque ligne à Cursy.
   Sa propre ligne affiche son numéro, en ambre. */

import { ZOOM, camera } from './camera';
import { tailleCase } from './toiles';
import { COULEURS_VILLE, policeMono } from '../../assets/ville/palette';
import { HAUTEUR_CARTE, JEU } from '../../logique';

export function dessinerNumerosRelatifs(g: CanvasRenderingContext2D, VH: number) {
  const S = tailleCase * ZOOM,
    largeur = S * 0.8;
  g.fillStyle = COULEURS_VILLE.void;
  g.globalAlpha = 0.82;
  g.fillRect(0, 0, largeur, VH);
  g.globalAlpha = 1;
  g.fillStyle = COULEURS_VILLE.cyan;
  g.fillRect(largeur - 1, 0, 1, VH);

  g.font = policeMono(S * 0.36);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let r = 0; r < HAUTEUR_CARTE; r++) {
    const sy = (r * tailleCase + tailleCase / 2 - camera.y) * ZOOM;
    if (sy < -S || sy > VH + S) continue;
    const ici = r === JEU.r,
      numero = ici ? r + 1 : Math.abs(r - JEU.r);
    g.fillStyle = ici ? COULEURS_VILLE.amber : COULEURS_VILLE.cyan;
    g.globalAlpha = ici ? 1 : 0.8;
    g.fillText(String(numero), largeur / 2, sy);
  }

  g.globalAlpha = 1;
}
