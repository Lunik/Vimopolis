/* Les bulles au-dessus des personnages. T : le côté d’une case, en pixels. */

import { eteindre, lueur, rectArrondi } from './outils';
import { COULEURS_VILLE, policeMono } from './palette';

/* Une petite bulle carrée avec une touche dedans, centrée en (x, y). */
export function dessinerBulle(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  txt: string,
  col: string,
  T: number
) {
  g.fillStyle = COULEURS_VILLE.void;
  g.strokeStyle = col;
  g.lineWidth = 1.5;
  lueur(g, col, 8);
  rectArrondi(g, x - T * 0.22, y - T * 0.22, T * 0.44, T * 0.44, 3);
  g.fill();
  g.stroke();
  eteindre(g);
  g.fillStyle = col;
  g.font = policeMono(T * 0.32);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(txt, x, y + 1);
}
