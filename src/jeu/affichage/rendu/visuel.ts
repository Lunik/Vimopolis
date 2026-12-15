/* Le Quartier Visuel, par-dessus la ville : les cadres de la Famiglia (des fourmis magenta en pointillés,
   avec leurs poignées aux coins) et la sélection de Cursy (un aplat cyan, en inverse vidéo, et la tête
   de sélection qui clignote). */

import { RM } from '../../../commun/mouvement';
import { eteindre, lueur } from '../../assets/ville/outils';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import {
  JEU,
  cadreIntact,
  cadres,
  casesSelection,
  rangeeAlignee,
  zoneCourante
} from '../../logique';
import type { Position } from '../../logique';

/* Le contour d’un ensemble de cases, rentré de i pixels. */
function contour(g: CanvasRenderingContext2D, cases: Position[], T: number, i = 0) {
  const s = new Set(cases.map(([r, c]) => r + ',' + c));
  const a = (r: number, c: number) => s.has(r + ',' + c);
  g.beginPath();
  for (const [r, c] of cases) {
    const x = c * T,
      y = r * T;
    if (!a(r - 1, c)) {
      g.moveTo(x, y + i);
      g.lineTo(x + T, y + i);
    }
    if (!a(r + 1, c)) {
      g.moveTo(x, y + T - i);
      g.lineTo(x + T, y + T - i);
    }
    if (!a(r, c - 1)) {
      g.moveTo(x + i, y);
      g.lineTo(x + i, y + T);
    }
    if (!a(r, c + 1)) {
      g.moveTo(x + T - i, y);
      g.lineTo(x + T - i, y + T);
    }
  }
}

function remplir(g: CanvasRenderingContext2D, cases: Position[], T: number, couleur: string, a: number) {
  g.fillStyle = couleur;
  g.globalAlpha = a;
  for (const [r, c] of cases) g.fillRect(c * T, r * T, T, T);
  g.globalAlpha = 1;
}

export function dessinerVisuel(g: CanvasRenderingContext2D, T: number, now: number) {
  /* Les cadres intacts : les fourmis défilent, sauf si l’on réduit les animations. */
  for (const cd of cadres()) {
    if (!cadreIntact(cd.id)) continue;
    const cases: Position[] = [];
    for (let r = cd.r1; r <= cd.r2; r++) for (let c = cd.c1; c <= cd.c2; c++) cases.push([r, c]);
    remplir(g, cases, T, COULEURS_VILLE.magenta, 0.08);
    g.strokeStyle = COULEURS_VILLE.magenta;
    g.lineWidth = 2;
    g.setLineDash([T * 0.22, T * 0.18]);
    g.lineDashOffset = RM ? 0 : -(now / 60) % (T * 0.4);
    lueur(g, COULEURS_VILLE.magenta, 10);
    contour(g, cases, T, T * 0.1);
    g.stroke();
    g.setLineDash([]);
    g.lineDashOffset = 0;
    /* Les poignées, aux quatre coins. */
    g.fillStyle = COULEURS_VILLE.magenta;
    const p = T * 0.2,
      x0 = cd.c1 * T + T * 0.1,
      y0 = cd.r1 * T + T * 0.1,
      x1 = (cd.c2 + 1) * T - T * 0.1,
      y1 = (cd.r2 + 1) * T - T * 0.1;
    for (const [x, y] of [
      [x0, y0],
      [x1, y0],
      [x0, y1],
      [x1, y1]
    ])
      g.fillRect(x - p / 2, y - p / 2, p, p);
    eteindre(g);
  }

  /* La rangée décalée : un simple contour ambré en pointillés, sans dire dans quel sens la pousser.
     Seulement dans la zone qui en a une (le Quartier Visuel), pas dans toutes. */
  const rangees = zoneCourante().rangees || [];
  if (rangees.length && !rangeeAlignee())
    for (const { r, c1, c2 } of rangees) {
      const cases: Position[] = [];
      for (let c = c1; c <= c2; c++) cases.push([r, c]);
      g.strokeStyle = COULEURS_VILLE.amber;
      g.lineWidth = 2;
      g.setLineDash([T * 0.22, T * 0.18]);
      lueur(g, COULEURS_VILLE.amber, 8);
      contour(g, cases, T, T * 0.06);
      g.stroke();
      g.setLineDash([]);
      eteindre(g);
    }

  /* La sélection allumée, et sa tête. */
  const v = JEU.mode === 'monde' ? JEU.vis : null;
  if (!v) return;
  const cases = casesSelection(v);
  remplir(g, cases, T, COULEURS_VILLE.cyan, 0.3);
  g.strokeStyle = COULEURS_VILLE.cyan;
  g.lineWidth = 2;
  lueur(g, COULEURS_VILLE.cyan, 12);
  contour(g, cases, T, 1.5);
  g.stroke();
  /* La tête de sélection, c’est Néko-chan (dessinée avec les personnages) : ici, seulement la case qu’elle survole. */
  const allume = RM || Math.floor(now / 450) % 2 === 0;
  g.globalAlpha = allume ? 1 : 0.5;
  g.lineWidth = 2;
  g.strokeRect(v.c * T + T * 0.1, v.r * T + T * 0.1, T * 0.8, T * 0.8);
  g.globalAlpha = 1;
  eteindre(g);
}
