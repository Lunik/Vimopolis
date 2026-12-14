/* Traduit une touche du clavier physique dans la notation du moteur (<Esc>, <CR>, <BS>…), et l’aiguille :
   vers l’accueil, le menu des zones, l’accélération du dialogue, ou le moteur. */

import { mettreAJourAudio } from '../audio';
import { notifier } from './abonnement';
import { toucheAccueil } from './accueil';
import { allumerTouchesApprises } from './clavier-virtuel';
import { caracteresVisibles, repliqueCourante, suivreDialogue } from './dialogue';
import { UI } from './interface';
import { enregistrerResultat, toucheMenu } from './menu-zones';
import { longueurVisible } from '../texte-a-touches';
import { JEU, jouerTouche } from '../../logique';
import { positionAffichee } from '../rendu/camera';

/* Les symboles ASCII : ni lettre, ni chiffre, ni espace. */
const SYMBOLE_ASCII = /^[\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e]$/;

/* Une touche physique, dans la notation du moteur ; null si le jeu ne s’en sert pas.
   Les flèches sont « confisquées » : le moteur les refuse avec un message. Ctrl+[ et Ctrl+C valent Échap.
   Ctrl+V ouvre le Visuel bloc, comme dans Vim (le navigateur ne colle rien : l’écran retient la touche) ;
   Ctrl+Q fait de même, comme dans Vim sous Windows. */
export function toucheDuClavier(e: KeyboardEvent): string | null {
  if (e.metaKey) return null;
  if (e.key.startsWith('Arrow')) return '<Fleche>';
  /* Option (Mac) et AltGr (Windows, Linux) servent à taper des symboles : {~}, {[}, {|}… Sous macOS, Option+n est la
     touche morte du tilde : le navigateur envoie « Dead », qu’on lit comme {~} sans attendre la lettre suivante.
     Les autres combinaisons avec Alt restent au navigateur (menus, raccourcis). */
  if (e.altKey) {
    if (e.key === 'Dead') return e.code === 'KeyN' ? '~' : null;
    return SYMBOLE_ASCII.test(e.key) ? e.key : null;
  }
  if (e.ctrlKey) {
    const k = e.key.toLowerCase();
    return k === '[' || k === 'c' ? '<Esc>' : k === 'v' || k === 'q' ? '<C-v>' : null;
  }
  switch (e.key) {
    case 'Escape':
      return '<Esc>';
    case 'Backspace':
      return '<BS>';
    case 'Enter':
      return '<CR>';
    case 'Dead':
      return e.code === 'BracketLeft' ? '^' : null;
  }

  return e.key.length === 1 ? e.key : null;
}

/* Envoie une touche au bon destinataire, puis met l’interface à jour. */
export function envoyer(k: string) {
  const { accueil, menu } = UI;
  if (accueil.vue) {
    toucheAccueil(k);
    return rafraichir();
  }

  if (menu.ouvert) {
    toucheMenu(k);
    return rafraichir();
  }
  /* Pendant que la réplique s’écrit, une touche de défilement l’affiche d’un coup. */
  if (
    JEU.mode === 'dialogue' &&
    caracteresVisibles(performance.now()) < longueurVisible(repliqueCourante()) &&
    ['j', '<CR>', ' ', 'K'].includes(k)
  ) {
    UI.dlg.t0 = -1e9;
    return notifier();
  }
  /* Sinon, le moteur. Le Simulateur replace Cursy d’un coup ; une zone terminée est enregistrée. */
  const avant = JEU.mode;
  jouerTouche(k);
  if (avant !== 'enigme' && JEU.mode === 'enigme') positionAffichee.ex = 0;
  if (JEU.resultat && !JEU.resultat.enregistre && JEU.mode === 'monde') enregistrerResultat();
  rafraichir();
}

/* Après chaque changement : dialogue, touches apprises, puis les composants. */
export function rafraichir() {
  suivreDialogue();
  allumerTouchesApprises();
  notifier();
  mettreAJourAudio();
}
