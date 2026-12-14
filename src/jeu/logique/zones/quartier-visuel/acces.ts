/* Ce que fait {K} au Quartier Visuel : le monte-charge d’arrivée, le terminal de Katia au Chantier
   (Katia installe {Ctrl}{v}, Néko-chan l’insertion en bloc), les deux panneaux, le sas du Grand Écran. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';
import { texte, lignes } from '../../i18n';

const A = 'jeu.zones.quartierVisuel.acces.';

export const ACCES_QUARTIER_VISUEL = {
  D: () => dire('monte-charge', lignes(A + 'D.1')),
  P: () => {
    if (JEU.cap.has('b'))
      return dire(
        'katia-holo',
        repliqueSuivante('katia-z4', [lignes(A + 'P.6'), lignes(A + 'P.7'), lignes(A + 'P.8')])
      );
    return dire('terminal-katia', lignes(A + 'P.1'), () =>
      dire('katia-holo', lignes(A + 'P.2'), () => {
        JEU.cap.add('b');
        annoncer(texte(A + 'P.3'), 'ok');
        dire('neko-holo', lignes(A + 'P.4'), () => {
          JEU.cap.add('bI');
          annoncer(texte(A + 'P.5'), 'ok');
        });
      })
    );
  },
  /* Deux panneaux : celui de la cour des Galeries (à l’ouest), celui du belvédère (à l’est). */
  B: () =>
    JEU.c < 10
      ? dire(
          'panneau-galeries',
          repliqueSuivante('panneau4g', [
            lignes(A + 'B.galeries.1'),
            lignes(A + 'B.galeries.2'),
            lignes(A + 'B.galeries.3')
          ])
        )
      : dire(
          'panneau',
          repliqueSuivante('panneau4b', [
            lignes(A + 'B.belvedere.1'),
            lignes(A + 'B.belvedere.2'),
            lignes(A + 'B.belvedere.3')
          ])
        ),
  E: () => {
    if (JEU.vivants.golem) return dire('sas', lignes(A + 'E.1'));
    return dire('sas', lignes(A + 'E.2'), () => dire('puntatore-holo', lignes(A + 'E.3'), terminerZone));
  }
};
