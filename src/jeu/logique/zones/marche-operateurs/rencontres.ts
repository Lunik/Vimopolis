/* Les rencontres avec les glitchs du Marché, et ce qui suit une victoire ou une défaite.
   L’Usurpateur lâche le module de recâblage, {c}, comme le parasite de Petit-Octet lâchait l’implant relatif. */

import { lancerCombat } from '../../combat/combat';
import { JEU, annoncer, dire } from '../../etat';
import { texte, lignes } from '../../i18n';

const R = 'jeu.zones.marcheOperateurs.rencontres.';

export function rencontreMarcheOperateurs(id: string) {
  JEU.ins = null;
  JEU.op = null;
  const combat = () => lancerCombat(id);
  if (id === 'o1') return dire('glitch:' + id, lignes(R + 'rencontre.o1'), combat);
  if (id === 'o2') return dire('glitch:' + id, lignes(R + 'rencontre.o2'), combat);
  if (id === 'o3') return dire('glitch:' + id, lignes(R + 'rencontre.o3'), combat);
  dire('puntatore-holo', lignes(R + 'rencontre.puntatore'), () =>
    dire('glitch:' + id, lignes(R + 'rencontre.repetiteur'), combat)
  );
}

export function victoireMarcheOperateurs(id: string) {
  if (id === 'o1') return annoncer(texte(R + 'victoire.o1'), 'ok');
  if (id === 'o2')
    return dire('butin', lignes(R + 'victoire.o2'), () => {
      JEU.cap.add('c');
      annoncer(texte(R + 'victoire.o2Annonce'), 'ok');
    });
  if (id === 'o3') return annoncer(texte(R + 'victoire.o3'), 'ok');
  dire('puntatore-holo', lignes(R + 'victoire.repetiteur'), () =>
    annoncer(texte(R + 'victoire.repetiteurAnnonce'), 'ok')
  );
}

export function defaiteMarcheOperateurs() {
  dire('puntatore-holo', lignes(R + 'defaite.1'), () => dire('katia', lignes(R + 'defaite.2')));
}
