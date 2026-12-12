/* Ce que fait {K} à Petit-Octet sur les bornes, le Simulateur, le sas de la tour et les portes. */

import { JEU, annoncer, dire } from '../../etat';
import { ouvrirSimulateur } from '../../simulateur/simulateur';
import { terminerZone } from '../../ville/interactions';
import { texte, lignes } from '../../i18n';

/* Accès de Petit-Octet : bornes, simulateur, sas de la tour, portes. */
export const ACCES_PETIT_OCTET = {
  P: () =>
    JEU.r === 12
      ? dire('borne', lignes('jeu.zones.petitOctet.acces.P.1'))
      : dire('borne', lignes('jeu.zones.petitOctet.acces.P.2')),
  S: () =>
    dire(
      'simulateur',
      JEU.cap.has('w') ? lignes('jeu.zones.petitOctet.acces.S.1') : lignes('jeu.zones.petitOctet.acces.S.2'),
      () => ouvrirSimulateur()
    ),
  E: () => {
    if (JEU.vivants.c2) return dire('sas', lignes('jeu.zones.petitOctet.acces.E.1'));
    dire('puntatore', lignes('jeu.zones.petitOctet.acces.E.2'), terminerZone);
  },
  D: () =>
    annoncer(JEU.c === 3 ? texte('jeu.zones.petitOctet.acces.D.1') : texte('jeu.zones.petitOctet.acces.D.2'))
};
