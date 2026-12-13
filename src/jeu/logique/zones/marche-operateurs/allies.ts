/* Les alliés du Marché : Katia, à son étal près de l’ascenseur, installe {d}, {0} et {$} ;
   Ping, à l’entrée de la Serre, installe {.}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

const KATIA = 'jeu.zones.marcheOperateurs.katia.parlerAKatia.';
const PING = 'jeu.zones.marcheOperateurs.ping.parlerAPing.';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('d'))
    return dire(p.qui, lignes(KATIA + '1'), () => {
      JEU.cap.add('d');
      annoncer(texte(KATIA + '2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('kea3', [
      lignes(KATIA + '3'),
      lignes(KATIA + '4'),
      lignes(KATIA + '5'),
      lignes(KATIA + '6')
    ])
  );
}

export function parlerAPing(p: Pnj) {
  if (!JEU.cap.has('.'))
    return dire(p.qui, lignes(PING + '1'), () => {
      JEU.cap.add('.');
      annoncer(texte(PING + '2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('ping3', [
      lignes(PING + '3'),
      lignes(PING + '4'),
      lignes(PING + '5'),
      lignes(PING + '6')
    ])
  );
}
