/* Remise à zéro du Marché des Opérateurs, et son introduction. */

import { JEU, dire } from '../../etat';
import { CARTE_MARCHE_OPERATEURS, DEPART_MARCHE_OPERATEURS, lettresDuMarche } from './carte';
import { lignes } from '../../i18n';

const INTRO = 'jeu.zones.marcheOperateurs.introduction.demarrerMarcheOperateurs.';

export function demarrerMarcheOperateurs() {
  Object.assign(JEU, {
    zone: 'operateurs',
    lettres: lettresDuMarche(),
    ins: null,
    op: null,
    reg: [],
    copie: null,
    dernier: null,
    saisie: [],
    M: CARTE_MARCHE_OPERATEURS.map(l => [...l]),
    r: DEPART_MARCHE_OPERATEURS.r,
    c: DEPART_MARCHE_OPERATEURS.c,
    dir: [0, 1],
    mode: 'monde',
    pend: '',
    niv: 5,
    xp: 90,
    pvMax: 13,
    pv: 13,
    frappes: 0,
    defaites: 0,
    resultat: null,
    entree: null,
    chiffres: true,
    cap: new Set(['comptes', 'x', 'w', 'rel', 'ia', 'AI', 'o']),
    vivants: { o1: true, o2: true, o3: true, repetiteur: true },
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
