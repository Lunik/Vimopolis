/* Remise à zéro de Petit-Octet, et l’introduction : la ville, Don Puntatore, puis Root. */

import { JEU, dire } from '../../etat';
import { DEPART_PETIT_OCTET, carteDePetitOctet } from './carte';
import { lignes } from '../../i18n';

export function demarrerPetitOctet() {
  Object.assign(JEU, {
    zone: 'bas-tampon',
    lettres: {},
    ins: null,
    op: null,
    reg: [],
    copie: null,
    dernier: null,
    saisie: [],
    M: carteDePetitOctet(),
    r: DEPART_PETIT_OCTET.r,
    c: DEPART_PETIT_OCTET.c,
    dir: [-1, 0],
    mode: 'monde',
    pend: '',
    niv: 1,
    xp: 0,
    pvMax: 5,
    pv: 5,
    frappes: 0,
    defaites: 0,
    resultat: null,
    entree: null,
    chiffres: false,
    cap: new Set(),
    vivants: { c1: true, c2: true },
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

  dire('systeme', lignes('jeu.zones.petitOctet.introduction.demarrerPetitOctet.1'), () =>
    dire('puntatore-holo', lignes('jeu.zones.petitOctet.introduction.demarrerPetitOctet.2'), () =>
      dire('systeme', lignes('jeu.zones.petitOctet.introduction.demarrerPetitOctet.3'))
    )
  );
}
