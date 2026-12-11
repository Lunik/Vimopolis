/* Où va chaque touche : au dialogue, au combat, au simulateur, au mode Insertion ou à la ville. */

import { toucheCombat } from '../combat/combat';
import { FX, JEU, annoncer, enTouches, frappeCompte, zoneCourante } from '../etat';
import { toucheSimulateur } from '../simulateur/simulateur';
import { bondir, marcher } from './deplacement';
import { entrerEnInsertion, toucheInsertion } from './insertion';
import { interagir } from './interactions';

/* L’entrée du moteur : une touche tapée par le joueur, comme « j », « K », « <Esc> » ou « <CR> ». */
export function jouerTouche(k: string) {
  if (frappeCompte()) JEU.frappes++;
  /* Les comptes sont une routine que Root installe : avant lui, un chiffre ne fait rien. */
  if (/^[1-9]$/.test(k) && !JEU.chiffres && JEU.mode !== 'dialogue') {
    const t = `${enTouches(k)} : routine de comptes non installée. Root, à la planque, vous l’apprendra.`;
    if (JEU.mode === 'combat') {
      JEU.combat.msg = t;
      JEU.combat.ton = 'ko';
    } else if (JEU.mode === 'enigme') {
      JEU.enig.msg = t;
      JEU.enig.ton = 'ko';
    } else annoncer(t, 'ko');
    return;
  }

  /* Chaque mode a son propre clavier. */
  switch (JEU.mode) {
    case 'dialogue':
      return toucheDialogue(k);
    case 'combat':
      return toucheCombat(k);
    case 'enigme':
      return toucheSimulateur(k);
    case 'monde':
      return JEU.ins ? toucheInsertion(k) : toucheVille(k);
  }
}

/* Dans un dialogue, {j}, {Entrée}, {Espace}, {K} ou {Échap} passent à la réplique suivante. */
export function toucheDialogue(k: string) {
  if (!['j', '<CR>', ' ', 'K', '<Esc>'].includes(k)) return;
  const d = JEU.dlg;
  d.i++;
  if (d.i >= d.lignes.length) {
    JEU.dlg = null;
    JEU.mode = 'monde';
    if (d.ensuite) d.ensuite();
  }
}

export function toucheVille(k: string) {
  if (k === '<Fleche>')
    return annoncer('Flèches confisquées par la Famiglia Puntatore. Utilisez {h} ← {j} ↓ {k} ↑ {l} →.', 'ko');
  if (k === '<Esc>') {
    JEU.pend = '';
    return;
  }

  if (k === '<CR>') return interagir();
  if (k.length !== 1) return;
  /* Un compte se tape avant la commande : « 6 » puis « l ». Un 0 seul n’est pas un compte. */
  if (/[0-9]/.test(k) && !(k === '0' && JEU.pend === '')) {
    JEU.pend += k;
    return;
  }

  const n = JEU.pend ? +JEU.pend : 1,
    txt = JEU.pend + k;
  JEU.pend = '';
  const DIRS = { h: [0, -1], j: [1, 0], k: [-1, 0], l: [0, 1] };
  if (DIRS[k]) return marcher(DIRS[k], n, txt);
  if (k === 'K') return interagir();
  if (k === 'x') {
    if (!JEU.cap.has('x')) return annoncer('Aucun module de désintégration installé.', 'ko');
    if (JEU.M[JEU.r][JEU.c] === 'o') {
      JEU.M[JEU.r][JEU.c] = ',';
      JEU.entree = null;
      FX.eclat(JEU.r, JEU.c);
      FX.label('x', JEU.r, JEU.c);
      return annoncer('{x} : le bloc corrompu se désintègre sous vous.', 'ok');
    }

    return annoncer('{x} désintègre ce qui est sous le curseur : placez-vous sur un bloc corrompu.', 'ko');
  }

  if (k === 'w' || k === 'b') {
    if (!JEU.cap.has('w'))
      return annoncer(`${enTouches(k)} : routine de bond non installée. Le Simulateur l’enseigne.`, 'ko');
    return bondir(k === 'w' ? 1 : -1, n, txt);
  }

  if ('iaAIoO'.includes(k) && zoneCourante().insertion) return entrerEnInsertion(k, txt);
  if (k === ':')
    return annoncer(
      'La ligne de commande s’ouvrira dans la Spire. Ici, {:q!} sert à vous déconnecter d’un combat.'
    );
  return annoncer(`${enTouches(txt)} ne fait rien ici.`, 'ko');
}
