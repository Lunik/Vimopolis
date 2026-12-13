/* Les règles de District Insertion, telles que le reste du moteur les consulte (voir RegleZone). */

import type { RegleZone } from '../../types';
import { JEU } from '../../etat';
import { ACCES_DISTRICT_INSERTION } from './acces';
import { ALLIES_DISTRICT_INSERTION, DEPART_DISTRICT_INSERTION, GLITCHS_DISTRICT_INSERTION } from './carte';
import { demarrerDistrictInsertion } from './introduction';
import { parlerAKatia } from './katia';
import { parlerAPing } from './ping';
import { indiceDistrictInsertion, lieuDistrictInsertion, queteDistrictInsertion } from './quete';
import {
  defaiteDistrictInsertion,
  rencontreDistrictInsertion,
  victoireDistrictInsertion
} from './rencontres';
import { texte } from '../../i18n';

export const REGLES_DISTRICT_INSERTION: RegleZone = {
  reset: demarrerDistrictInsertion,
  pnj: ALLIES_DISTRICT_INSERTION,
  glitchs: GLITCHS_DISTRICT_INSERTION,
  depart: DEPART_DISTRICT_INSERTION,
  dirDepart: [0, 1],
  quete: queteDistrictInsertion,
  indice: indiceDistrictInsertion,
  insertion: true,
  acces: ACCES_DISTRICT_INSERTION,
  parler: (p, deja) => ({ katia2: parlerAKatia, ping2: parlerAPing })[p.id]?.(p, deja),
  rencontre: rencontreDistrictInsertion,
  victoire: victoireDistrictInsertion,
  defaite: defaiteDistrictInsertion,
  lieu: lieuDistrictInsertion,
  sasFerme: () => JEU.vivants.boucle,
  logo: [16.95, 5.1],
  relais: null,
  get conseil() {
    return texte('jeu.zones.districtInsertion.regles.conseil');
  },
  get suite() {
    return texte('jeu.zones.districtInsertion.regles.suite');
  }
};
