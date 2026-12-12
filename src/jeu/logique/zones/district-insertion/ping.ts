/* Ping, au nord : il installe {A} et {I}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

export function parlerAPing(p: Pnj) {
  if (!JEU.cap.has('AI'))
    return dire(p.qui, lignes('jeu.zones.districtInsertion.ping.parlerAPing.1'), () => {
      JEU.cap.add('AI');
      annoncer(texte('jeu.zones.districtInsertion.ping.parlerAPing.2'), 'ok');
    });
  if (!JEU.vivants.boucle && !JEU.vus.has('ping-boucle')) {
    JEU.vus.add('ping-boucle');
    return dire(p.qui, lignes('jeu.zones.districtInsertion.ping.parlerAPing.3'));
  }

  return dire(
    p.qui,
    repliqueSuivante('ping2', [
      lignes('jeu.zones.districtInsertion.ping.parlerAPing.4'),
      lignes('jeu.zones.districtInsertion.ping.parlerAPing.5'),
      lignes('jeu.zones.districtInsertion.ping.parlerAPing.6'),
      lignes('jeu.zones.districtInsertion.ping.parlerAPing.7')
    ])
  );
}
