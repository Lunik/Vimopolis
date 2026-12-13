/* Les cases qui bougent, redessinées à chaque image : le flux qui coule, le bloc corrompu qui grésille,
   les bornes holo qui scintillent, le Simulateur qui pulse. T : le côté d’une case, en pixels. */

import { hash } from '../../../commun/hash';
import { RM } from '../../../commun/mouvement';
import { eteindre, lueur } from './outils';
import { COULEURS_VILLE } from './palette';

export function dessinerTuileAnimee(
  g: CanvasRenderingContext2D,
  t: string,
  r: number,
  c: number,
  now: number,
  T: number
) {
  const x = c * T,
    y = r * T,
    h = hash(r, c);
  if (t === '~') {
    g.fillStyle = COULEURS_VILLE.cyan;
    for (let j = 0; j < 2; j++) {
      const len = T * 0.28,
        v = RM ? 0 : now / (26 + j * 12),
        off = ((v + ((h >> (j * 4)) % 97)) % (T + len)) - len;
      const yy = Math.max(y, y + off),
        y2 = Math.min(y + T, y + off + len);
      if (y2 <= yy) continue;
      g.globalAlpha = 0.35 + j * 0.25;
      g.fillRect(x + T * (0.28 + j * 0.38) + (h % 3), yy, 1.5, y2 - yy);
    }

    g.globalAlpha = 1;
  } else if (t === 'o') {
    const tick = RM ? 0 : Math.floor(now / 120),
      dx = RM ? 1.5 : ((hash(tick, 7) % 5) - 2) * 0.9;
    const bx = x + T * 0.14,
      by = y + T * 0.14,
      s = T * 0.72;
    g.globalAlpha = 0.65;
    g.fillStyle = COULEURS_VILLE.cyan;
    g.fillRect(bx - dx, by, s, s);
    g.globalAlpha = 1;
    g.fillStyle = COULEURS_VILLE.magenta;
    lueur(g, COULEURS_VILLE.magenta, 12);
    g.fillRect(bx + dx, by, s, s);
    eteindre(g);
    g.fillStyle = COULEURS_VILLE.void;
    for (let i = 0; i < 4; i++) {
      const k = hash(tick, i);
      g.fillRect(bx + dx + ((k % 5) * s) / 6, by + (i * s) / 4 + 2, s / 3, Math.max(1.5, s / 10));
    }
  } else if (t === 'P' || t === 'B') {
    const a = RM
      ? 0.85
      : 0.65 + 0.35 * Math.abs(Math.sin(now / 900 + c)) * (hash(Math.floor(now / 90), c) % 9 === 0 ? 0.3 : 1);
    g.globalAlpha = a;
    g.fillStyle = COULEURS_VILLE.cyan;
    lueur(g, COULEURS_VILLE.cyan, 12);
    g.fillRect(x + T * 0.14, y + T * 0.14, T * 0.72, T * 0.42);
    eteindre(g);
    g.fillStyle = COULEURS_VILLE.void;
    g.fillRect(x + T * 0.22, y + T * 0.24, T * 0.5, 1.5);
    g.fillRect(x + T * 0.22, y + T * 0.34, T * 0.36, 1.5);
    g.fillRect(x + T * 0.22, y + T * 0.44, T * 0.44, 1.5);
    g.globalAlpha = 1;
  } else if (t === 'S') {
    const p = RM ? 0.5 : (Math.sin(now / 500) + 1) / 2;
    g.strokeStyle = COULEURS_VILLE.violet;
    g.lineWidth = 2;
    lueur(g, COULEURS_VILLE.violet, 8 + p * 10);
    g.beginPath();
    g.arc(x + T / 2, y + T / 2, T * 0.34, 0, 7);
    g.stroke();
    g.globalAlpha = 0.5 + p * 0.5;
    g.beginPath();
    g.arc(x + T / 2, y + T / 2, T * 0.18, 0, 7);
    g.stroke();
    g.globalAlpha = 1;
    eteindre(g);
  }
}
