import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { JEU, ZONES } from '../../logique';
import { Nav } from '../../../commun/Nav';
import { usePage } from '../../../commun/page';
import { MISE_A_JOUR } from '../../../commun/mise-a-jour';
import { arreterAudio } from '../audio';
import { UI } from '../etat/interface';
import { useJeu, notifier } from '../etat/abonnement';
import { demarrer } from '../etat/partie';
import { relire } from '../etat/sauvegarde';
import { suivrePleinEcran } from '../etat/plein-ecran';
import { Ecran } from './ecran/Ecran';
import { BoutonClavier } from './clavier/BoutonClavier';
import { ClavierVirtuel } from './clavier/ClavierVirtuel';
import { PanneauMission } from './mission/PanneauMission';
import { Trans, useTranslation } from 'react-i18next';
import '../styles/jeu.css';

/* La page du jeu : un bandeau de titre compact, l’écran du jeu, le panneau de mission
   et, sur mobile, le clavier virtuel. */
export default function Jeu() {
  const { t } = useTranslation();
  usePage('interface.page');

  /* Chaque visite repart du splash, avec la sauvegarde du moment. */
  const [pret, setPret] = useState(false);
  useEffect(() => {
    relire();
    demarrer();
    Object.assign(UI.accueil, { vue: 'splash', i: 0, msg: '', ton: '' });
    Object.assign(UI.menu, { ouvert: false, i: 0, bilan: null, depart: false, suite: null, sauve: false });
    UI.sauve.code = '';
    UI.sauve.msg = '';
    setPret(true);
    notifier();
    /* Une nouvelle version attend la fin de la zone en cours, et que son bilan soit refermé. */
    MISE_A_JOUR.occupe = () => (JEU.frappes > 0 && !JEU.fin) || (UI.menu.ouvert && !!UI.menu.bilan);
    const oublierPleinEcran = suivrePleinEcran();
    /* En quittant le jeu, la musique s’arrête, et le plein écran se referme. */
    return () => {
      oublierPleinEcran();
      MISE_A_JOUR.occupe = () => false;
      arreterAudio();
    };
  }, []);

  useJeu();
  const zone = Math.max(
    0,
    ZONES.findIndex(z => z.id === JEU.zone)
  );

  return (
    <div
      className={
        'p-jeu' + (UI.clavier.ouvert ? ' clavier-ouvert' : '') + (UI.pleinEcran ? ' plein-ecran' : '')
      }
    >
      <Nav variante="jeu" />
      <main className="page seul-jeu">
        <header className="titre-jeu">
          <h1>
            <Trans
              i18nKey="interface.jeu.Jeu.1"
              components={{ span: <span className="bloc" aria-hidden="true" /> }}
            />
          </h1>
          <p>
            {pret
              ? t('interface.jeu.Jeu.2', { numero: zone + 1, nom: ZONES[zone].nom })
              : t('interface.jeu.Jeu.3')}
          </p>
          <Link to="/concept/">{t('interface.jeu.Jeu.4')}</Link>
        </header>

        <section className="section" aria-label="Jeu">
          <div className="jouer">
            <div className="colonne-jeu">
              {pret && <Ecran />}
              <BoutonClavier />
            </div>
            {pret && <PanneauMission />}
          </div>
        </section>
      </main>

      {pret && <ClavierVirtuel />}
    </div>
  );
}
