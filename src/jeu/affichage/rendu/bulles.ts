/* Les bulles au-dessus de la ville : « ! » sur un allié qui a quelque chose à dire,
   et, sur Cursy immobile, la touche utile ici : {K} pour agir, {x} sur un bloc, {a} {i} {o} au bord du vide. */

import { RM } from '../../../commun/mouvement';
import { positionAffichee } from './camera';
import { tailleCase } from './toiles';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import { JEU, Pnj, pnjEn, pnjs, zoneCourante } from '../../logique';
import { dessinerBulle } from '../../assets/ville/bulle';

export function dessinerBulles(g: CanvasRenderingContext2D, now: number) {
  const T = tailleCase,
    ambre = COULEURS_VILLE.amber;

  /* Le « ! » reste affiché et flotte doucement : clignotant, il disparaissait une image sur deux. */
  for (const p of pnjs())
    if (aQuelqueChoseADire(p)) {
      const flotte = RM ? 0 : Math.sin(now / 380 + p.c) * T * 0.07;
      dessinerBulle(g, (p.c + 0.5) * T, p.r * T - T * 0.3 + flotte, '!', ambre, T);
    }

  const { x, y } = positionAffichee,
    sousCursy = JEU.M[JEU.r][JEU.c],
    immobile = Math.abs(x - (JEU.c + 0.5) * T) + Math.abs(y - (JEU.r + 0.5) * T) < 1;
  if (JEU.mode !== 'monde' || !immobile) return;

  const bulleCursy = (touche: string, couleur: string) =>
    dessinerBulle(g, x + T * 0.5, y - T * 0.62, touche, couleur, T);
  if (pnjEn(JEU.r, JEU.c) || 'PSEDB'.includes(sousCursy)) bulleCursy('K', ambre);
  if (sousCursy === 'o' && JEU.cap.has('x')) bulleCursy('x', ambre);
  if (sousCursy === '=' && JEU.cap.has('d')) bulleCursy('d', ambre);
  if (sousCursy === 'C' && JEU.cap.has('c')) bulleCursy('c', ambre);

  if (!JEU.ins && zoneCourante().insertion && !pnjEn(JEU.r, JEU.c) && !'PEo=C'.includes(sousCursy)) {
    const vide = (r: number, c: number) => JEU.M[r]?.[c] === ' ';
    /* Au Marché, un registre plein se pose plutôt que de s’écrire. */
    const registre = zoneCourante().operateurs && JEU.reg.length > 0;
    /* Au-dessus de la faille, seule une dalle écrite tient : la bulle ne propose {p} que si le registre en porte. */
    const ecrite = JEU.reg.some(x => x.t === 'L'),
      poser = (r: number, c: number) => vide(r, c) || (ecrite && JEU.M[r]?.[c] === 'V');
    const touche =
      poser(JEU.r, JEU.c + 1) && registre && JEU.cap.has('y')
        ? 'p'
        : poser(JEU.r, JEU.c - 1) && registre && JEU.cap.has('P')
          ? 'P'
          : vide(JEU.r, JEU.c + 1) && JEU.cap.has('ia')
            ? 'a'
            : vide(JEU.r, JEU.c - 1) && JEU.cap.has('ia')
              ? 'i'
              : vide(JEU.r + 1, JEU.c) && JEU.cap.has('o')
                ? 'o'
                : '';
    if (touche) bulleCursy(touche, COULEURS_VILLE.lime);
  }
}

/* Un allié a-t-il quelque chose de nouveau à dire ? (Une routine à installer, une première rencontre.) */
export function aQuelqueChoseADire(p: Pnj) {
  if (p.id === 'katia2') return !JEU.cap.has('ia');
  if (p.id === 'katia3') return !JEU.cap.has('d');
  if (p.id === 'ping3') return !JEU.cap.has('.');
  if (p.id === 'ping2') return !JEU.cap.has('AI');
  if (p.id === 'doyenne') return !JEU.vus.has('doyenne');
  if (p.id === 'forge') return JEU.vus.has('doyenne') && !JEU.cap.has('x');
  if (p.id === 'passeur')
    return !JEU.vus.has('passeur') || (JEU.cap.has('w') && JEU.c < 14 && !JEU.vus.has('passeur2'));
  return false;
}
