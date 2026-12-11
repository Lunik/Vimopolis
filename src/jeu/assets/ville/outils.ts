/* Petits outils de dessin sur canvas : rectangle arrondi, halo néon. */

export function rectArrondi(g, x, y, w, h, r) {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
}

export const lueur = (g, col, blur) => {
  g.shadowColor = col;
  g.shadowBlur = blur;
};

export const eteindre = g => {
  g.shadowBlur = 0;
  g.shadowColor = 'transparent';
};
