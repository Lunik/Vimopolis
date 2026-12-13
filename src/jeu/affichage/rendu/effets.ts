/* Les effets visuels que le moteur déclenche (FX) : étiquette de la commande tapée, éclats d’un bloc
   désintégré, ondes d’un bond, secousse d’un coup réussi, éclair rouge d’une morsure. */

import { eteindre, lueur } from '../../assets/ville/outils';
import { COULEURS_VILLE, policeMono } from '../../assets/ville/palette';
import { FX } from '../../logique';
import { sonsMoteur } from '../audio';

/* Les effets en cours ; chacun s’efface en 900 ms. enig : effet du Simulateur plutôt que de la ville. */
/* ---- Effets ---- */
export const effetsEnCours: Effet[] = [];

/* Instants du dernier coup et de la dernière morsure, pour la secousse et l’éclair. */
export const choc = { secousse: 0, eclair: 0 };

interface Effet {
  k: 'label' | 'eclat' | 'plouf';
  txt?: string;
  r: number;
  c: number;
  enig?: boolean;
  t0: number;
}

/* Le moteur appelle ces crochets ; ils ne font qu’enregistrer l’effet, dessiné à l’image suivante. */
FX.label = (txt, r, c, enig) => {
  effetsEnCours.push({ k: 'label', txt, r, c, enig: !!enig, t0: performance.now() });
  sonsMoteur.label();
};

FX.eclat = (r, c) => {
  effetsEnCours.push({ k: 'eclat', r, c, t0: performance.now() });
  sonsMoteur.eclat();
};

FX.plouf = (r, c, enig) => {
  effetsEnCours.push({ k: 'plouf', r, c, enig: !!enig, t0: performance.now() + 120 });
  sonsMoteur.plouf();
};

FX.coup = () => {
  choc.secousse = performance.now();
  sonsMoteur.coup();
};

FX.morsure = () => {
  choc.eclair = performance.now();
  sonsMoteur.morsure();
};

/* S : le côté d’une case ; enig : on dessine les effets du Simulateur, ou ceux de la ville. */
export function dessinerEffets(g: CanvasRenderingContext2D, S: number, enig: boolean, now: number) {
  for (let i = effetsEnCours.length - 1; i >= 0; i--) {
    const f = effetsEnCours[i];
    const p = (now - f.t0) / 900;
    if (p > 1) {
      effetsEnCours.splice(i, 1);
      continue;
    }

    if (p < 0 || f.enig !== enig) continue;
    const x = (f.c + 0.5) * S,
      y = (f.r + 0.5) * S;
    g.globalAlpha = 1 - p;
    if (f.k === 'label') {
      g.font = policeMono(Math.max(12, S * 0.55));
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const ly = Math.max(10, y - S * 0.75 - p * S * 0.6);
      g.strokeStyle = COULEURS_VILLE.void;
      g.lineWidth = 4;
      g.strokeText(f.txt!, x, ly);
      g.fillStyle = COULEURS_VILLE.cyan;
      lueur(g, COULEURS_VILLE.cyan, 10);
      g.fillText(f.txt!, x, ly);
      eteindre(g);
    } else if (f.k === 'plouf') {
      g.strokeStyle = COULEURS_VILLE.cyan;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.cyan, 8);
      for (let j = 0; j < 2; j++) {
        const s = S * (0.2 + p * 0.7 + j * 0.2);
        g.strokeRect(x - s, y - s, s * 2, s * 2);
      }

      eteindre(g);
    } else if (f.k === 'eclat') {
      g.fillStyle = COULEURS_VILLE.magenta;
      lueur(g, COULEURS_VILLE.magenta, 8);
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5 + 0.3,
          d = S * (0.2 + p * 1.1) * (j % 2 ? 1 : 0.7);
        g.fillRect(x + Math.cos(a) * d - 2, y + Math.sin(a) * d - 2, 4, 4);
      }

      eteindre(g);
    }

    g.globalAlpha = 1;
  }
}
