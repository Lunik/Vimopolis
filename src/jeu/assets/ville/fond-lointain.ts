/* La ville d’en bas, aperçue à travers le flux : une tuile de 360 px qui se répète, peinte une fois. */

import { hash } from '../../../commun/hash';
import { TOKENS, alpha } from '../../../design/tokens';

export function peindreFondLointain() {
  const toile = document.createElement('canvas');
  toile.width = toile.height = 360;
  const g = toile.getContext('2d')!;
  g.fillStyle = TOKENS.ville.lointain.fond;
  g.fillRect(0, 0, 360, 360);
  g.fillStyle = TOKENS.ville.lointain.grille;
  for (let i = 0; i < 360; i += 45) {
    g.fillRect(i, 0, 3, 360);
    g.fillRect(0, i, 360, 3);
  }

  for (let i = 0; i < 64; i++) {
    const x = hash(i, 11) % 330,
      y = hash(i, 12) % 330,
      w = 8 + (hash(i, 13) % 22),
      h = 8 + (hash(i, 14) % 22);
    g.fillStyle = TOKENS.ville.lointain.immeuble;
    g.fillRect(x, y, w, h);
    g.fillStyle = TOKENS.ville.lointain.toit;
    g.fillRect(x, y, w, 2);
    for (let j = 0; j < 4; j++) {
      const k = hash(i, 20 + j);
      g.fillStyle =
        k % 7 === 0
          ? alpha(TOKENS.neon.magenta, 0.45)
          : k % 5 === 0
            ? alpha(TOKENS.neon.cyan, 0.4)
            : alpha(TOKENS.ville.fenetre, 0.35);
      g.fillRect(x + 2 + (k % Math.max(1, w - 4)), y + 4 + ((k >> 4) % Math.max(1, h - 6)), 1.5, 1.5);
    }
  }

  return toile;
}
