/* Remise à zéro des Coffres des Registres, et son introduction. */

import { JEU, dire } from '../../etat';
import { CARTE_COFFRES_REGISTRES, DEPART_COFFRES_REGISTRES, lettresDesCoffres } from './carte';
import { lignes } from '../../i18n';

const INTRO = 'jeu.zones.coffresRegistres.introduction.';

export function demarrerCoffresRegistres() {
  Object.assign(JEU, {
    zone: 'registres',
    lettres: lettresDesCoffres(),
    ins: null,
    op: null,
    vis: null,
    reg: [],
    regs: {},
    nomReg: null,
    regBloc: null,
    copie: null,
    dernier: null,
    saisie: [],
    M: CARTE_COFFRES_REGISTRES.map(l => [...l]),
    r: DEPART_COFFRES_REGISTRES.r,
    c: DEPART_COFFRES_REGISTRES.c,
    dir: [0, 1],
    mode: 'monde',
    pend: '',
    niv: 5,
    xp: 260,
    pvMax: 13,
    pv: 13,
    frappes: 0,
    defaites: 0,
    resultat: null,
    entree: null,
    chiffres: true,
    cap: new Set([
      'comptes',
      'x',
      'w',
      'rel',
      'ia',
      'AI',
      'o',
      'd',
      '.',
      'y',
      'P',
      'c',
      'v',
      '~',
      'V',
      'b',
      'bI'
    ]),
    vivants: { r3: true, r1: true, r2: true, archiviste: true },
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
