/* Ce que fait {K} au Marché : l’ascenseur d’arrivée, le terminal de Root à la Criée, le panneau du belvédère
   (pour le plaisir de lire : une affichette de plus à chaque lecture), le monte-charge de la Halle. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';
import { texte, lignes } from '../../i18n';

const P = 'jeu.zones.marcheOperateurs.acces.P.';
const E = 'jeu.zones.marcheOperateurs.acces.E.';
const B = 'jeu.zones.marcheOperateurs.acces.B.';

export const ACCES_MARCHE_OPERATEURS = {
  D: () => dire('ascenseur', lignes('jeu.zones.marcheOperateurs.acces.D.1')),
  P: () => {
    if (JEU.cap.has('y'))
      return dire(
        'root-holo',
        repliqueSuivante('root-z3', [lignes(P + '6'), lignes(P + '7'), lignes(P + '8')])
      );
    return dire('terminal-root', lignes(P + '1'), () =>
      dire('root-holo', lignes(P + '2'), () => {
        JEU.cap.add('y');
        annoncer(texte(P + '3'), 'ok');
        dire('neko-holo', lignes(P + '4'), () => {
          JEU.cap.add('P');
          annoncer(texte(P + '5'), 'ok');
        });
      })
    );
  },
  B: () =>
    dire(
      'panneau',
      repliqueSuivante('panneau3', [lignes(B + '1'), lignes(B + '2'), lignes(B + '3'), lignes(B + '4')])
    ),
  E: () => {
    if (JEU.vivants.repetiteur) return dire('monte-charge', lignes(E + '1'));
    return dire('monte-charge', lignes(E + '2'), () => dire('puntatore-holo', lignes(E + '3'), terminerZone));
  }
};
