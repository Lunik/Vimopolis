/* Les glitchs des Coffres des Registres : le Doublon (deux lignes à échanger), le Fantôme (une ligne à garder en
   mémoire), l’Écrasé ({"}{0}) et l’Archiviste. Leurs objectifs sont le minimum de frappes, vérifié dans le petit Vim
   et par recherche exhaustive (tests/combats-registres.test.ts) ; les registres n’y raccourcissent jamais la route,
   ils la rendent plus sûre : l’objectif laisse deux frappes de patience. */

import type { DefCombat } from '../../types';
import { texte } from '../../i18n';

const combat = (id: string, par: number, xp: number): DefCombat => ({
  get nom() {
    return texte(`jeu.combats.${id}.nom`);
  },
  get src() {
    return texte(`jeu.combats.${id}.src`);
  },
  get tgt() {
    return texte(`jeu.combats.${id}.tgt`);
  },
  par,
  xp,
  get lecon() {
    return texte(`jeu.combats.${id}.lecon`);
  }
});

/* Zones/index.ts les ajoute à COMBATS. */
export const COMBATS_COFFRES_REGISTRES: Record<string, DefCombat> = {
  r3: combat('r3', 7, 20),
  r1: combat('r1', 7, 25),
  r2: combat('r2', 8, 25),
  archiviste: combat('archiviste', 9, 40)
};
