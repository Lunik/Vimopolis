/* Remise à zéro du Quartier Visuel, et son introduction. */

import { JEU, dire } from '../../etat';
import { CARTE_QUARTIER_VISUEL, DEPART_QUARTIER_VISUEL, lettresDuQuartier } from './carte';
import { lignes } from '../../i18n';

const INTRO = 'jeu.zones.quartierVisuel.introduction.';

export function demarrerQuartierVisuel() {
  Object.assign(JEU, {
    zone: 'visuel',
    lettres: lettresDuQuartier(),
    ins: null,
    op: null,
    vis: null,
    reg: [],
    regBloc: null,
    copie: null,
    dernier: null,
    saisie: [],
    M: CARTE_QUARTIER_VISUEL.map(l => [...l]),
    r: DEPART_QUARTIER_VISUEL.r,
    c: DEPART_QUARTIER_VISUEL.c,
    dir: [0, 1],
    mode: 'monde',
    pend: '',
    niv: 5,
    xp: 170,
    pvMax: 13,
    pv: 13,
    frappes: 0,
    defaites: 0,
    resultat: null,
    entree: null,
    chiffres: true,
    cap: new Set(['comptes', 'x', 'w', 'rel', 'ia', 'AI', 'o', 'd', '.', 'y', 'P', 'c']),
    vivants: { v1: true, v2: true, v3: true, golem: true },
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

  dire('systeme', lignes(INTRO + '1'), () =>
    dire('puntatore-holo', lignes(INTRO + '2'), () => dire('systeme', lignes(INTRO + '3')))
  );
}
