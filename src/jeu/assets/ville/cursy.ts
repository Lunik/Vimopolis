/* Cursy sur la carte : son sprite (le portrait simplifié), ou une barre en mode Insertion. */

import { scene } from '../personnages/scene';
import { eteindre, lueur } from './outils';
import { COULEURS_VILLE } from './palette';

/* ---- Personnages ---- */
export function dessinerCursy(g, x, y, S, now, ins) {
  if (ins) {
    /* En Insertion, Cursy devient une barre, comme le curseur de Vim. */
    const h = S * 0.72,
      w = Math.max(3, S * 0.14);
    g.fillStyle = COULEURS_VILLE.lime;
    lueur(g, COULEURS_VILLE.lime, S * 0.6);
    g.fillRect(x - w / 2, y - h / 2, w, h);
    g.fillRect(x - w * 1.6, y - h / 2, w * 3.2, Math.max(2, w * 0.6));
    g.fillRect(x - w * 1.6, y + h / 2 - Math.max(2, w * 0.6), w * 3.2, Math.max(2, w * 0.6));
    eteindre(g);
    return;
  }
  /* Le sprite de carte de Cursy : le portrait simplifié de la planche. */
  g.save();
  g.translate(x - S / 2, y - S / 2);
  g.scale(S / 100, S / 100);
  scene(g, 'cursy', { t: now, mini: true, fixe: true, k: S / 100, decalCligne: x });
  g.restore();
}
