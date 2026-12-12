import { Trans, useTranslation } from 'react-i18next';
/* L’aide-mémoire des contrôles. */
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
      <div>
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
      <div>
        <span>
          <kbd>⌨</kbd>
        </span>
        <span>{t('interface.mission.controles.Controles.8')}</span>
      </div>
    </div>
  );
}
