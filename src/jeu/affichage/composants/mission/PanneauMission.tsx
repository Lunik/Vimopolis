import { quete } from '../../../logique';
import { useJeu } from '../../etat/abonnement';
import { Texte } from '../Texte';
import { Grimoire } from './Grimoire';
import { Controles } from './Controles';
import { useTranslation } from 'react-i18next';

/* Le panneau à côté de l’écran : la mission, les routines installées, les contrôles. */
export function PanneauMission() {
  const { t } = useTranslation();
  useJeu();
  return (
    <aside className="cote">
      <div className="carte-info">
        <h3>{t('interface.mission.panneauMission.PanneauMission.1')}</h3>
        <p className="quete">
          <Texte t={quete()} />
        </p>
      </div>
      <div className="carte-info">
        <h3>{t('interface.mission.panneauMission.PanneauMission.2')}</h3>
        <Grimoire />
      </div>
      <div className="carte-info">
        <h3>{t('interface.mission.panneauMission.PanneauMission.3')}</h3>
        <Controles />
      </div>
    </aside>
  );
}
