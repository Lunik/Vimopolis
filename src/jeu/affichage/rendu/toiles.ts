/* Les toiles de la ville : un canvas en dessous des personnages, un au-dessus.
   La taille d’une case suit la largeur de la scène, et en plein écran sa hauteur aussi ; ajusterToiles() redimensionne tout. */

import { camera, positionAffichee } from './camera';
import { invaliderDecor } from './decor';
import { effetsEnCours } from './effets';
import { oublierMotifLointain } from './parallaxe';
import { HAUTEUR_CARTE, LARGEUR_CARTE } from '../../logique';

/* Densité de pixels, plafonnée à 2 : au-delà, le coût grimpe sans gain visible. */
export const DPR = typeof devicePixelRatio === 'number' ? Math.min(2, devicePixelRatio || 1) : 1;

/* Côté d’une case, en pixels CSS : dans la ville, et dans le Simulateur de bond. */
export let tailleCase = 24;
export let tailleCaseSimulateur = 28;

export let ctxBas: CanvasRenderingContext2D;
export let ctxHaut: CanvasRenderingContext2D;

export function ajusterToiles(
  largeur: number,
  hauteur: number,
  bas: HTMLCanvasElement,
  dessus: HTMLCanvasElement,
  simulateur: HTMLCanvasElement | null
) {
  const W = largeur || 640;
  /* En plein écran, la hauteur peut manquer (un téléphone couché, clavier ouvert) : les cases descendent
     alors sous le minimum habituel plutôt que de couper la carte. */
  const parHauteur = hauteur > 0 ? Math.floor(hauteur / HAUTEUR_CARTE) : Infinity;
  tailleCase = Math.max(hauteur > 0 ? 6 : 11, Math.min(32, Math.floor(W / LARGEUR_CARTE), parHauteur));
  for (const cv of [bas, dessus]) dimensionner(cv, LARGEUR_CARTE * tailleCase, HAUTEUR_CARTE * tailleCase);
  ctxBas = bas.getContext('2d')!;
  ctxHaut = dessus.getContext('2d')!;

  /* Le simulateur : vingt cases de large, trois de haut. */
  tailleCaseSimulateur = Math.max(12, Math.floor(Math.min(W - 32, 640) / 20));
  if (simulateur) dimensionner(simulateur, 20 * tailleCaseSimulateur, 3 * tailleCaseSimulateur);

  invaliderDecor();
  oublierMotifLointain();
  camera.x = -1;
  positionAffichee.x = 0;
  positionAffichee.ex = 0;
}

/* Donne à une toile sa taille CSS, et autant de pixels que l’écran en affiche. */
function dimensionner(cv: HTMLCanvasElement, largeur: number, hauteur: number) {
  cv.width = largeur * DPR;
  cv.height = hauteur * DPR;
  cv.style.width = largeur + 'px';
  cv.style.height = hauteur + 'px';
  cv.getContext('2d')!.setTransform(DPR, 0, 0, DPR, 0, 0);
}

/* Repart de zéro : nouvelle zone, nouvelle caméra, plus d’effets en cours. */
export function oublierAffichage() {
  positionAffichee.x = 0;
  positionAffichee.ex = 0;
  camera.x = -1;
  effetsEnCours.length = 0;
  invaliderDecor();
}

export const tailleDeLaVille = () => ({ l: LARGEUR_CARTE * tailleCase, h: HAUTEUR_CARTE * tailleCase });
