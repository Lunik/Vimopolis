/* La parallaxe : trois plans qui défilent à des vitesses différentes quand la caméra bouge.
   La ville d’en bas, visible à travers le flux (0,45×), la ville jouable (1×, zoomée),
   et un premier plan de poussière et de drones (1,6×), avec une vignette sur les bords. */

import { hash } from '../../../commun/hash';
import { RM } from '../../../commun/mouvement';
import { ZOOM, camera } from './camera';
import { ctxBas, tailleCase } from './toiles';
import { peindreFondLointain } from '../../assets/ville/fond-lointain';
import { eteindre, lueur, rectArrondi } from '../../assets/ville/outils';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import { TOKENS, alpha } from '../../../design/tokens';

const modulo = (a: number, n: number) => ((a % n) + n) % n;

let fondLointain: HTMLCanvasElement | null = null;
let motifFondLointain: CanvasPattern | null = null;
export const oublierMotifLointain = () => {
  motifFondLointain = null;
};

export function dessinerPlanLointain(VW, VH) {
  if (!fondLointain) fondLointain = peindreFondLointain();
  if (!motifFondLointain) motifFondLointain = ctxBas.createPattern(fondLointain!, 'repeat');
  const k = 0.45,
    ox = modulo(camera.x * ZOOM * k, 360),
    oy = modulo(camera.y * ZOOM * k, 360);
  ctxBas.save();
  ctxBas.translate(-ox, -oy);
  ctxBas.fillStyle = motifFondLointain!;
  ctxBas.fillRect(0, 0, VW + 360, VH + 360);
  ctxBas.restore();
}

/* Grains de poussière : position relative, taille, opacité, vitesse. */
const POUSSIERE = Array.from({ length: 40 }, (_, i) => ({
  x: (hash(i, 1) % 1000) / 1000,
  y: (hash(i, 2) % 1000) / 1000,
  s: 1 + (hash(i, 3) % 2),
  a: 0.12 + (hash(i, 4) % 30) / 100,
  v: 0.3 + (hash(i, 5) % 70) / 100
}));

/* Deux drones de la Famiglia, avec leur cône de lumière. */
const DRONES = [
  { y: 0.22, v: 0.02, ph: 0 },
  { y: 0.74, v: -0.014, ph: 0.55 }
];

export function dessinerPremierPlan(g: CanvasRenderingContext2D, now: number, VW: number, VH: number) {
  const k = 1.6,
    ox = -camera.x * ZOOM * k,
    oy = -camera.y * ZOOM * k,
    t = RM ? 0 : now / 1000;
  g.fillStyle = COULEURS_VILLE.window;
  for (const p of POUSSIERE) {
    const x = modulo(p.x * VW * 1.3 + ox + t * 9 * p.v, VW * 1.3) - VW * 0.15,
      y = modulo(p.y * VH * 1.3 + oy - t * 6 * p.v, VH * 1.3) - VH * 0.15;
    g.globalAlpha = p.a;
    g.fillRect(x, y, p.s, p.s);
  }

  g.globalAlpha = 1;
  const S = tailleCase * ZOOM;
  for (const d of DRONES) {
    const x = modulo(d.ph * VW * 1.8 + t * VW * d.v + ox * 1.1, VW * 1.8) - VW * 0.4,
      y = d.y * VH + oy * 0.35 + (RM ? 0 : Math.sin(t * 2 + d.ph * 9) * 3);
    g.globalAlpha = 0.07;
    g.fillStyle = COULEURS_VILLE.window;
    g.beginPath();
    g.moveTo(x - S * 0.12, y);
    g.lineTo(x + S * 0.12, y);
    g.lineTo(x + S * 0.5, y + S * 1.4);
    g.lineTo(x - S * 0.5, y + S * 1.4);
    g.closePath();
    g.fill();
    g.globalAlpha = 0.9;
    g.fillStyle = COULEURS_VILLE.void;
    rectArrondi(g, x - S * 0.4, y - S * 0.08, S * 0.8, S * 0.16, S * 0.08);
    g.fill();
    g.strokeStyle = COULEURS_VILLE.edge;
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x - S * 0.55, y - S * 0.12);
    g.lineTo(x - S * 0.25, y - S * 0.12);
    g.moveTo(x + S * 0.25, y - S * 0.12);
    g.lineTo(x + S * 0.55, y - S * 0.12);
    g.stroke();
    if (RM || Math.floor(now / 400) % 2) {
      g.fillStyle = COULEURS_VILLE.red;
      lueur(g, COULEURS_VILLE.red, 6);
      g.fillRect(x - 1.5, y - 1.5, 3, 3);
      eteindre(g);
    }

    g.globalAlpha = 1;
  }

  const v = g.createRadialGradient(
    VW / 2,
    VH / 2,
    Math.min(VW, VH) * 0.35,
    VW / 2,
    VH / 2,
    Math.max(VW, VH) * 0.72
  );

  v.addColorStop(0, alpha(TOKENS.nuit.profonde, 0));
  v.addColorStop(1, alpha(TOKENS.nuit.profonde, 0.6));
  g.fillStyle = v;
  g.fillRect(0, 0, VW, VH);
}
