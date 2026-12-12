import { JEU, zoneCourante } from '../../../logique';
import { UI } from '../../etat/interface';
import { ouvrirMenu, basculerSauve } from '../../etat/menu-zones';
import { Hud } from './Hud';
import { useTranslation } from 'react-i18next';

/* Le haut de l’écran : le lieu, le HUD, et les boutons du menu des zones. */
export function EnTeteEcran() {
  const { t } = useTranslation();
  const { accueil, menu } = UI;
  const lieu =
    JEU.mode === 'combat'
      ? t('interface.ecran.enTeteEcran.EnTeteEcran.1')
      : JEU.mode === 'enigme'
        ? t('interface.ecran.enTeteEcran.EnTeteEcran.2')
        : zoneCourante().lieu();

  return (
    <div className="ecran-haut">
      <b>{lieu}</b>
      <Hud />

      {/* « Sauvegarde » seulement dans le menu des zones ; « Zones » en jeu seulement. */}
      <button
        type="button"
        className="btn-zones"
        aria-controls="zones"
        aria-pressed={menu.sauve}
        hidden={!menu.ouvert}
        onClick={e => {
          e.stopPropagation();
          basculerSauve(!menu.sauve);
        }}
      >
        {menu.sauve
          ? t('interface.ecran.enTeteEcran.EnTeteEcran.3')
          : t('interface.ecran.enTeteEcran.EnTeteEcran.4')}
      </button>
      <button
        type="button"
        className="btn-zones"
        aria-controls="zones"
        aria-expanded={menu.ouvert}
        hidden={menu.ouvert || !!accueil.vue}
        onClick={e => {
          e.stopPropagation();
          if (!menu.depart) ouvrirMenu(!menu.ouvert);
        }}
      >
        {t('interface.ecran.enTeteEcran.EnTeteEcran.5')}
      </button>
    </div>
  );
}
