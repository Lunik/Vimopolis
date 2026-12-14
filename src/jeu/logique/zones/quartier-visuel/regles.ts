/* Les règles du Quartier Visuel, telles que le reste du moteur les consulte (voir RegleZone). */

import type { RegleZone } from '../../types';
import { JEU } from '../../etat';
import { ACCES_QUARTIER_VISUEL } from './acces';
import { parlerAKatia, parlerAPing } from './allies';
import {
  ALLIES_QUARTIER_VISUEL,
  CADRES_QUARTIER_VISUEL,
  DEPART_QUARTIER_VISUEL,
  GLITCHS_QUARTIER_VISUEL,
  RANGEES_QUARTIER_VISUEL
} from './carte';
import { demarrerQuartierVisuel } from './introduction';
import { indiceQuartierVisuel, lieuQuartierVisuel, queteQuartierVisuel } from './quete';
import { defaiteQuartierVisuel, rencontreQuartierVisuel, victoireQuartierVisuel } from './rencontres';
import { texte } from '../../i18n';

export const REGLES_QUARTIER_VISUEL: RegleZone = {
  reset: demarrerQuartierVisuel,
  pnj: ALLIES_QUARTIER_VISUEL,
  glitchs: GLITCHS_QUARTIER_VISUEL,
  depart: DEPART_QUARTIER_VISUEL,
  dirDepart: [0, 1],
  quete: queteQuartierVisuel,
  indice: indiceQuartierVisuel,
  insertion: true,
  operateurs: true,
  visuel: true,
  cadres: CADRES_QUARTIER_VISUEL,
  rangees: RANGEES_QUARTIER_VISUEL,
  /* Colonne tient le pan d’immeuble : tant qu’il est en vie, le pan ne se découpe pas. */
  panRetenu: () => (JEU.vivants.v3 ? texte('jeu.zones.quartierVisuel.regles.panRetenu') : null),
  acces: ACCES_QUARTIER_VISUEL,
  parler: (p, deja) => ({ katia4: parlerAKatia, ping4: parlerAPing })[p.id]?.(p, deja),
  rencontre: rencontreQuartierVisuel,
  victoire: victoireQuartierVisuel,
  defaite: defaiteQuartierVisuel,
  lieu: lieuQuartierVisuel,
  sasFerme: () => JEU.vivants.golem,
  /* L’enseigne de la Famiglia, au-dessus du Grand Écran. */
  logo: [22.5, 10.55],
  relais: null,
  get conseil() {
    return texte('jeu.zones.quartierVisuel.regles.conseil');
  },
  suite: ''
};
