import { quete } from '../../../logique';
import { useJeu } from '../../etat/abonnement';
import { Texte } from '../Texte';
import { Grimoire } from './Grimoire';
import { Controles } from './Controles';
import { useTranslation } from 'react-i18next';

/* La quête finit souvent par ses touches entre parenthèses : « Retrouver Katia ({K}) ». Collées au titre, elles
   le coupaient mal ; on les sort sur une ligne à part. */
const TOUCHES_EN_FIN = /\s*\(([^()]*\{[^()]*)\)\s*$/;

/* Le panneau à côté de l’écran : la mission, les routines installées, les contrôles. */
export function PanneauMission() {
  const { t } = useTranslation();
  useJeu();
  const q = quete(),
    m = q.match(TOUCHES_EN_FIN),
    titre = m ? q.slice(0, m.index) : q,
    touches = m?.[1];
  return (
    <aside className="cote">
      <div className="carte-info">
        <h3>{t('interface.mission.panneauMission.PanneauMission.1')}</h3>
        <p className="quete">
          <Texte t={titre} />
        </p>
        {touches ? (
          <p className="quete-touches">
            <Texte t={touches} />
          </p>
        ) : null}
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
