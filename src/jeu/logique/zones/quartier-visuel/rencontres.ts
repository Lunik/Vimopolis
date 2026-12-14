/* Les rencontres avec les glitchs du Quartier Visuel, et ce qui suit une victoire ou une défaite. */

import { lancerCombat } from '../../combat/combat';
import { JEU, annoncer, dire } from '../../etat';
import { texte, lignes } from '../../i18n';

const R = 'jeu.zones.quartierVisuel.rencontres.';

export function rencontreQuartierVisuel(id: string) {
  JEU.ins = null;
  JEU.op = null;
  JEU.vis = null;
  const combat = () => lancerCombat(id);
  if (id !== 'golem') return dire('glitch:' + id, lignes(R + 'rencontre.' + id), combat);
  dire('puntatore-holo', lignes(R + 'rencontre.puntatore'), () =>
    dire('glitch:' + id, lignes(R + 'rencontre.golem'), combat)
  );
}

export function victoireQuartierVisuel(id: string) {
  if (id !== 'golem') return annoncer(texte(R + 'victoire.' + id), 'ok');
  dire('puntatore-holo', lignes(R + 'victoire.golem'), () =>
    annoncer(texte(R + 'victoire.golemAnnonce'), 'ok')
  );
}

export function defaiteQuartierVisuel() {
  dire('puntatore-holo', lignes(R + 'defaite.1'), () => dire('katia', lignes(R + 'defaite.2')));
}
