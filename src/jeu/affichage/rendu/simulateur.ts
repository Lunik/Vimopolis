/* Le simulateur : plateformes, clés et sortie sur le canvas ; Cursy, par-dessus, en SVG (dessinerCursyDuSimulateur). */
import { RM } from '../../../commun/mouvement';
import { positionAffichee } from './camera';
import { dessinerEffets } from './effets';
import { tailleCaseSimulateur } from './toiles';
import { dessinerCursy } from '../../assets/ville/cursy';
import { eteindre, lueur } from '../../assets/ville/outils';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import { JEU, SIMULATEUR_CLES, SIMULATEUR_PLATEFORMES, SIMULATEUR_SORTIE } from '../../logique';

export function dessinerSimulateur(g: CanvasRenderingContext2D, now: number) {
  const e = JEU.enig;
  if (!e) return;
  const S = tailleCaseSimulateur,
    W = 20 * S,
    H = 3 * S;
  g.fillStyle = COULEURS_VILLE.void;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = COULEURS_VILLE.grid;
  g.lineWidth = 1;
  g.globalAlpha = 0.6;
  for (let c = 0; c <= 20; c++) {
    g.beginPath();
    g.moveTo(c * S + 0.5, 0);
    g.lineTo(c * S + 0.5, H);
    g.stroke();
  }

  g.globalAlpha = 1;
  for (let r = 0; r < 3; r++) {
    const row = SIMULATEUR_PLATEFORMES[r];
    let s = 0;
    while (s < row.length) {
      if (row[s] === '~') {
        s++;
        continue;
      }

      let u = s;
      while (u < row.length && row[u] === row[s]) u++;
      const col = row[s] === 'g' ? COULEURS_VILLE.cyan : COULEURS_VILLE.violet;
      g.fillStyle = col;
      g.globalAlpha = 0.16;
      g.fillRect(s * S + 3, r * S + 5, (u - s) * S - 6, S - 10);
      g.globalAlpha = 1;
      g.strokeStyle = col;
      g.lineWidth = 1.5;
      lueur(g, col, 10);
      g.strokeRect(s * S + 3.5, r * S + 5.5, (u - s) * S - 7, S - 11);
      eteindre(g);
      g.fillStyle = col;
      g.fillRect(s * S + 3, r * S + S - 7, (u - s) * S - 6, 2);
      s = u;
    }
  }

  SIMULATEUR_CLES.forEach(([r, c], i) => {
    if (e.perles.has(i)) return;
    const x = (c + 0.5) * S,
      y = (r + 0.45) * S,
      k = S * 0.17,
      b = RM ? 0 : Math.sin(now / 300 + i) * 2;
    g.fillStyle = COULEURS_VILLE.amber;
    lueur(g, COULEURS_VILLE.amber, 12);
    g.beginPath();
    g.moveTo(x, y - k + b);
    g.lineTo(x + k, y + b);
    g.lineTo(x, y + k + b);
    g.lineTo(x - k, y + b);
    g.closePath();
    g.fill();
    eteindre(g);
  });

  const [fr, fc] = SIMULATEUR_SORTIE,
    p = RM ? 0.5 : (Math.sin(now / 400) + 1) / 2;
  g.strokeStyle = COULEURS_VILLE.lime;
  g.lineWidth = 2;
  lueur(g, COULEURS_VILLE.lime, 8 + p * 10);
  g.beginPath();
  g.ellipse((fc + 0.5) * S, (fr + 0.45) * S, S * 0.22, S * 0.32, 0, 0, 7);
  g.stroke();
  eteindre(g);
  g.fillStyle = COULEURS_VILLE.lime;
  g.globalAlpha = 0.15 + p * 0.2;
  g.fill();
  g.globalAlpha = 1;
  const tx = (e.c + 0.5) * S,
    ty = (e.r + 0.45) * S;
  if (!positionAffichee.ex) {
    positionAffichee.ex = tx;
    positionAffichee.ey = ty;
  }

  positionAffichee.ex += (tx - positionAffichee.ex) * (RM ? 1 : 0.3);
  positionAffichee.ey += (ty - positionAffichee.ey) * (RM ? 1 : 0.3);
  dessinerEffets(g, S, true, now);
}

export function dessinerCursyDuSimulateur(g: any, now: number) {
  if (JEU.enig) dessinerCursy(g, positionAffichee.ex, positionAffichee.ey, tailleCaseSimulateur, now, false);
}
