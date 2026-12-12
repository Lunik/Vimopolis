import { UI, FOCUS } from '../../etat/interface';
import { quitterSplash } from '../../etat/accueil';
import { Trans, useTranslation } from 'react-i18next';

/* Le splash : le titre, l’accroche, et « Appuyez sur une touche » (un clic marche aussi). */
export function Splash() {
  const { t } = useTranslation();
  return (
    <section
      className="ac-splash"
      id="ac-splash"
      onClick={() => {
        if (UI.accueil.vue === 'splash') {
          quitterSplash();
          FOCUS.ecran();
        }
      }}
    >
      <h2 className="ac-titre">
        <Trans
          i18nKey="interface.accueil.splash.Splash.1"
          components={{ span: <span className="bloc" aria-hidden="true" /> }}
        />
      </h2>
      <p className="ac-accroche">{t('interface.accueil.splash.Splash.2')}</p>
      <p className="ac-touche">{t('interface.accueil.splash.Splash.3')}</p>
    </section>
  );
}
