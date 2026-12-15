/* Le plein écran : la page ne garde que l’écran du jeu et, sur un écran tactile, le clavier virtuel,
   ajustés à la hauteur de la fenêtre (voir plein-ecran.css).
   Sur un écran tactile, on demande aussi au navigateur de masquer ses barres (API Fullscreen) quand il le permet ;
   pas avec une souris : Échap, si utile dans Vim, y ferait sortir du plein écran à chaque frappe. */

import { notifier } from './abonnement';
import { FOCUS, UI } from './interface';
import { ouvrirClavier } from './clavier-virtuel';

const tactile = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

export function basculerPleinEcran(actif = !UI.pleinEcran) {
  if (actif === UI.pleinEcran) return;
  UI.pleinEcran = actif;
  if (actif) {
    if (tactile()) {
      document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
      if (!UI.clavier.ouvert) ouvrirClavier(true);
    }
    FOCUS.ecran();
  } else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  notifier();
}

/* Le navigateur sort de son plein écran (geste retour, touche du système) : le jeu quitte le sien aussi.
   Renvoie de quoi se désabonner, et quitte le plein écran en quittant la page. */
export function suivrePleinEcran() {
  const surChangement = () => {
    if (!document.fullscreenElement) basculerPleinEcran(false);
  };
  document.addEventListener('fullscreenchange', surChangement);
  return () => {
    document.removeEventListener('fullscreenchange', surChangement);
    basculerPleinEcran(false);
  };
}
