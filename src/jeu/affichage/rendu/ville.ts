/* La ville, image par image.
   Canvas du bas : fond lointain, décor, tuiles animées, traînée de bond.
   Calque SVG (dessinerPersonnages) : glitchs, alliés, Cursy.
   Canvas du haut : bulles, effets, premier plan (poussière, drones, vignette), implant relatif. */

import { RM } from '../../../commun/mouvement';
import { dessinerBulles } from './bulles';
import { ZOOM, bond, camera, positionAffichee, suivreCursy } from './camera';
import { dessinerDecor } from './decor';
import { dessinerEffets } from './effets';
import { dessinerNumerosRelatifs } from './numeros-relatifs';
import { dessinerPlanLointain, dessinerPremierPlan } from './parallaxe';
import { dessinerVisuel } from './visuel';
import { ctxBas, ctxHaut, tailleCase, vue } from './toiles';
import { scene } from '../../assets/personnages/scene';
import { dessinerCursy } from '../../assets/ville/cursy';
import { TAILLE_GLITCHS, dessinerGlitch } from '../../assets/ville/glitchs';
import { COULEURS_VILLE } from '../../assets/ville/palette';
import { dessinerTuileAnimee } from '../../assets/ville/tuiles-animees';
import { HAUTEUR_CARTE, JEU, LARGEUR_CARTE, glitchs, pnjs } from '../../logique';
import { toileDecor } from './decor';

export function dessinerVille(now: number) {
  if (!ctxBas) return;
  dessinerDecor();
  suivreCursy();

  /* VW, VH : la carte, dans son repère ; L, H : la vue (les toiles). */
  const T = tailleCase,
    VW = LARGEUR_CARTE * T,
    VH = HAUTEUR_CARTE * T,
    L = vue.l,
    H = vue.h;

  /* Le canvas du bas */
  const g = ctxBas;
  g.fillStyle = COULEURS_VILLE.void;
  g.fillRect(0, 0, L, H);
  dessinerPlanLointain(L, H);

  g.save();
  g.scale(ZOOM, ZOOM);
  g.translate(-camera.x, -camera.y);
  g.drawImage(toileDecor, 0, 0, VW, VH);
  for (let r = 0; r < HAUTEUR_CARTE; r++)
    for (let c = 0; c < LARGEUR_CARTE; c++) {
      const t = JEU.M[r][c];
      if ('~oPSB'.includes(t)) dessinerTuileAnimee(g, t, r, c, now, T);
    }

  if (bond.enCours && !RM) dessinerTrainee(g);
  g.restore();

  /* Le canvas du haut */
  const h = ctxHaut;
  h.clearRect(0, 0, L, H);
  h.save();
  h.scale(ZOOM, ZOOM);
  h.translate(-camera.x, -camera.y);
  dessinerVisuel(h, T, now);
  dessinerBulles(h, now);
  dessinerEffets(h, T, false, now);
  h.restore();

  dessinerPremierPlan(h, now, L, H);
  if (JEU.cap.has('rel')) dessinerNumerosRelatifs(h, H);
}

/* Pendant un bond, trois silhouettes de Cursy de plus en plus pâles, derrière lui. */
function dessinerTrainee(g: CanvasRenderingContext2D) {
  const T = tailleCase,
    tx = (JEU.c + 0.5) * T,
    ty = (JEU.r + 0.5) * T,
    px = bond.depuisX,
    py = bond.depuisY;
  g.fillStyle = COULEURS_VILLE.cyan;
  for (let i = 1; i <= 3; i++) {
    g.globalAlpha = 0.12 * (4 - i);
    const k = i * 0.12;
    g.fillRect(px - (tx - px) * k - T * 0.2, py - (ty - py) * k - T * 0.3, T * 0.4, T * 0.6);
  }

  g.globalAlpha = 1;
}

/* Le calque SVG des personnages, dans le même repère que la ville (zoom et caméra). */
export function dessinerPersonnages(g: any, now: number) {
  const T = tailleCase;
  g.scale(ZOOM, ZOOM);
  g.translate(-camera.x, -camera.y);

  for (const m of glitchs())
    if (JEU.vivants[m.id])
      dessinerGlitch(g, (m.c + 0.5) * T, (m.r + 0.5) * T, T * TAILLE_GLITCHS[m.id], now, m.c, m.id);

  /* Chaque allié respire et cligne à son rythme : la phase dépend de sa colonne. */
  for (const p of pnjs()) {
    const x = (p.c + 0.5) * T,
      y = (p.r + 0.5) * T;
    g.save();
    g.translate(x - T / 2, y - T / 2);
    g.scale(T / 100, T / 100);
    scene(g, p.genre, { t: now, mini: true, k: T / 100, phase: x / 37, decalCligne: x });
    g.restore();
  }

  /* Au Quartier Visuel, Néko-chan est la tête de sélection : elle flotte sur la case visée, toits compris. */
  if (JEU.mode === 'monde' && JEU.vis) {
    const x = (JEU.vis.c + 0.5) * T,
      y = (JEU.vis.r + 0.5) * T;
    g.save();
    g.translate(x - T / 2, y - T / 2 - T * 0.12);
    g.scale(T / 100, T / 100);
    scene(g, 'neko', { t: now, mini: true, k: T / 100, phase: x / 37, decalCligne: x });
    g.restore();
  }

  /* Pendant un bond, Cursy décolle un peu. */
  const saut = bond.enCours ? Math.min(T, bond.distance * 0.3) : 0;
  dessinerCursy(g, positionAffichee.x, positionAffichee.y - saut, T, now, !!JEU.ins);
}
