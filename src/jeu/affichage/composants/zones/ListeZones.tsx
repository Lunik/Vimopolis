import { useEffect, useRef } from 'react';
import { ZONES } from '../../../logique';
import { UI } from '../../etat/interface';
import { jouerZone, pointerZone } from '../../etat/menu-zones';
import { ZONES_SAUVEES } from '../../etat/sauvegarde';
import { Texte } from '../Texte';
import { Etoiles } from './Etoiles';
import { Trans, useTranslation } from 'react-i18next';

/* La liste des zones : numéro, nom, notions, record et étoiles, et le bouton pour (re)jouer. */
export function ListeZones() {
  const { t } = useTranslation();
  const m = UI.menu,
    liste = useRef<HTMLOListElement>(null);

  /* La zone choisie au clavier reste visible. */
  useEffect(() => {
    liste.current?.querySelector('li.choisie')?.scrollIntoView({ block: 'nearest' });
  }, [m.i, m.ouvert]);

  return (
    <ol className="zn-liste" ref={liste}>
      {ZONES.map((z, i) => {
        const sauvee = ZONES_SAUVEES[z.id];
        return (
          <li
            key={z.id}
            className={`${z.jouable ? '' : 'verrou'} ${i === m.i ? 'choisie' : ''}`}
            onMouseDown={() => pointerZone(i)}
          >
            <span className="zn-num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <div className="zn-nom">{z.nom}</div>
              <div className="zn-notions">
                <Texte t={z.notions} />
              </div>
              {z.jouable && (
                <div className="zn-record">
                  {sauvee ? (
                    <Trans
                      i18nKey="interface.zones.listeZones.record"
                      values={{ record: sauvee.record, seuil: z.seuil }}
                      components={{ b: <b />, span: <span /> }}
                    />
                  ) : (
                    <span>{t('interface.zones.listeZones.ListeZones.4', { seuil: z.seuil })}</span>
                  )}
                </div>
              )}
            </div>
            <div className="zn-droite">
              <Etoiles id={z.id} record={sauvee ? sauvee.record : 0} />
              {z.jouable ? (
                <button type="button" onClick={() => jouerZone(i)}>
                  {t(sauvee ? 'interface.zones.listeZones.rejouer' : 'interface.zones.listeZones.jouer')}
                </button>
              ) : (
                <span className="bientot">{t('interface.zones.listeZones.ListeZones.5')}</span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
