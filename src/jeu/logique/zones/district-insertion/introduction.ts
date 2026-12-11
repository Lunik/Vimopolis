/* Remise à zéro du District Insertion, et son introduction. */

import { JEU, dire } from '../../etat';
import { CARTE_DISTRICT_INSERTION, DEPART_DISTRICT_INSERTION } from './carte';

export function demarrerDistrictInsertion() {
  Object.assign(JEU, {
    zone: 'insertion',
    lettres: {},
    ins: null,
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

  dire(
    '// Système',
    [
      'District Insertion, 04 h 02. Ici, la Famiglia Puntatore a effacé la moitié des rues.',
      'Là où il n’y a plus rien, la ville affiche une ligne vide, marquée « ~ ». Comme dans Vim, après la fin du fichier.'
    ],
    () =>
      dire(
        'Don Puntatore · holo',
        [
          'Benvenuto au District Insertion, piccolo. Ici, on avance pas en marchant. On avance en écrivant.',
          'Et toi, tou sais même pas écrire. Mon associée, la Boucle infinie, t’attend au fond du quartier.',
          'Elle tourne depuis 1987. Elle a jamais su s’arrêter. Capisce ?'
        ],
        () =>
          dire('// Système', [
            'Vos routines de Petit-Octet sont toujours installées : {hjkl}, les comptes, {x}, {w} et {b}.',
            'La camarade Katia a monté un atelier mobile sur le quai, juste à côté. Placez-vous sur elle, puis {K}.'
          ])
      )
  );
}
