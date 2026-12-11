/* Les couleurs de la troupe. Le contour dit le rôle : cyan pour Cursy, violet pour les alliés,
   rouge pour la Famiglia, magenta pour les glitchs. */

import { TOKENS } from '../../../design/tokens';

export const COULEURS = {
  nuit: TOKENS.nuit.profonde,
  term: TOKENS.nuit.terminal,
  corps: TOKENS.perso.corps,
  corpsHl: TOKENS.perso.corpsClair,
  fourrure: TOKENS.perso.fourrure,
  cyan: TOKENS.neon.cyan,
  magenta: TOKENS.neon.magenta,
  violet: TOKENS.neon.violet,
  lime: TOKENS.neon.lime,
  ambre: TOKENS.neon.ambre,
  rouge: TOKENS.neon.rouge,
  glace: TOKENS.neon.glace,
  costume: TOKENS.perso.costume,
  cigare: TOKENS.perso.cigare
};

/* Les ombres des méchants : le rouge de la Famiglia et le magenta des glitchs, assombris. */
export const ROUGE_SOMBRE = TOKENS.perso.rougeSombre;
export const MAGENTA_SOMBRE = TOKENS.perso.magentaSombre;
