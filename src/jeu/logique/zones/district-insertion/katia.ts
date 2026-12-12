/* Katia, sur le quai : elle installe {i} et {a}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('ia'))
    return dire(p.qui, lignes('jeu.zones.districtInsertion.katia.parlerAKatia.1'), () => {
      JEU.cap.add('ia');
      annoncer(texte('jeu.zones.districtInsertion.katia.parlerAKatia.2'), 'ok');
    });
  return dire(
    p.qui,
    repliqueSuivante('kea2', [
      lignes('jeu.zones.districtInsertion.katia.parlerAKatia.3'),
      lignes('jeu.zones.districtInsertion.katia.parlerAKatia.4'),
      lignes('jeu.zones.districtInsertion.katia.parlerAKatia.5'),
      lignes('jeu.zones.districtInsertion.katia.parlerAKatia.6')
    ])
  );
}
