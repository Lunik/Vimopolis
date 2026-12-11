/* Remise à zéro de Petit-Octet, et l’introduction : la ville, Don Puntatore, puis Root. */

import { JEU, dire } from '../../etat';
import { DEPART_PETIT_OCTET, carteDePetitOctet } from './carte';

export function demarrerPetitOctet() {
  Object.assign(JEU, {
    zone: 'bas-tampon',
    lettres: {},
    ins: null,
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

  dire(
    '// Système',
    [
      'Vimopolis, 03 h 14. La Famiglia Puntatore a mis la main sur le réseau. Depuis, des glitchs rongent les mots et coupent les rues.',
      'Message holo entrant…'
    ],
    () =>
      dire(
        'Don Puntatore · holo',
        [
          'Buonasera, Vimopolis. Ici, c’est Don Puntatore qui parle, capisce ?',
          'À partir d’aujourd’hui, les flèches du clavier, elles sont à moi. Vous voulez bouger ? Vous cliquez. Et vous payez la Famiglia.',
          'Et si quelqu’un tape encore au clavier… mes petits glitchs vont lui faire une offre qu’il peut pas refuser.'
        ],
        () =>
          dire('// Système', [
            'Quelque part dans Petit-Octet, un petit curseur clignote encore. Il s’appelle Cursy, et il n’a aucune intention de s’éteindre.',
            'Sans flèches, Cursy se déplace avec {h} ← {j} ↓ {k} ↑ {l} →.',
            'Root vous attend juste en bas à gauche. Placez-vous sur lui, puis tapez {K} pour ouvrir le canal.'
          ])
      )
  );
}
