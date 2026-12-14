/* Les glitchs du Quartier Visuel : l’Inverti (v, ~), le Décaleur (V, >), la Colonne (Ctrl-v)
   et le Golem, qui demande tout le Visuel. Leurs objectifs sont prouvés par tests/combats-visuel.test.ts. */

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

/* Les glitchs du quartier ; zones/index.ts les ajoute à COMBATS. */
export const COMBATS_QUARTIER_VISUEL: Record<string, DefCombat> = {
  v1: combat('v1', 4, 20),
  v2: combat('v2', 3, 20),
  v3: combat('v3', 3, 25),
  golem: combat('golem', 15, 35)
};
