import type { RefObject } from 'react';
import { JEU, SIMULATEUR_CLES, SIMULATEUR_OBJECTIF } from '../../../logique';
import { useJeu } from '../../etat/abonnement';
import { useImage } from '../../rendu/boucle';
import { dessinerSimulateur, dessinerCursyDuSimulateur } from '../../rendu/simulateur';
import { CalqueSvg } from '../../svg/CalqueSvg';
import { Texte } from '../Texte';

/* Le Simulateur de bond : trois rangées de plateformes, deux clés, une sortie.
   Sa toile est créée par la scène, qui la dimensionne avec celles de la ville. */
export function Simulateur({ toile }: { toile: RefObject<HTMLCanvasElement | null> }) {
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
        <b>Simulateur de bond</b>
        {e && (
          <span className="hud">
            <span>
              Clés{' '}
              <b>
                {e.perles.size}/{SIMULATEUR_CLES.length}
              </b>
            </span>
            <span>
              Bonds <b>{e.coups}</b> sur {SIMULATEUR_OBJECTIF}
            </span>
            <span>
              Chutes <b>{e.plongeons}/3</b>
            </span>
          </span>
        )}
      </div>
      <p
        className="lecon"
        style={{ fontFamily: 'var(--police-texte)', fontSize: 14, color: 'var(--terminal-attenue)' }}
        id="en-lecon"
      >
        Récupérez les deux clés, puis atteignez la sortie. Ici, <kbd>w</kbd> saute à la plateforme suivante,{' '}
        <kbd>b</kbd> revient, <kbd>e</kbd> file au bout de la plateforme. Le cyan et le violet sont deux
        sortes de mots. Tapez <kbd>:</kbd>
        <kbd>q</kbd> puis <kbd>Entrée</kbd> pour sortir.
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
