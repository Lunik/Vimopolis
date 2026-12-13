/* Les glitchs du Marché des Opérateurs : le Swap (x, p), l’Usurpateur (c), le Botnet (.)
   et le Répétiteur (dd, ci", .). La zone n’est pas encore jouable : ses combats sont déjà écrits,
   et leurs objectifs prouvés par tests/combats-operateurs.test.ts. */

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

/* Les glitchs du marché ; zones/index.ts les ajoute à COMBATS. */
export const COMBATS_MARCHE_OPERATEURS: Record<string, DefCombat> = {
  o1: combat('o1', 4, 15),
  o2: combat('o2', 11, 15),
  o3: combat('o3', 8, 20),
  repetiteur: combat('repetiteur', 27, 30)
};
