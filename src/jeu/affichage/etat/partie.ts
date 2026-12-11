/* Lancer ou relancer une zone, et le sous-menu Sauvegarde du menu des zones. */

import { notifier } from './abonnement';
import { suivreDialogue } from './dialogue';
import { FOCUS, UI } from './interface';
import { restaurerCode } from './sauvegarde';
import { rafraichir } from './touches';
import { JEU, lancerZone } from '../../logique';
import { oublierAffichage } from '../rendu/toiles';

/* Lance une zone (la zone en cours par défaut) et efface ce qui restait affiché de la précédente. */
export function rejouer(zone?: string) {
  lancerZone(zone || JEU.zone);
  UI.clavier.connues = null;
  oublierAffichage();
  rafraichir();
  FOCUS.ecran();
}

/* Au chargement de la page : Petit-Octet, en décor derrière l’accueil. */
export function demarrer() {
  lancerZone();
  suivreDialogue();
}

export function messageSauvegarde(msg: string, ton = '') {
  UI.sauve.msg = msg;
  UI.sauve.ton = ton;
  notifier();
}

export function restaurerDepuisMenu(texte: string) {
  const r = restaurerCode(texte);
  messageSauvegarde(r.message, r.ok ? 'ok' : 'ko');
  return r.ok;
}
