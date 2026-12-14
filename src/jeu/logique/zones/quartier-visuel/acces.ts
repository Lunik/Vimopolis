/* Ce que fait {K} au Quartier Visuel : le monte-charge d’arrivée, le terminal de Root au Chantier
   (Root installe {Ctrl}{v}, Néko-chan l’insertion en bloc), les deux panneaux, le sas du Grand Écran. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';
import { texte, lignes } from '../../i18n';

const A = 'jeu.zones.quartierVisuel.acces.';

function terminalDeDepart() {
  if (JEU.cap.has('v'))
    return dire(
      'root-holo',
      repliqueSuivante('root-z4d', [lignes(A + 'PD.6'), lignes(A + 'PD.7'), lignes(A + 'PD.8')])
    );
  dire('terminal-root', lignes(A + 'PD.1'), () =>
    dire('root-holo', lignes(A + 'PD.2'), () => {
      JEU.cap.add('v');
      annoncer(texte(A + 'PD.3'), 'ok');
      dire('neko-holo', lignes(A + 'PD.4'), () => annoncer(texte(A + 'PD.5'), 'ok'));
    })
  );
}

export const ACCES_QUARTIER_VISUEL = {
  D: () => dire('monte-charge', lignes(A + 'D.1')),
  P: () => {
    /* Deux terminaux de Root : le premier, près du monte-charge, installe {v} ; le second, au Chantier, {Ctrl}{v}. */
    if (JEU.c < 10) return terminalDeDepart();
    if (JEU.cap.has('b'))
      return dire(
        'root-holo',
        repliqueSuivante('root-z4', [lignes(A + 'P.6'), lignes(A + 'P.7'), lignes(A + 'P.8')])
      );
    return dire('terminal-root', lignes(A + 'P.1'), () =>
      dire('root-holo', lignes(A + 'P.2'), () => {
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
