/* Les rencontres avec les glitchs du District Insertion, et ce qui suit une victoire ou une défaite. */

import { lancerCombat } from '../../combat/combat';
import { JEU, annoncer, dire } from '../../etat';
import { texte, lignes } from '../../i18n';

export function rencontreDistrictInsertion(id: string) {
  JEU.ins = null;
  if (id === 'i1')
    return dire(
      'glitch:' + id,
      lignes('jeu.zones.districtInsertion.rencontres.rencontreDistrictInsertion.1'),
      () => lancerCombat(id)
    );
  if (id === 'i2')
    return dire(
      'glitch:' + id,
      lignes('jeu.zones.districtInsertion.rencontres.rencontreDistrictInsertion.2'),
      () => lancerCombat(id)
    );
  dire('puntatore-holo', lignes('jeu.zones.districtInsertion.rencontres.rencontreDistrictInsertion.3'), () =>
    dire('glitch:' + id, lignes('jeu.zones.districtInsertion.rencontres.rencontreDistrictInsertion.4'), () =>
      lancerCombat(id)
    )
  );
}

export function victoireDistrictInsertion(id: string) {
  if (id === 'i1')
    return dire(
      'puntatore-holo',
      lignes('jeu.zones.districtInsertion.rencontres.victoireDistrictInsertion.1'),
      () => annoncer(texte('jeu.zones.districtInsertion.rencontres.victoireDistrictInsertion.2'), 'ok')
    );
  if (id === 'i2')
    return annoncer(texte('jeu.zones.districtInsertion.rencontres.victoireDistrictInsertion.3'), 'ok');
  dire('puntatore-holo', lignes('jeu.zones.districtInsertion.rencontres.victoireDistrictInsertion.4'), () =>
    annoncer(texte('jeu.zones.districtInsertion.rencontres.victoireDistrictInsertion.5'), 'ok')
  );
}

export function defaiteDistrictInsertion() {
  dire('puntatore-holo', lignes('jeu.zones.districtInsertion.rencontres.defaiteDistrictInsertion.1'), () =>
    dire('katia', lignes('jeu.zones.districtInsertion.rencontres.defaiteDistrictInsertion.2'))
  );
}
