import { useEffect, useRef, useState } from 'react';
import { JEU } from '../../../logique';
import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { useImage } from '../../rendu/boucle';
import { ajusterToiles, tailleDeLaVille } from '../../rendu/toiles';
import { invaliderDecor } from '../../rendu/decor';
import { dessinerVille, dessinerPersonnages } from '../../rendu/ville';
import { CalqueSvg } from '../../svg/CalqueSvg';
import { Dialogue } from './Dialogue';
import { Combat } from '../combat/Combat';
import { Simulateur } from '../simulateur/Simulateur';
import { Accueil } from '../accueil/Accueil';
import { MenuZones } from '../zones/MenuZones';

/* La scène : la ville en trois couches (canvas, personnages en SVG, canvas), et les calques par-dessus :
   dialogue, combat, simulateur, accueil, menu des zones. */
export function Scene() {
  useJeu();
  const scene = useRef<HTMLDivElement>(null),
    bas = useRef<HTMLCanvasElement>(null),
    dessus = useRef<HTMLCanvasElement>(null),
    simulateur = useRef<HTMLCanvasElement>(null);
  const [taille, setTaille] = useState({ l: 0, h: 0, t: 0 });

  /* Les toiles suivent la largeur de la scène, et en plein écran sa hauteur, que fixe la mise en page
     (avec un temps de répit pendant le redimensionnement). Hors plein écran, la hauteur de la scène vient
     de son contenu : elle n’entre pas en compte, sinon les toiles se courraient après. */
  useEffect(() => {
    let dejaRegle = '';
    const regler = () => {
      const s = scene.current;
      if (!s) return;
      const l = s.clientWidth,
        h = UI.pleinEcran ? s.clientHeight : 0;
      if (l + 'x' + h === dejaRegle) return;
      dejaRegle = l + 'x' + h;
      ajusterToiles(l, h, bas.current!, dessus.current!, simulateur.current);
      setTaille({ ...tailleDeLaVille(), t: Date.now() });
    };
    regler();

    let attente = 0;
    const surTaille = () => {
      clearTimeout(attente);
      attente = window.setTimeout(regler, 120);
    };
    addEventListener('resize', surTaille);
    /* Le clavier qui s’ouvre ou le plein écran changent la place de la scène sans changer la fenêtre. */
    const observateur = typeof ResizeObserver === 'function' ? new ResizeObserver(surTaille) : null;
    observateur?.observe(scene.current!);

    /* Les lettres gravées et le « ~ » attendent la police du jeu. */
    document.fonts?.ready.then(invaliderDecor);

    return () => {
      removeEventListener('resize', surTaille);
      observateur?.disconnect();
      clearTimeout(attente);
    };
  }, []);

  useImage(dessinerVille, 0);

  const calqueOuvert = JEU.mode === 'combat' || JEU.mode === 'enigme' || UI.menu.ouvert || !!UI.accueil.vue;
  return (
    <div className={'scene' + (calqueOuvert ? ' calque-ouvert' : '')} id="scene" ref={scene}>
      <div className="monde" style={{ width: taille.l || undefined, height: taille.h || undefined }}>
        <canvas ref={bas}></canvas>
        {taille.l > 0 && (
          <CalqueSvg dessiner={dessinerPersonnages} largeur={taille.l} hauteur={taille.h} ordre={1} />
        )}
        <canvas ref={dessus}></canvas>
      </div>
      <Dialogue />
      <Combat />
      <Simulateur toile={simulateur} />
      <Accueil />
      <MenuZones />
    </div>
  );
}
