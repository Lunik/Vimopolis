/* Le clavier virtuel : les touches s’allument à mesure que Cursy les apprend. */

import { notifier } from './abonnement';
import { UI } from './interface';
import { envoyer } from './touches';
import { JEU } from '../../logique';

/* Les touches que Cursy connaît déjà, d’après ses routines et les combats gagnés. */
export function touchesApprises() {
  const s = new Set(['h', 'j', 'k', 'l', '<Maj>', '<CR>']),
    aj = (t: string) => [...t].forEach(k => s.add(k));
  if (JEU.chiffres) aj('123456789');
  const enCombat = (id: string) => JEU.combat && JEU.combat.id === id;
  if (JEU.cap.has('x')) aj('x');
  if (!JEU.vivants.c1 || enCombat('c1')) {
    aj('fxu:q!');
    s.add('<Esc>');
  }

  if (JEU.cap.has('w') || JEU.mode === 'enigme') aj('wb');
  if (JEU.mode === 'enigme' || JEU.etoiles) aj('e');
  if (!JEU.vivants.c2 || enCombat('c2')) aj('wdr');
  if (JEU.cap.has('ia') || enCombat('i1')) {
    aj('ia');
    s.add('<Esc>');
    s.add('<BS>');
  }

  if (JEU.cap.has('o') || enCombat('boucle')) aj('o');
  /* Le Marché des Opérateurs. */
  if (JEU.cap.has('d')) aj('d0$');
  if (JEU.cap.has('.')) aj('.');
  if (JEU.cap.has('y')) aj('yp');
  if (JEU.cap.has('c')) aj('c');
  /* Le Quartier Visuel. */
  if (JEU.cap.has('v')) aj('v~o');
  if (JEU.cap.has('V')) aj('V<>');
  if (JEU.cap.has('b')) {
    s.add('<Ctrl>');
    aj('v');
  }
  if (JEU.cap.has('bI')) aj('IA');
  if (enCombat('v1')) aj('vwg~$');
  if (enCombat('v2')) aj('Vj>');
  if (enCombat('v3') || enCombat('golem')) {
    s.add('<Ctrl>');
    aj('vjGdc~gV>');
  }
  /* Les Coffres des Registres. */
  if (JEU.cap.has('"')) aj('"');
  if (JEU.cap.has('"_')) aj('_');
  if (enCombat('r2')) aj('"0');
  if (enCombat('o1')) aj('fxp');
  if (enCombat('o2')) aj('wc');
  if (enCombat('o3')) aj('dwj.');
  if (enCombat('repetiteur')) aj('dci"jG.cw');
  return s;
}

/* Repère les touches tout juste apprises : elles pulsent, et l’en-tête du clavier les annonce. */
export function allumerTouchesApprises() {
  const c = UI.clavier;
  if (!c.ouvert) return;
  const s = touchesApprises(),
    neuves = c.connues ? [...s].filter(k => !c.connues!.has(k)) : [];
  c.connues = s;
  if (neuves.length) {
    c.neuves = neuves;
    c.neuf = Date.now();
    c.eclair++;
  }
}

export function ouvrirClavier(ouvert: boolean) {
  UI.clavier.ouvert = ouvert;
  allumerTouchesApprises();
  notifier();
}

/* ⇧ arme une majuscule pour la touche suivante. */
export function toucheVirtuelle(k: string) {
  const c = UI.clavier;
  if (k === '<Maj>') {
    c.majuscule = !c.majuscule;
    return notifier();
  }

  if (k === '<Ctrl>') {
    c.ctrl = !c.ctrl;
    return notifier();
  }

  /* Ctrl puis v : le Visuel bloc. Ctrl puis une autre touche ne fait rien de plus que la touche. */
  if (c.ctrl) {
    c.ctrl = false;
    if (k === 'v') return envoyer('<C-v>');
  }

  if (c.majuscule && /^[a-z]$/.test(k)) {
    k = k.toUpperCase();
    c.majuscule = false;
  }

  envoyer(k);
}
