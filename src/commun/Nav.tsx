import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Langues } from './Langues';
import { Son } from './Son';

const LIENS = [
  ['/jeu/', 'jouer'],
  ['/personnages/', 'personnages'],
  ['/design/', 'design'],
  ['/concept/', 'concept']
] as const;

/* Navigation du site, en deux habits : « site » (accueil et design, aux couleurs du thème clair ou sombre)
   et « jeu » (bandeau nuit du jeu, de la planche et du concept). */
export function Nav({ variante }: { variante: 'site' | 'jeu' }) {
  const { t } = useTranslation();
  if (variante === 'site')
    return (
      <nav className="site-nav" aria-label={t('commun.nav.titre')}>
        <div className="wrap">
          <NavLink className="marque" to="/" end>
            <i aria-hidden="true"></i>Vimopolis
          </NavLink>
          {LIENS.map(([to, cle]) => (
            <NavLink key={to} className="lien" to={to}>
              {t('commun.nav.' + cle)}
            </NavLink>
          ))}
          <Son />
          <Langues />
        </div>
      </nav>
    );
  return (
    <nav className="vp-nav" aria-label={t('commun.nav.titre')}>
      <NavLink className="vp-marque" to="/" end>
        <i aria-hidden="true"></i>Vimopolis
      </NavLink>
      {LIENS.map(([to, cle]) => (
        <NavLink key={to} to={to}>
          {t('commun.nav.' + cle)}
        </NavLink>
      ))}
      <Son />
      <Langues />
    </nav>
  );
}
