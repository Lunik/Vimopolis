/* Le dialogue s’écrit en machine à écrire : un caractère toutes les 18 ms. */

import { RM } from '../../../commun/mouvement';
import { UI } from './interface';
import { longueurVisible } from '../texte-a-touches';
import { JEU } from '../../logique';

export const repliqueCourante = () => {
  const d = JEU.dlg;
  return d ? d.lignes[d.i] : '';
};

export function caracteresVisibles(now: number) {
  const n = longueurVisible(repliqueCourante());
  return RM ? n : Math.min(n, Math.floor((now - UI.dlg.t0) / 18));
}

/* Une nouvelle réplique repart de zéro. */
export function suivreDialogue() {
  if (JEU.mode !== 'dialogue' || !JEU.dlg) return;
  const cle = JEU.dlg.nom + '|' + JEU.dlg.i + '|' + repliqueCourante();
  if (cle !== UI.dlg.cle) {
    UI.dlg.cle = cle;
    UI.dlg.t0 = performance.now();
  }
}
