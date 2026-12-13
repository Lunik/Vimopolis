import { useId, useState } from 'react';
import { flushSync } from 'react-dom';
import { SvgCtx, type Noeud } from './SvgCtx';
import { rendreNoeuds } from './noeuds';
import { useImage } from '../rendu/boucle';

/* Un calque SVG redessiné à chaque image par une fonction de dessin au format canvas (voir SvgCtx).
   Il se pose sur un canvas de même taille : la ville, le combat ou le simulateur. */
export function CalqueSvg({
  dessiner,
  largeur,
  hauteur,
  ordre = 1,
  actif = true,
  className
}: {
  dessiner: (g: SvgCtx, now: number) => void;
  largeur: number;
  hauteur: number;
  ordre?: number;
  actif?: boolean;
  className?: string;
}) {
  const prefixe = useId().replace(/:/g, '') + '-';
  const [n, setN] = useState<{ defs: Noeud[]; sortie: Noeud[] }>({ defs: [], sortie: [] });
  useImage(
    now => {
      /* La zone des lueurs couvre tout le calque, avec une marge : sans elle, le filtre s’arrêtait à 300 pixels
         du coin, et ce qui brillait plus loin (glitchs, alliés, Cursy) perdait sa couche lumineuse. */
      const g = new SvgCtx(prefixe, undefined, [-64, -64, largeur + 128, hauteur + 128]);
      dessiner(g, now);
      /* Synchrone : le calque suit la caméra dans la même image que le canvas. */
      flushSync(() => setN({ defs: g.defs, sortie: g.sortie }));
    },
    ordre,
    actif
  );
  return (
    <svg
      className={className}
      width={largeur}
      height={hauteur}
      viewBox={`0 0 ${largeur} ${hauteur}`}
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <defs>{rendreNoeuds(n.defs, 'd')}</defs>
      {rendreNoeuds(n.sortie)}
    </svg>
  );
}
