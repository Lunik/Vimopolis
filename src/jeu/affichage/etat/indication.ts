/* La ligne d’aide sous le jeu : la touche tout juste apprise, ou les touches utiles en ce moment. */

import { UI } from './interface';
import { aideMenu } from './menu-zones';
import { JEU, enTouches } from '../../logique';
import { t } from '../../logique/i18n';

export function indicationClavier() {
  const c = UI.clavier;
  if (Date.now() - c.neuf < 3500 && c.neuves.length)
    return (
      t('interface.etat.indication.indicationClavier.1') +
      c.neuves
        .map(k =>
          enTouches(
            (
              {
                /* noms canoniques du balisage {…} : l’affichage les traduit */
                '<Esc>': 'Échap',
                '<CR>': 'Entrée'
              } as Record<string, string>
            )[k] || k
          )
        )
        .join(' ')
    );
  const ins = (JEU.combat && JEU.combat.vim.mode === 'insert') || (JEU.mode === 'monde' && !!JEU.ins),
    a = UI.accueil.vue;
  return a === 'splash'
    ? t('interface.etat.indication.indicationClavier.4')
    : a === 'menu'
      ? t('interface.etat.indication.indicationClavier.5')
      : a === 'code'
        ? t('interface.etat.indication.indicationClavier.6')
        : UI.menu.ouvert
          ? aideMenu()
          : JEU.mode === 'dialogue'
            ? t('interface.etat.indication.indicationClavier.7')
            : ins
              ? t('interface.etat.indication.indicationClavier.8')
              : JEU.mode === 'combat'
                ? t('interface.etat.indication.indicationClavier.9')
                : JEU.mode === 'enigme'
                  ? t('interface.etat.indication.indicationClavier.10')
                  : t('interface.etat.indication.indicationClavier.11');
}
