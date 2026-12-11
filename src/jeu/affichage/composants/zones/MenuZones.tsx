import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { aideMenu } from '../../etat/menu-zones';
import { Texte } from '../Texte';
import { Bilan } from './Bilan';
import { ListeZones } from './ListeZones';
import { PanneauSauvegarde } from './PanneauSauvegarde';
import { useCopie } from './useCopie';

/* Le menu des zones : le bilan de la zone terminée, la liste des zones, et le sous-menu Sauvegarde.
   Les classes enchainer (bilan seul) et sauve (sauvegarde seule) choisissent, en CSS, ce qui s’affiche. */
export function MenuZones() {
  useJeu();
  const m = UI.menu;
  const [etiquetteScore, copierScore] = useCopie('Copier mon score');

  return (
    <div
      className={'calque zones' + (m.suite !== null ? ' enchainer' : '') + (m.sauve ? ' sauve' : '')}
      id="zones"
      hidden={!m.ouvert}
    >
      <div className="zn-haut">
        <b>{m.sauve ? 'Sauvegarde' : 'Zones de Vimopolis'}</b>
        <span className="zn-aide">
          <Texte t={aideMenu()} />
        </span>
      </div>

      {m.bilan && <Bilan etiqScore={etiquetteScore} copierScore={copierScore} />}
      <ListeZones />
      <PanneauSauvegarde />

      <p className="zn-regle">
        <span className="et argent">★</span> argent&nbsp;: zone terminée. <span className="et or">★</span>{' '}
        or&nbsp;: terminée avec le minimum de frappes possible. Seules les frappes en ville, en combat et en
        simulation comptent&nbsp;; lire un dialogue est gratuit.
      </p>
    </div>
  );
}
