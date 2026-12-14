/* Les alliés du Quartier Visuel : Katia, près du monte-charge, installe {v} et {~} ;
   Ping, sur l’avenue, installe {V}, {<} et {>}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

const KATIA = 'jeu.zones.quartierVisuel.katia.';
const PING = 'jeu.zones.quartierVisuel.ping.';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('~'))
    return dire(p.qui, lignes(KATIA + '1'), () => {
      JEU.cap.add('~');
      annoncer(texte(KATIA + '2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('kea4', [
      lignes(KATIA + '3'),
      lignes(KATIA + '4'),
      lignes(KATIA + '5'),
      lignes(KATIA + '6')
    ])
  );
}

export function parlerAPing(p: Pnj) {
  if (!JEU.cap.has('V'))
    return dire(p.qui, lignes(PING + '1'), () => {
      JEU.cap.add('V');
      annoncer(texte(PING + '2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('ping4', [
      lignes(PING + '3'),
      lignes(PING + '4'),
      lignes(PING + '5'),
      lignes(PING + '6')
    ])
  );
}
