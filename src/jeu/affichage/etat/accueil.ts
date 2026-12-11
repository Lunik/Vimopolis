/* L’accueil : le splash, puis « Nouvelle partie » ou « Continuer » (avec un code de progression). */

import { notifier } from './abonnement';
import { FOCUS, UI } from './interface';
import { ouvrirMenu } from './menu-zones';
import { messageSauvegarde, rejouer } from './partie';
import { PROFIL_SAUVE, ecrireProfil, partieExiste, restaurerCode } from './sauvegarde';
import { rafraichir } from './touches';

/* Après le splash : la sélection des zones s’il existe une partie, sinon les deux choix. */
export function quitterSplash() {
  if (partieExiste()) ouvrirMenu(true, { depart: true });
  else {
    UI.accueil.vue = 'menu';
    UI.accueil.i = 0;
    rafraichir();
  }
}

/* « Nouvelle partie » lance Petit-Octet (et retient qu’une partie existe) ; « Continuer » demande le code. */
export function choisirAccueil(choix: 'nouvelle' | 'continuer') {
  if (choix === 'nouvelle') {
    PROFIL_SAUVE.commencee = true;
    ecrireProfil();
    UI.accueil.vue = null;
    rejouer('bas-tampon');
  } else {
    UI.accueil.vue = 'code';
    UI.accueil.msg = '';
    UI.accueil.ton = '';
    rafraichir();
    FOCUS.saisieAccueil();
  }
}

export function retourAccueil() {
  UI.accueil.vue = 'menu';
  rafraichir();
  FOCUS.ecran();
}

export function pointerChoixAccueil(i: number) {
  UI.accueil.i = i;
  notifier();
}

/* Les touches de l’accueil : n’importe laquelle quitte le splash, {j} {k} et Entrée choisissent. */
export function toucheAccueil(k: string) {
  const a = UI.accueil;
  if (a.vue === 'splash') return quitterSplash();
  if (a.vue === 'menu') {
    if (k === 'j' || k === 'k') a.i = 1 - a.i;
    else if (k === '<CR>' || k === 'l' || k === ' ') choisirAccueil(a.i ? 'continuer' : 'nouvelle');
    return;
  }

  if (a.vue === 'code') {
    if (k === '<Esc>') retourAccueil();
    else FOCUS.saisieAccueil();
  }
}

/* Un code valide restaure la progression et ouvre la sélection ; sinon, le message d’erreur reste affiché. */
export function validerCodeAccueil(texte: string) {
  const r = restaurerCode(texte);
  if (!r.ok) {
    UI.accueil.msg = r.message;
    UI.accueil.ton = 'ko';
    notifier();
    return false;
  }

  ouvrirMenu(true, { depart: true });
  messageSauvegarde(r.message, 'ok');
  return true;
}
