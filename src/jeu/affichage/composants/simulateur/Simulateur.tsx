import type { RefObject } from 'react';
import { JEU, SIMULATEUR_CLES, SIMULATEUR_OBJECTIF } from '../../../logique';
import { useJeu } from '../../etat/abonnement';
import { useImage } from '../../rendu/boucle';
import { dessinerSimulateur, dessinerCursyDuSimulateur } from '../../rendu/simulateur';
import { CalqueSvg } from '../../svg/CalqueSvg';
import { Texte } from '../Texte';
import { Trans, useTranslation } from 'react-i18next';

/* Le Simulateur de bond : trois rangées de plateformes, deux clés, une sortie.
   Sa toile est créée par la scène, qui la dimensionne avec celles de la ville. */
export function Simulateur({ toile }: { toile: RefObject<HTMLCanvasElement | null> }) {
  const { t } = useTranslation();
  useJeu();
  const e = JEU.mode === 'enigme' ? JEU.enig : null;
  useImage(
    now => {
      const g = toile.current?.getContext('2d');
      if (g) dessinerSimulateur(g, now);
    },
    2,
    !!e
  );
  const largeur = parseFloat(toile.current?.style.width || '0'),
    hauteur = parseFloat(toile.current?.style.height || '0');

  return (
    <div className="calque" id="enig" hidden={!e}>
      <div className="enig-haut">
        <b>{t('interface.simulateur.simulateur.Simulateur.1')}</b>
        {e && (
          <span className="hud">
            <span>
              <Trans
                i18nKey="interface.simulateur.simulateur.Simulateur.2"
                values={{ cles: e.perles.size, total: SIMULATEUR_CLES.length }}
                components={{ b: <b /> }}
              />
            </span>
            <span>
              <Trans
                i18nKey="interface.simulateur.simulateur.Simulateur.3"
                values={{ coups: e.coups, objectif: SIMULATEUR_OBJECTIF }}
                components={{ b: <b /> }}
              />
            </span>
            <span>
              <Trans
                i18nKey="interface.simulateur.simulateur.Simulateur.4"
                values={{ plongeons: e.plongeons }}
                components={{ b: <b /> }}
              />
            </span>
          </span>
        )}
      </div>
      <p
        className="lecon"
        style={{ fontFamily: 'var(--police-texte)', fontSize: 14, color: 'var(--terminal-attenue)' }}
        id="en-lecon"
      >
        <Trans i18nKey="interface.simulateur.simulateur.Simulateur.5" components={{ kbd: <kbd /> }} />
      </p>
      <div className="enig-scene">
        <div className="en-cadre" style={{ width: largeur || undefined, height: hauteur || undefined }}>
          <canvas id="en-cv" ref={toile}></canvas>
          {e && largeur > 0 && (
            <CalqueSvg dessiner={dessinerCursyDuSimulateur} largeur={largeur} hauteur={hauteur} ordre={3} />
          )}
        </div>
      </div>
      {e && (
        <p className={'cb-msg' + (e.ton ? ' ' + e.ton : '')}>
          <Texte t={e.msg} />
        </p>
      )}
    </div>
  );
}
