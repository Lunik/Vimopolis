/* Les règles du Marché des Opérateurs, telles que le reste du moteur les consulte (voir RegleZone). */

import type { RegleZone } from '../../types';
import { JEU } from '../../etat';
import { ACCES_MARCHE_OPERATEURS } from './acces';
import { parlerAKatia, parlerAPing } from './allies';
import { ALLIES_MARCHE_OPERATEURS, DEPART_MARCHE_OPERATEURS, GLITCHS_MARCHE_OPERATEURS } from './carte';
import { demarrerMarcheOperateurs } from './introduction';
import { indiceMarcheOperateurs, lieuMarcheOperateurs, queteMarcheOperateurs } from './quete';
import { defaiteMarcheOperateurs, rencontreMarcheOperateurs, victoireMarcheOperateurs } from './rencontres';
import { texte } from '../../i18n';

export const REGLES_MARCHE_OPERATEURS: RegleZone = {
  reset: demarrerMarcheOperateurs,
  pnj: ALLIES_MARCHE_OPERATEURS,
  glitchs: GLITCHS_MARCHE_OPERATEURS,
  depart: DEPART_MARCHE_OPERATEURS,
  dirDepart: [0, 1],
  quete: queteMarcheOperateurs,
  indice: indiceMarcheOperateurs,
  insertion: true,
  operateurs: true,
  acces: ACCES_MARCHE_OPERATEURS,
  parler: (p, deja) => ({ katia3: parlerAKatia, ping3: parlerAPing })[p.id]?.(p, deja),
  rencontre: rencontreMarcheOperateurs,
  victoire: victoireMarcheOperateurs,
  defaite: defaiteMarcheOperateurs,
  lieu: lieuMarcheOperateurs,
  sasFerme: () => JEU.vivants.repetiteur,
  /* L’enseigne de la Famiglia, sur le toit de la Halle aux enchères, au-dessus de son sas. */
  logo: [23.2, 0.55],
  relais: null,
  get conseil() {
    return texte('jeu.zones.marcheOperateurs.regles.conseil');
  },
  suite: ''
};
