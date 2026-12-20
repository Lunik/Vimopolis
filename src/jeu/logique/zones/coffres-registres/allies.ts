/* L’allié des Coffres : Ping, à l’entrée du hall, installe {"} : il garde « plein de trucs » dans son sac,
   chacun dans sa poche. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

const PING = 'jeu.zones.coffresRegistres.ping.parlerAPing.';

export function parlerAPing(p: Pnj) {
  if (!JEU.cap.has('"'))
    return dire(p.qui, lignes(PING + '1'), () => {
      JEU.cap.add('"');
      annoncer(texte(PING + '2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('ping5', [
      lignes(PING + '3'),
      lignes(PING + '4'),
      lignes(PING + '5'),
      lignes(PING + '6')
    ])
  );
}
