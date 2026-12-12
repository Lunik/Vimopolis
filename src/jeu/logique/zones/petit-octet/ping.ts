/* Ping, le farmeur, près du flux : il montre le relais et le glitch écho. */

import type { Pnj } from '../../types';
import { JEU, dire, repliqueSuivante } from '../../etat';
import { lignes } from '../../i18n';

export function parlerAPing(p: Pnj, deja: boolean) {
  if (!JEU.cap.has('w') && !deja) return dire(p.qui, lignes('jeu.zones.petitOctet.ping.parlerAPing.1'));
  if (!JEU.cap.has('w'))
    return dire(
      p.qui,
      repliqueSuivante('ping0', [
        lignes('jeu.zones.petitOctet.ping.parlerAPing.2'),
        lignes('jeu.zones.petitOctet.ping.parlerAPing.3')
      ])
    );
  if (!JEU.vus.has('passeur2')) {
    JEU.vus.add('passeur2');
    return dire(p.qui, lignes('jeu.zones.petitOctet.ping.parlerAPing.4'));
  }

  if (!JEU.vivants.c2 && !JEU.vus.has('ping-echo')) {
    JEU.vus.add('ping-echo');
    return dire(p.qui, lignes('jeu.zones.petitOctet.ping.parlerAPing.5'));
  }

  return dire(
    p.qui,
    repliqueSuivante('ping', [
      lignes('jeu.zones.petitOctet.ping.parlerAPing.6'),
      lignes('jeu.zones.petitOctet.ping.parlerAPing.7'),
      lignes('jeu.zones.petitOctet.ping.parlerAPing.8'),
      lignes('jeu.zones.petitOctet.ping.parlerAPing.9')
    ])
  );
}
