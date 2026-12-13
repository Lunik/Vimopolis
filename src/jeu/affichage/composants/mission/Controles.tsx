import { Trans, useTranslation } from 'react-i18next';
import { JEU } from '../../../logique';

/* Un petit clavier, dessiné : le caractère ⌨ manque à la police des touches et s’affichait comme un rectangle vide. */
const IconeClavier = () => (
  <svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true" fill="none" stroke="currentColor">
    <rect x="0.5" y="0.5" width="19" height="11" rx="2" />
    <path d="M4 4h1M7.5 4h1M11 4h1M14.5 4h1M4 7h1M15 7h1M7 8.5h6" strokeLinecap="round" />
  </svg>
);

/* L’aide-mémoire des contrôles. Il suit la partie : l’écriture dans le vide n’y figure qu’une fois apprise,
   et le bouton du clavier virtuel ne s’affiche que sur un écran tactile (voir mission.css). */
export function Controles() {
  const { t } = useTranslation();
  return (
    <div className="controles">
      <div>
        <span>
          <kbd>h</kbd>
          <kbd>j</kbd>
          <kbd>k</kbd>
          <kbd>l</kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.1')}</span>
      </div>
      <div>
        <span>
          <kbd>4</kbd>
          <kbd>j</kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.2')}</span>
      </div>
      <div>
        <span>
          <kbd>{t('interface.mission.controles.Controles.3')}</kbd>+<kbd>k</kbd>
        </span>
        <span>
          <Trans i18nKey="interface.mission.controles.Controles.4" components={{ kbd: <kbd /> }} />
        </span>
      </div>
      <div>
        <span>
          <kbd>j</kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.5')}</span>
      </div>
      <div hidden={!JEU.cap.has('ia')}>
        <span>
          <kbd>i</kbd>
          <kbd>a</kbd>
          <kbd>o</kbd>
        </span>
        <span>
          <Trans i18nKey="interface.mission.controles.Controles.6" components={{ kbd: <kbd /> }} />
        </span>
      </div>
      <div>
        <span>
          <kbd>:</kbd>
          <kbd>q</kbd>
          <kbd>!</kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.7')}</span>
      </div>
      <div className="ctrl-mobile">
        <span>
          <kbd>
            <IconeClavier />
          </kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.8')}</span>
      </div>
    </div>
  );
}
