/* Les voix sans visage (système, bornes, simulateur, butin, sas) : un moniteur sans pied,
   avec un signe à l’écran qui dit qui parle. */

import { RM } from '../../../commun/mouvement';
import type { Perso } from './types';
import { COULEURS } from './palette';
import {
  contour,
  ctx,
  ellipse,
  enDetail,
  lueur,
  opts,
  polygone,
  rectArrondi,
  remplir,
  sansLueur
} from './pinceau';
import { TOKENS, alpha } from '../../../design/tokens';

export const SYSTEME: Perso = {
  nom: 'Système',
  c: COULEURS.cyan,
  expr: 'neutre',
  dessin() {
    const glyphe = glypheDe(opts.nom || '');
    ctx.save();
    ctx.translate(0, 16); /* sans pied : l’écran flotte, centré */
    /* Écran : cadre, dalle, reflet, lignes de balayage, menton avec diode. */
    remplir(COULEURS.term);
    contour(COULEURS.cyan, 2.4);
    lueur(COULEURS.cyan, 10);
    rectArrondi(12, 12, 76, 50, 7);
    ctx.fill();
    ctx.stroke();
    sansLueur();
    const dalle = () => rectArrondi(17, 17, 66, 37, 3);
    remplir(TOKENS.perso.ecran);
    dalle();
    ctx.fill();
    ctx.save();
    dalle();
    ctx.clip();
    remplir(alpha(TOKENS.neon.cyan, 0.08));
    for (let y = 18; y < 54; y += 3) ctx.fillRect(17, y, 66, 1.2);
    if (enDetail()) {
      remplir(alpha(TOKENS.neon.glace, 0.06));
      polygone([
        [17, 17],
        [42, 17],
        [28, 54],
        [17, 54]
      ]);

      ctx.fill();
    }

    ctx.restore();
    const vis = RM || Math.floor(opts.t / 530) % 2 === 0,
      txt = glyphe.endsWith('_') && !vis ? glyphe.slice(0, -1) + ' ' : glyphe;
    ctx.font = `700 ${glyphe.length > 2 ? 14 : 18}px ${TOKENS.police.dessin}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    remplir(COULEURS.cyan);
    lueur(COULEURS.cyan, 6);
    ctx.fillText(txt, 50, 36);
    sansLueur();
    if (enDetail()) {
      remplir(alpha(TOKENS.neon.cyan, 0.35));
      rectArrondi(44, 56.8, 12, 2, 1);
      ctx.fill();
    }

    remplir(COULEURS.cyan);
    lueur(COULEURS.cyan, 4);
    ellipse(80, 58, 1.3, 1.3);
    ctx.fill();
    sansLueur();
    ctx.restore();
  }
};

/* Le signe affiché à l’écran, selon le nom de qui parle. */
export function glypheDe(nom) {
  if (/Borne/.test(nom)) return 'i';
  if (/Simulateur/.test(nom)) return '[w]';
  if (/Butin/.test(nom)) return '+1';
  if (/Sas/.test(nom)) return '#';
  return '>_';
}
