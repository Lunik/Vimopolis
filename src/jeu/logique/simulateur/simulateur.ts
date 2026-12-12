/* L’épreuve du Simulateur de bond : ramasser les deux clés puis atteindre la sortie,
   avec {w} {b} {e} et les déplacements. Trois chutes, et la simulation redémarre. */

import { FX, JEU, annoncer, dire, enTouches } from '../etat';
import { mouvementDansGrille } from './grille';
import {
  SIMULATEUR_CLES,
  SIMULATEUR_GRILLE,
  SIMULATEUR_OBJECTIF,
  SIMULATEUR_SORTIE,
  estDansLeVide
} from './plateformes';
import { texte, lignes } from '../i18n';

export function ouvrirSimulateur() {
  JEU.mode = 'enigme';
  JEU.enig = {
    r: 0,
    c: 0,
    want: 0,
    pend: '',
    coups: 0,
    plongeons: 0,
    perles: new Set(),
    fini: false,
    cmd: null,
    msg: texte('jeu.simulateur.simulateur.ouvrirSimulateur.1'),
    ton: ''
  };
}

export function toucheSimulateur(k: string) {
  const e = JEU.enig;

  /* Épreuve finie : une touche pour sortir. */
  if (e.fini) {
    if (['<CR>', ' ', 'j', 'K'].includes(k)) quitterSimulateur();
    return;
  }

  /* La ligne de commande : {:q} quitte le simulateur. */
  if (e.cmd !== null) {
    if (k === '<CR>') {
      const c = e.cmd;
      e.cmd = null;
      if (c === 'q' || c === 'q!') {
        JEU.enig = null;
        JEU.mode = 'monde';
        annoncer(texte('jeu.simulateur.simulateur.toucheSimulateur.1'));
      } else {
        e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.2', { enTouches: enTouches(':' + c) });
        e.ton = 'ko';
      }

      return;
    }

    if (k === '<Esc>') {
      e.cmd = null;
      return;
    }

    if (k === '<BS>') {
      e.cmd = e.cmd.slice(0, -1);
      return;
    }

    if (k.length === 1) e.cmd += k;
    return;
  }

  if (k === ':' && e.pend === '') {
    e.cmd = '';
    return;
  }

  if (k === '<Esc>') {
    e.pend = '';
    return;
  }

  if (k.length !== 1) return;
  if (/[0-9]/.test(k) && !(k === '0' && e.pend === '')) {
    e.pend += k;
    return;
  }

  const n = e.pend ? +e.pend : 1,
    txt = e.pend + k;
  e.pend = '';
  if (!'hjklwbe'.includes(k)) {
    e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.3', { enTouches: enTouches(txt) });
    e.ton = 'ko';
    return;
  }

  /* Le bond, puis ce qu’il y a à l’arrivée : le vide, une clé ou la sortie. */
  const t = mouvementDansGrille(SIMULATEUR_GRILLE, e.r, e.c, e.want, k, n);
  if (!t) {
    e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.4', { enTouches: enTouches(txt) });
    e.ton = 'ko';
    return;
  }

  e.coups++;
  FX.label(txt, e.r, e.c, true);
  if (estDansLeVide(t.r, t.c)) {
    e.plongeons++;
    FX.plouf(t.r, t.c, true);
    if (e.plongeons >= 3) {
      Object.assign(e, { r: 0, c: 0, want: 0, coups: 0, plongeons: 0, perles: new Set() });
      e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.5');
    } else
      e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.6', {
        enTouches: enTouches(txt),
        plongeons: e.plongeons
      });
    e.ton = 'ko';
    return;
  }

  e.r = t.r;
  e.c = t.c;
  e.want = t.want;
  e.msg = enTouches(txt);
  e.ton = '';
  /* Une clé ? */
  const i = SIMULATEUR_CLES.findIndex(([a, b]) => a === e.r && b === e.c);
  if (i >= 0 && !e.perles.has(i)) {
    e.perles.add(i);
    e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.7', {
      size: e.perles.size,
      length: SIMULATEUR_CLES.length
    });
    e.ton = 'ok';
  }

  /* La sortie : trois étoiles à l’objectif, deux avec deux bonds de plus, une sinon. */
  if (e.r === SIMULATEUR_SORTIE[0] && e.c === SIMULATEUR_SORTIE[1]) {
    if (e.perles.size < SIMULATEUR_CLES.length) {
      e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.8');
      e.ton = 'ko';
      return;
    }

    const et = e.coups <= SIMULATEUR_OBJECTIF ? 3 : e.coups <= SIMULATEUR_OBJECTIF + 2 ? 2 : 1;
    JEU.etoiles = Math.max(JEU.etoiles, et);
    e.fini = true;
    e.msg = texte('jeu.simulateur.simulateur.toucheSimulateur.9', {
      coups: e.coups,
      objectif: SIMULATEUR_OBJECTIF,
      etoiles: '★'.repeat(et) + '☆'.repeat(3 - et)
    });
    e.ton = 'ok';
  }
}

export function quitterSimulateur() {
  JEU.enig = null;
  JEU.mode = 'monde';
  if (!JEU.cap.has('w')) {
    JEU.cap.add('w');
    dire('simulateur', lignes('jeu.simulateur.simulateur.quitterSimulateur.1'));
  } else annoncer(texte('jeu.simulateur.simulateur.quitterSimulateur.2'));
}
