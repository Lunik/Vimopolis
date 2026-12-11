/* Les combats : réparer le texte corrompu d’un glitch avec les commandes de Vim.
   Au-delà de l’objectif de frappes, le glitch ronge l’intégrité de Cursy. */

import type { Combat } from '../types';
import { COMBATS, FX, JEU, annoncer, enTouches, zoneCourante } from '../etat';
import { Vim } from '../vim/Vim';
import { distanceEdition } from '../vim/distance';

/* L’XP qu’il faut pour atteindre chaque niveau. */
export const PALIERS_XP = [0, 10, 25, 45, 70];

export function lancerCombat(id: string) {
  const def = COMBATS[id];
  JEU.mode = 'combat';
  JEU.combat = {
    id,
    def,
    vim: new Vim(def.src.split('\n')),
    frappes: 0,
    cmd: null,
    fini: null,
    msg: 'Connexion établie. Chaque frappe compte.',
    ton: '',
    fautes0: distanceEdition(def.src, def.tgt)
  };
}

/* Le glitch laisse deux frappes de marge au-delà de l’objectif, puis il mord. */
export const patience = (cb: Combat) => cb.def.par + 2;

export const texteCombat = (cb: Combat) => cb.vim.L.join('\n');

export function toucheCombat(k: string) {
  const cb = JEU.combat;

  /* Combat fini : une touche pour continuer. */
  if (cb.fini) {
    if (['<CR>', ' ', 'j', 'K'].includes(k)) terminerCombat();
    return;
  }

  /* La ligne de commande, ouverte par « : » : seul {:q!} y fait quelque chose. */
  if (cb.cmd !== null) {
    if (k === '<CR>') {
      const c = cb.cmd;
      cb.cmd = null;
      if (c === 'q!' || c === 'q') {
        cb.fini = 'fuite';
        cb.msg = 'Déconnexion d’urgence. {Entrée} pour continuer.';
      } else {
        cb.msg = `${enTouches(':' + c)} ne fait rien en combat. {:q!} pour vous déconnecter.`;
        cb.ton = 'ko';
      }

      return;
    }

    if (k === '<Esc>') {
      cb.cmd = null;
      return;
    }

    if (k === '<BS>') {
      cb.cmd = cb.cmd.slice(0, -1);
      return;
    }

    if (k.length === 1) cb.cmd += k;
    return;
  }

  if (k === '<Fleche>') {
    cb.msg = 'Pas de flèches ici non plus : {h} et {l} déplacent le curseur.';
    cb.ton = 'ko';
    return;
  }

  if (k === ':' && cb.vim.mode === 'normal' && cb.vim.t.length === 0) {
    cb.cmd = '';
    return;
  }

  if (k === '<CR>') return;

  /* Une frappe dans l’éditeur : on mesure la corruption avant et après. */
  const avant = distanceEdition(texteCombat(cb), cb.def.tgt);
  cb.frappes++;
  cb.vim.key(k);
  const apres = distanceEdition(texteCombat(cb), cb.def.tgt);
  if (apres < avant) {
    FX.coup();
    cb.msg = `Patch appliqué ! −${avant - apres} corruption.`;
    cb.ton = 'ok';
  } else if (cb.frappes <= patience(cb)) {
    cb.msg = '';
    cb.ton = '';
  }

  /* Victoire : le texte est sain, et Cursy est revenu en mode Normal. */
  if (cb.vim.mode === 'normal' && texteCombat(cb) === cb.def.tgt) {
    const parfait = cb.frappes <= cb.def.par,
      gain = cb.def.xp + (parfait ? 5 : 0);
    cb.fini = 'victoire';
    JEU.xp += gain;
    const avantNiv = JEU.niv;
    while (JEU.niv < PALIERS_XP.length && JEU.xp >= PALIERS_XP[JEU.niv]) JEU.niv++;
    let t = `${parfait ? 'Débogage parfait ! ' : ''}Le glitch se désagrège en pixels. ${cb.frappes} frappes sur ${cb.def.par}, +${gain} XP.`;
    if (JEU.niv > avantNiv) {
      JEU.pvMax = 3 + 2 * JEU.niv;
      JEU.pv = JEU.pvMax;
      t += ` Niveau ${JEU.niv} ! Intégrité max : ${JEU.pvMax}.`;
    }

    cb.msg = t + ' {Entrée} pour continuer.';
    cb.ton = 'ok';
    return;
  }

  /* Hors délai, le glitch mord une frappe sur deux. */
  const exces = cb.frappes - patience(cb);
  if (exces > 0 && exces % 2 === 0) {
    JEU.pv--;
    FX.morsure();
    cb.msg = 'Délai dépassé : le glitch ronge votre intégrité ! −1';
    cb.ton = 'ko';
    if (JEU.pv <= 0) {
      cb.fini = 'defaite';
      cb.msg = 'Crash système… {Entrée} pour rebooter.';
    }
  }
}

export function terminerCombat() {
  const cb = JEU.combat;
  JEU.combat = null;
  JEU.mode = 'monde';
  if (cb.fini === 'victoire') {
    JEU.vivants[cb.id] = false;
    return zoneCourante().victoire(cb.id);
  }

  if (cb.fini === 'defaite') {
    JEU.defaites++;
    const z = zoneCourante();
    JEU.pv = JEU.pvMax;
    JEU.r = z.depart.r;
    JEU.c = z.depart.c;
    JEU.dir = [...z.dirDepart];
    return z.defaite();
  }

  /* Fuite : Cursy recule d’une case, le glitch reste là. */

  JEU.r -= JEU.dir[0];
  JEU.c -= JEU.dir[1];
  annoncer('Déconnecté. Le glitch vous attend toujours.');
}
