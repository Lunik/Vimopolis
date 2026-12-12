/* Ce que fait {K} au District Insertion : la borne du quai, le terminal de Root, l’ascenseur. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';
import { texte, lignes } from '../../i18n';

export const ACCES_DISTRICT_INSERTION = {
  P: () => {
    if (JEU.r === 12) return dire('borne', lignes('jeu.zones.districtInsertion.acces.P.1'));
    if (JEU.cap.has('o'))
      return dire(
        'root-holo',
        repliqueSuivante('root-z2', [
          lignes('jeu.zones.districtInsertion.acces.P.2'),
          lignes('jeu.zones.districtInsertion.acces.P.3'),
          lignes('jeu.zones.districtInsertion.acces.P.4')
        ])
      );
    return dire('terminal-root', lignes('jeu.zones.districtInsertion.acces.P.5'), () =>
      dire('root-holo', lignes('jeu.zones.districtInsertion.acces.P.6'), () => {
        JEU.cap.add('o');
        annoncer(texte('jeu.zones.districtInsertion.acces.P.7'), 'ok');
        dire('neko-holo', lignes('jeu.zones.districtInsertion.acces.P.8'));
      })
    );
  },
  E: () => {
    if (JEU.vivants.boucle) return dire('ascenseur', lignes('jeu.zones.districtInsertion.acces.E.1'));
    return dire('ascenseur', lignes('jeu.zones.districtInsertion.acces.E.2'), () =>
      dire('puntatore-holo', lignes('jeu.zones.districtInsertion.acces.E.3'), terminerZone)
    );
  }
};
