import { JEU, zoneCourante } from '../../../logique';
import { UI } from '../../etat/interface';
import { ouvrirMenu, basculerSauve } from '../../etat/menu-zones';
import { basculerPleinEcran } from '../../etat/plein-ecran';
import { Hud } from './Hud';
import { useTranslation } from 'react-i18next';

/* Deux flèches vers les coins pour entrer en plein écran, vers le centre pour en sortir. */
const IconePleinEcran = ({ plein }: { plein: boolean }) => (
  <svg
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path
      d={plein ? 'M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5' : 'M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5'}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Le haut de l’écran : le lieu, le HUD, les boutons du menu des zones et celui du plein écran. */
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

      <span className="ecran-boutons">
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
        <button
          type="button"
          className="btn-zones btn-plein"
          aria-pressed={UI.pleinEcran}
          aria-label={t('interface.ecran.enTeteEcran.EnTeteEcran.6')}
          title={t(
            UI.pleinEcran
              ? 'interface.ecran.enTeteEcran.EnTeteEcran.7'
              : 'interface.ecran.enTeteEcran.EnTeteEcran.6'
          )}
          onClick={e => {
            e.stopPropagation();
            basculerPleinEcran();
          }}
        >
          <IconePleinEcran plein={UI.pleinEcran} />
        </button>
      </span>
    </div>
  );
}
