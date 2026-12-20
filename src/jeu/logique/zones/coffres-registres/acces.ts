/* Ce que fait {K} aux Coffres : l’ascenseur d’arrivée, le terminal de Root (il installe {"}{0}, Néko-chan le trou noir
   {"}{_}), un coffre (il dit ce qu’il garde), le sas des Archives. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';
import { texteRegistre } from '../../ville/operateurs';
import { texte, lignes } from '../../i18n';

const A = 'jeu.zones.coffresRegistres.acces.';

export const ACCES_COFFRES_REGISTRES = {
  D: () => dire('ascenseur', lignes(A + 'D.1')),
  P: () => {
    if (JEU.cap.has('"0'))
      return dire(
        'root-holo',
        repliqueSuivante('root-z5', [lignes(A + 'P.6'), lignes(A + 'P.7'), lignes(A + 'P.8')])
      );
    return dire('terminal-root', lignes(A + 'P.1'), () =>
      dire('root-holo', lignes(A + 'P.2'), () => {
        JEU.cap.add('"0');
        annoncer(texte(A + 'P.3'), 'ok');
        dire('neko-holo', lignes(A + 'P.4'), () => {
          JEU.cap.add('"_');
          annoncer(texte(A + 'P.5'), 'ok');
        });
      })
    );
  },
  /* Un coffre : lire dessus ce qu’il garde, en direct. */
  K: () => {
    const nom = JEU.lettres[JEU.r + ',' + JEU.c],
      reg = JEU.regs?.[nom];
    if (reg?.length) return annoncer(texte(A + 'K.plein', { nom, registre: texteRegistre(reg) }), 'ok');
    annoncer(texte(A + 'K.vide', { nom }));
  },
  E: () => {
    if (JEU.vivants.archiviste) return dire('sas', lignes(A + 'E.1'));
    return dire('sas', lignes(A + 'E.2'), () => dire('puntatore-holo', lignes(A + 'E.3'), terminerZone));
  }
};
