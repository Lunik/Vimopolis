/* La ligne d’aide sous le jeu : la touche tout juste apprise, ou les touches utiles en ce moment. */

import { UI } from './interface';
import { aideMenu } from './menu-zones';
import { JEU, enTouches } from '../../logique';

export function indicationClavier() {
  const c = UI.clavier;
  if (Date.now() - c.neuf < 3500 && c.neuves.length)
    return (
      'Nouvelle touche : ' +
      c.neuves
        .map(k => enTouches(({ '<Esc>': 'Échap', '<CR>': 'Entrée' } as Record<string, string>)[k] || k))
        .join(' ')
    );
  const ins = (JEU.combat && JEU.combat.vim.mode === 'insert') || (JEU.mode === 'monde' && !!JEU.ins),
    a = UI.accueil.vue;
  return a === 'splash'
    ? 'Une touche pour commencer'
    : a === 'menu'
      ? '{j} {k} choisir · {Entrée} valider'
      : a === 'code'
        ? 'Collez votre code puis {Entrée}'
        : UI.menu.ouvert
          ? aideMenu()
          : JEU.mode === 'dialogue'
            ? '{j} ou {Entrée} pour continuer'
            : ins
              ? '-- INSERTION -- · {Échap} pour sortir'
              : JEU.mode === 'combat'
                ? 'combat : {f} {x} {w} {d} {r}…'
                : JEU.mode === 'enigme'
                  ? 'simulation : {w} {b} {e}'
                  : '{hjkl} pour bouger · {K} pour parler';
}
