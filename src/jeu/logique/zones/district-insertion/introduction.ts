/* Remise à zéro du District Insertion, et son introduction. */

import { JEU, dire } from '../../etat';
import { CARTE_DISTRICT_INSERTION, DEPART_DISTRICT_INSERTION } from './carte';
import { lignes } from '../../i18n';

export function demarrerDistrictInsertion() {
  Object.assign(JEU, {
    zone: 'insertion',
    lettres: {},
    ins: null,
    op: null,
    reg: [],
    copie: null,
    dernier: null,
    saisie: [],
    M: CARTE_DISTRICT_INSERTION.map(l => [...l]),
    r: DEPART_DISTRICT_INSERTION.r,
    c: DEPART_DISTRICT_INSERTION.c,
    dir: [0, 1],
    mode: 'monde',
    pend: '',
    niv: 3,
    xp: 35,
    pvMax: 9,
    pv: 9,
    frappes: 0,
    defaites: 0,
    resultat: null,
    entree: null,
    chiffres: true,
    cap: new Set(['comptes', 'x', 'w', 'rel']),
    vivants: { i1: true, i2: true, boucle: true },
    vus: new Set(),
    bavard: {},
    dlg: null,
    combat: null,
    enig: null,
    fin: false,
    etoiles: 0,
    msg: '',
    ton: ''
  });

  dire('systeme', lignes('jeu.zones.districtInsertion.introduction.demarrerDistrictInsertion.1'), () =>
    dire(
      'puntatore-holo',
      lignes('jeu.zones.districtInsertion.introduction.demarrerDistrictInsertion.2'),
      () => dire('systeme', lignes('jeu.zones.districtInsertion.introduction.demarrerDistrictInsertion.3'))
    )
  );
}
