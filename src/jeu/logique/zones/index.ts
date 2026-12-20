/* Le registre des zones : chaque zone y inscrit ses règles et ses combats.
   Une nouvelle zone ajoute son dossier et une ligne ici. */

import { COMBATS, REGLES } from '../etat';
import { COMBATS_COFFRES_REGISTRES } from './coffres-registres/combats';
import { REGLES_COFFRES_REGISTRES } from './coffres-registres/regles';
import { COMBATS_DISTRICT_INSERTION } from './district-insertion/combats';
import { COMBATS_MARCHE_OPERATEURS } from './marche-operateurs/combats';
import { REGLES_MARCHE_OPERATEURS } from './marche-operateurs/regles';
import { REGLES_DISTRICT_INSERTION } from './district-insertion/regles';
import { COMBATS_PETIT_OCTET } from './petit-octet/combats';
import { REGLES_PETIT_OCTET } from './petit-octet/regles';
import { COMBATS_QUARTIER_VISUEL } from './quartier-visuel/combats';
import { REGLES_QUARTIER_VISUEL } from './quartier-visuel/regles';

Object.assign(REGLES, {
  'bas-tampon': REGLES_PETIT_OCTET,
  insertion: REGLES_DISTRICT_INSERTION,
  operateurs: REGLES_MARCHE_OPERATEURS,
  visuel: REGLES_QUARTIER_VISUEL,
  registres: REGLES_COFFRES_REGISTRES
});

Object.assign(
  COMBATS,
  COMBATS_PETIT_OCTET,
  COMBATS_DISTRICT_INSERTION,
  COMBATS_MARCHE_OPERATEURS,
  COMBATS_QUARTIER_VISUEL,
  COMBATS_COFFRES_REGISTRES
);
