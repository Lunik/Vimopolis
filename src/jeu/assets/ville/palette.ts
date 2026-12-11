/* Les couleurs de la ville, tirées des jetons (design/tokens), et la police des touches et des étiquettes. */

import { TOKENS } from '../../../design/tokens';

export const COULEURS_VILLE: Record<string, string> = {
  void: TOKENS.nuit.profonde,
  floor: TOKENS.ville.sol,
  grid: TOKENS.ville.grille,
  street: TOKENS.ville.rue,
  bldg: TOKENS.ville.immeuble,
  bldg2: TOKENS.ville.immeubleClair,
  edge: TOKENS.ville.arete,
  cyan: TOKENS.neon.cyan,
  magenta: TOKENS.neon.magenta,
  violet: TOKENS.neon.violet,
  lime: TOKENS.neon.lime,
  amber: TOKENS.neon.ambre,
  red: TOKENS.neon.rouge,
  ice: TOKENS.neon.glace,
  flux: TOKENS.ville.flux,
  flux2: TOKENS.ville.fluxClair,
  roof: TOKENS.ville.toit,
  'roof-hl': TOKENS.ville.toitReflet,
  roof2: TOKENS.ville.toitSombre,
  facade: TOKENS.ville.facade,
  window: TOKENS.ville.fenetre
};

export const policeMono = (px: number) => `700 ${Math.round(px)}px ${TOKENS.police.dessin}`;
