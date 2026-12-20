/* Les rencontres avec les glitchs des Coffres, et ce qui suit une victoire ou une défaite.
   Aucun ne lâche de routine : le coffre de Ping et le terminal de Root les ont déjà donnés. */

import { lancerCombat } from '../../combat/combat';
import { JEU, annoncer, dire } from '../../etat';
import { texte, lignes } from '../../i18n';

const R = 'jeu.zones.coffresRegistres.rencontres.';

export function rencontreCoffresRegistres(id: string) {
  JEU.ins = null;
  JEU.op = null;
  JEU.nomReg = null;
  const combat = () => lancerCombat(id);
  if (id === 'archiviste')
    return dire('puntatore-holo', lignes(R + 'rencontre.puntatore'), () =>
      dire('glitch:' + id, lignes(R + 'rencontre.archiviste'), combat)
    );
  dire('glitch:' + id, lignes(R + 'rencontre.' + id), combat);
}

export function victoireCoffresRegistres(id: string) {
  if (id === 'archiviste')
    return dire('puntatore-holo', lignes(R + 'victoire.archiviste'), () =>
      annoncer(texte(R + 'victoire.archivisteAnnonce'), 'ok')
    );
  annoncer(texte(R + 'victoire.' + id), 'ok');
}

export function defaiteCoffresRegistres() {
  dire('puntatore-holo', lignes(R + 'defaite.1'), () => dire('ping', lignes(R + 'defaite.2')));
}
