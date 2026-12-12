import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import { Trans, useTranslation } from 'react-i18next';
import './accueil.css';

export default function Accueil() {
  const { t } = useTranslation();
  usePage('accueil.page');
  return (
    <div className="p-commun p-accueil">
      <Nav variante="site" />
      <main className="wrap">
        <header className="hero">
          <p className="cmdline">
            <Trans i18nKey="accueil.Accueil.1" components={{ b: <b /> }} />
          </p>
          <h1>
            <Trans
              i18nKey="accueil.Accueil.2"
              components={{ span: <span className="bloc" aria-hidden="true" /> }}
            />
          </h1>
          <p className="accroche">{t('accueil.Accueil.3')}</p>
          <p className="lead">
            <Trans i18nKey="accueil.Accueil.4" components={{ strong: <strong />, kbd: <kbd /> }} />
          </p>
          <div className="actions">
            <Link to="/jeu/" className="btn plein">
              {t('accueil.Accueil.5')}
            </Link>
            <Link to="/concept/" className="btn">
              {t('accueil.Accueil.6')}
            </Link>
          </div>
          <div className="faits">
            <div>
              <Trans i18nKey="accueil.Accueil.7" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="accueil.Accueil.8" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="accueil.Accueil.9" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="accueil.Accueil.10" components={{ b: <b /> }} />
            </div>
          </div>
        </header>
        <div className="horizon" aria-hidden="true">
          <div></div>
        </div>

        <section className="section" aria-labelledby="h-explorer">
          <h2 id="h-explorer">{t('accueil.Accueil.11')}</h2>
          <div className="cartes">
            <Link to="/jeu/" className="carte" style={{ '--c': 'var(--neon-cyan)' }}>
              <span className="role">{t('accueil.Accueil.12')}</span>
              <b>{t('accueil.Accueil.13')}</b>
              <p>{t('accueil.Accueil.14')}</p>
              <span className="aller">{t('accueil.Accueil.15')}</span>
            </Link>
            <Link to="/personnages/" className="carte" style={{ '--c': 'var(--neon-violet)' }}>
              <span className="role">{t('accueil.Accueil.16')}</span>
              <b>{t('accueil.Accueil.17')}</b>
              <p>{t('accueil.Accueil.18')}</p>
              <span className="aller">{t('accueil.Accueil.19')}</span>
            </Link>
            <Link to="/design/" className="carte" style={{ '--c': 'var(--neon-magenta)' }}>
              <span className="role">{t('accueil.Accueil.20')}</span>
              <b>{t('accueil.Accueil.21')}</b>
              <p>{t('accueil.Accueil.22')}</p>
              <span className="aller">{t('accueil.Accueil.23')}</span>
            </Link>
            <Link to="/concept/" className="carte" style={{ '--c': 'var(--neon-ambre)' }}>
              <span className="role">{t('accueil.Accueil.24')}</span>
              <b>{t('accueil.Accueil.25')}</b>
              <p>{t('accueil.Accueil.26')}</p>
              <span className="aller">{t('accueil.Accueil.27')}</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="pied">
        <div className="wrap">
          <Trans
            i18nKey="accueil.Accueil.28"
            components={{ a: <a href="https://github.com/Lunik/Vimopolis" /> }}
          />
        </div>
      </footer>
    </div>
  );
}
