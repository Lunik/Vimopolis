/* Les alliés du Quartier Visuel : Root, près du monte-charge, installe {v} et {~} ;
   Ping, sur l’avenue, installe {V}, {<} et {>}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

const ROOT = 'jeu.zones.quartierVisuel.root.';
const PING = 'jeu.zones.quartierVisuel.ping.';

export function parlerARoot(p: Pnj) {
  if (!JEU.cap.has('v'))
    return dire(p.qui, lignes(ROOT + '1'), () => {
      JEU.cap.add('v');
      JEU.cap.add('~');
      annoncer(texte(ROOT + '2'), 'ok');
      dire('neko-holo', lignes(ROOT + 'neko'), () => annoncer(texte(ROOT + 'nekoAnnonce'), 'ok'));
    });
  return dire(
    p.qui,
    repliqueSuivante('root4', [
      lignes(ROOT + '3'),
      lignes(ROOT + '4'),
      lignes(ROOT + '5'),
      lignes(ROOT + '6')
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
