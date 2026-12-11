import { quete } from '../../../logique';
import { useJeu } from '../../etat/abonnement';
import { Texte } from '../Texte';
import { Grimoire } from './Grimoire';
import { Controles } from './Controles';

/* Le panneau à côté de l’écran : la mission, les routines installées, les contrôles. */
export function PanneauMission() {
  useJeu();
  return (
    <aside className="cote">
      <div className="carte-info">
        <h3>Mission</h3>
        <p className="quete">
          <Texte t={quete()} />
        </p>
      </div>
      <div className="carte-info">
        <h3>Routines installées</h3>
        <Grimoire />
      </div>
      <div className="carte-info">
        <h3>Contrôles</h3>
        <Controles />
      </div>
    </aside>
  );
}
