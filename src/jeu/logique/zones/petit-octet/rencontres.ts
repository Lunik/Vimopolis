/* Les rencontres avec les glitchs de Petit-Octet, et ce qui suit une victoire ou une défaite. */

import { lancerCombat } from '../../combat/combat';
import { JEU, annoncer, dire } from '../../etat';
import { texte, lignes } from '../../i18n';

export function rencontrePetitOctet(id: string) {
  if (id === 'c1')
    return dire('glitch:' + id, lignes('jeu.zones.petitOctet.rencontres.rencontrePetitOctet.1'), () =>
      lancerCombat(id)
    );
  dire('puntatore-holo', lignes('jeu.zones.petitOctet.rencontres.rencontrePetitOctet.2'), () =>
    dire('glitch:' + id, lignes('jeu.zones.petitOctet.rencontres.rencontrePetitOctet.3'), () =>
      lancerCombat(id)
    )
  );
}

export function victoirePetitOctet(id: string) {
  if (id === 'c1')
    return dire('butin', lignes('jeu.zones.petitOctet.rencontres.victoirePetitOctet.1'), () => {
      JEU.cap.add('rel');
      annoncer(texte('jeu.zones.petitOctet.rencontres.victoirePetitOctet.2'), 'ok');
      dire('puntatore-holo', lignes('jeu.zones.petitOctet.rencontres.victoirePetitOctet.3'));
    });
  annoncer(texte('jeu.zones.petitOctet.rencontres.victoirePetitOctet.4'), 'ok');
}

export function defaitePetitOctet() {
  dire('puntatore-holo', lignes('jeu.zones.petitOctet.rencontres.defaitePetitOctet.1'), () =>
    dire('root', lignes('jeu.zones.petitOctet.rencontres.defaitePetitOctet.2'))
  );
}
