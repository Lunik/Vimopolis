/* La camarade Katia, à l’atelier de patchs : elle installe {x}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('x'))
    return dire(p.qui, lignes('jeu.zones.petitOctet.katia.parlerAKatia.1'), () => {
      JEU.cap.add('x');
      annoncer(texte('jeu.zones.petitOctet.katia.parlerAKatia.2'), 'ok');
      dire('puntatore-holo', lignes('jeu.zones.petitOctet.katia.parlerAKatia.3'), () =>
        dire(p.qui, lignes('jeu.zones.petitOctet.katia.parlerAKatia.4'))
      );
    });
  return dire(
    p.qui,
    repliqueSuivante('kea', [
      lignes('jeu.zones.petitOctet.katia.parlerAKatia.5'),
      lignes('jeu.zones.petitOctet.katia.parlerAKatia.6'),
      lignes('jeu.zones.petitOctet.katia.parlerAKatia.7'),
      lignes('jeu.zones.petitOctet.katia.parlerAKatia.8'),
      lignes('jeu.zones.petitOctet.katia.parlerAKatia.9')
    ])
  );
}
