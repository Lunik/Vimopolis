import { useEffect, useRef } from 'react';

/* Une seule boucle d’animation pour tout le jeu : la ville d’abord (elle déplace la caméra),
   puis les calques qui en dépendent. ordre fixe l’ordre d’appel dans une même image. */
type Rappel = { f: (now: number) => void; ordre: number };
const rappels = new Set<Rappel>();
let enCours = 0;
function image(now: number) {
  /* Un dessin qui échoue ne doit pas arrêter la boucle : on l'isole, on le signale, et l'image suivante a lieu. */
  for (const r of [...rappels].sort((a, b) => a.ordre - b.ordre)) {
    if (!rappels.has(r)) continue;
    try {
      r.f(now);
    } catch (e) {
      console.error(e);
    }
  }

  enCours = rappels.size ? requestAnimationFrame(image) : 0;
}
export function useImage(f: (now: number) => void, ordre = 1, actif = true) {
  const ref = useRef(f);
  ref.current = f;
  useEffect(() => {
    if (!actif) return;
    const r: Rappel = { f: now => ref.current(now), ordre };
    rappels.add(r);
    if (!enCours) enCours = requestAnimationFrame(image);
    return () => {
      rappels.delete(r);
    };
  }, [ordre, actif]);
}
