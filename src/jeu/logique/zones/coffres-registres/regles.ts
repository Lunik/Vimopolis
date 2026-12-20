/* Les règles des Coffres des Registres, telles que le reste du moteur les consulte (voir RegleZone). */

import type { RegleZone } from '../../types';
import { JEU } from '../../etat';
import { ACCES_COFFRES_REGISTRES } from './acces';
import { parlerAPing } from './allies';
import { ALLIES_COFFRES_REGISTRES, DEPART_COFFRES_REGISTRES, GLITCHS_COFFRES_REGISTRES } from './carte';
import { demarrerCoffresRegistres } from './introduction';
import { indiceCoffresRegistres, lieuCoffresRegistres, queteCoffresRegistres } from './quete';
import { defaiteCoffresRegistres, rencontreCoffresRegistres, victoireCoffresRegistres } from './rencontres';
import { texte } from '../../i18n';

export const REGLES_COFFRES_REGISTRES: RegleZone = {
  reset: demarrerCoffresRegistres,
  pnj: ALLIES_COFFRES_REGISTRES,
  glitchs: GLITCHS_COFFRES_REGISTRES,
  depart: DEPART_COFFRES_REGISTRES,
  dirDepart: [0, 1],
  quete: queteCoffresRegistres,
  indice: indiceCoffresRegistres,
  insertion: true,
  operateurs: true,
  visuel: true,
  registres: true,
  acces: ACCES_COFFRES_REGISTRES,
  parler: (p, deja) => ({ ping5: parlerAPing })[p.id]?.(p, deja),
  rencontre: rencontreCoffresRegistres,
  victoire: victoireCoffresRegistres,
  defaite: defaiteCoffresRegistres,
  lieu: lieuCoffresRegistres,
  sasFerme: () => JEU.vivants.archiviste,
  /* L’enseigne de la Famiglia, sur le toit des Archives, au-dessus de leur sas. */
  logo: [23.2, 1.55],
  relais: null,
  get conseil() {
    return texte('jeu.zones.coffresRegistres.regles.conseil');
  },
  suite: ''
};
