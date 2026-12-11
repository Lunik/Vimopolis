import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { JEU, ZONES } from '../../logique';
import { Nav } from '../../../commun/Nav';
import { usePage } from '../../../commun/page';
import { UI } from '../etat/interface';
import { useJeu, notifier } from '../etat/abonnement';
import { demarrer } from '../etat/partie';
import { relire } from '../etat/sauvegarde';
import { Ecran } from './ecran/Ecran';
import { BoutonClavier } from './clavier/BoutonClavier';
import { ClavierVirtuel } from './clavier/ClavierVirtuel';
import { PanneauMission } from './mission/PanneauMission';
import '../styles/jeu.css';

/* La page du jeu : un bandeau de titre compact, l’écran du jeu, le panneau de mission
   et, sur mobile, le clavier virtuel. */
export default function Jeu() {
  usePage(
    'Curseur · jouer à Vimopolis',
    'Un RPG néon pour apprendre Vim en jouant : Petit-Octet et le District Insertion, jouables dans le navigateur.'
  );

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
  }, []);

  useJeu();
  const zone = Math.max(
    0,
    ZONES.findIndex(z => z.id === JEU.zone)
  );

  return (
    <div className={'p-jeu' + (UI.clavier.ouvert ? ' clavier-ouvert' : '')}>
      <Nav variante="jeu" />
      <main className="page seul-jeu">
        <header className="titre-jeu">
          <h1>
            Curseur<span className="bloc" aria-hidden="true"></span>
          </h1>
          <p>{pret ? `Zone ${zone + 1} : ${ZONES[zone].nom}` : 'Zone 1 : Petit-Octet'}</p>
          <Link to="/concept/">Découvrir le concept&nbsp;→</Link>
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
