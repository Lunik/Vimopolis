import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { aideMenu } from '../../etat/menu-zones';
import { Texte } from '../Texte';
import { Bilan } from './Bilan';
import { ListeZones } from './ListeZones';
import { PanneauSauvegarde } from './PanneauSauvegarde';
import { useCopie } from './useCopie';
import { Trans, useTranslation } from 'react-i18next';

/* Le menu des zones : le bilan de la zone terminée, la liste des zones, et le sous-menu Sauvegarde.
   Les classes enchainer (bilan seul) et sauve (sauvegarde seule) choisissent, en CSS, ce qui s’affiche. */
export function MenuZones() {
  const { t } = useTranslation();
  useJeu();
  const m = UI.menu;
  const [etiquetteScore, copierScore] = useCopie(t('interface.zones.menuZones.MenuZones.1'));

  return (
    <div
      className={'calque zones' + (m.suite !== null ? ' enchainer' : '') + (m.sauve ? ' sauve' : '')}
      id="zones"
      hidden={!m.ouvert}
    >
      <div className="zn-haut">
        <b>
          {t(
            m.sauve
              ? 'interface.zones.panneauSauvegarde.PanneauSauvegarde.2'
              : 'interface.zones.menuZones.MenuZones.2'
          )}
        </b>
        <span className="zn-aide">
          <Texte t={aideMenu()} />
        </span>
      </div>

      {m.bilan && <Bilan etiqScore={etiquetteScore} copierScore={copierScore} />}
      <ListeZones />
      <PanneauSauvegarde />

      <p className="zn-regle">
        <Trans
          i18nKey="interface.zones.menuZones.MenuZones.3"
          components={{ span: <span className="et argent" />, span2: <span className="et or" /> }}
        />
      </p>
    </div>
  );
}
