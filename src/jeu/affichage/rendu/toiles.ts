/* Les toiles de la ville : un canvas en dessous des personnages, un au-dessus.
   Hors plein écran, la vue a les proportions de la carte et la taille d’une case suit la largeur de la scène.
   En plein écran, la vue prend toute la scène : la hauteur fixe la case, un peu plus grande, et la largeur
   montre autant de colonnes qu’il y a de place (la caméra fait défiler le reste). ajusterToiles() redimensionne tout. */

import { ZOOM, camera, positionAffichee } from './camera';
import { invaliderDecor } from './decor';
import { effetsEnCours } from './effets';
import { oublierMotifLointain } from './parallaxe';
import { HAUTEUR_CARTE, LARGEUR_CARTE } from '../../logique';

/* Densité de pixels, plafonnée à 2 : au-delà, le coût grimpe sans gain visible. */
export const DPR = typeof devicePixelRatio === 'number' ? Math.min(2, devicePixelRatio || 1) : 1;

/* Côté d’une case, en pixels CSS : dans la ville, et dans le Simulateur de bond. */
export let tailleCase = 24;
export let tailleCaseSimulateur = 28;

/* La vue : la taille des toiles, en pixels CSS. Hors plein écran, c’est celle de la carte. */
export const vue = { l: 0, h: 0 };

/* En plein écran : les cases sont 25 % plus grandes que s’il fallait montrer toute la hauteur de la carte
   (on y voit mieux, la caméra suit Cursy), et la vue garde au moins 16 colonnes sur un écran étroit. */
const RAPPROCHE_PLEIN_ECRAN = 1.25;
const COLONNES_MIN = 16;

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
  if (hauteur > 0) {
    /* Plein écran. La hauteur peut manquer (un téléphone couché, clavier ouvert) : les cases descendent
       alors sous le minimum habituel. La vue ne dépasse jamais la carte entière. */
    tailleCase = Math.max(
      6,
      Math.min(
        40,
        Math.floor((hauteur * RAPPROCHE_PLEIN_ECRAN) / HAUTEUR_CARTE),
        Math.floor(W / (COLONNES_MIN * ZOOM))
      )
    );
    vue.l = Math.min(W, Math.floor(LARGEUR_CARTE * tailleCase * ZOOM));
    vue.h = Math.min(hauteur, Math.floor(HAUTEUR_CARTE * tailleCase * ZOOM));
  } else {
    tailleCase = Math.max(11, Math.min(32, Math.floor(W / LARGEUR_CARTE)));
    vue.l = LARGEUR_CARTE * tailleCase;
    vue.h = HAUTEUR_CARTE * tailleCase;
  }
  for (const cv of [bas, dessus]) dimensionner(cv, vue.l, vue.h);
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

export const tailleDeLaVille = () => ({ l: vue.l, h: vue.h });
