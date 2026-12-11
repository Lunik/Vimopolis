/* Le combat : une grille sur le canvas, et le glitch en SVG par-dessus. */

import { RM } from '../../../commun/mouvement';
import { choc } from './effets';
import { dessinerGlitch } from '../../assets/ville/glitchs';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import { JEU } from '../../logique';

/* Le combat : grille sur le canvas, glitch en SVG par-dessus (dessinerGlitchDuCombat). Renvoie l’éclair rouge de la morsure (0 à 1). */
export function dessinerFondCombat(cbctx: CanvasRenderingContext2D, now: number) {
  const cb = JEU.combat;
  if (!cb) return 0;
  cbctx.fillStyle = COULEURS_VILLE.void;
  cbctx.fillRect(0, 0, 150, 100);
  cbctx.strokeStyle = COULEURS_VILLE.grid;
  cbctx.lineWidth = 1;
  for (let i = 0; i <= 150; i += 15) {
    cbctx.beginPath();
    cbctx.moveTo(i + 0.5, 0);
    cbctx.lineTo(i + 0.5, 100);
    cbctx.stroke();
  }

  for (let j = 0; j <= 100; j += 15) {
    cbctx.beginPath();
    cbctx.moveTo(0, j + 0.5);
    cbctx.lineTo(150, j + 0.5);
    cbctx.stroke();
  }

  return Math.max(0, 1 - (now - choc.eclair) / 400);
}

/* Le glitch du combat tremble à chaque coup réussi, et s’efface en clignotant quand il est vaincu. */
export function dessinerGlitchDuCombat(g: any, now: number) {
  const cb = JEU.combat;
  if (!cb) return;
  const s = RM ? 0 : Math.max(0, 1 - (now - choc.secousse) / 300) * 8 * Math.sin(now / 20);
  if (cb.fini === 'victoire') g.globalAlpha = Math.max(0.12, 1 - (now % 2000) / 2000);
  dessinerGlitch(g, 75 + s, 50, { c2: 96, boucle: 100 }[cb.id] || 80, now, 0, cb.id);
  g.globalAlpha = 1;
}
