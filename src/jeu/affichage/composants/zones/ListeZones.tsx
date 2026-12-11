import { useEffect, useRef } from 'react';
import { ZONES } from '../../../logique';
import { UI } from '../../etat/interface';
import { jouerZone, pointerZone } from '../../etat/menu-zones';
import { ZONES_SAUVEES } from '../../etat/sauvegarde';
import { Texte } from '../Texte';
import { Etoiles } from './Etoiles';

/* La liste des zones : numéro, nom, notions, record et étoiles, et le bouton pour (re)jouer. */
export function ListeZones() {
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
                    <>
                      Record : <b>{sauvee.record}</b> frappes <span>· minimum {z.min}</span>
                    </>
                  ) : (
                    <span>Pas encore terminée · minimum {z.min} frappes</span>
                  )}
                </div>
              )}
            </div>
            <div className="zn-droite">
              <Etoiles id={z.id} record={sauvee ? sauvee.record : 0} />
              {z.jouable ? (
                <button type="button" onClick={() => jouerZone(i)}>
                  {sauvee ? 'Rejouer' : 'Jouer'}
                </button>
              ) : (
                <span className="bientot">À venir</span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
