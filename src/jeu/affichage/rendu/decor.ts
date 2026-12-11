/* Le décor fixe de la ville, peint une fois sur une toile cachée, puis recopié à chaque image.
   On le repeint quand il change : autre zone, autre taille de case, dalle écrite, sas ouvert. */

import { DPR, tailleCase } from './toiles';
import { dessinerLogoPuntatore, dessinerTuile } from '../../assets/ville/tuiles';
import { HAUTEUR_CARTE, JEU, LARGEUR_CARTE, zoneCourante } from '../../logique';

export const toileDecor = typeof document === 'undefined' ? null! : document.createElement('canvas');
let cleDecor = '';

export const invaliderDecor = () => {
  cleDecor = '';
};

export function dessinerDecor() {
  const bctx = toileDecor.getContext('2d')!;
  const cle =
    tailleCase +
    '|' +
    JEU.zone +
    '|' +
    JEU.M.map(l => l.join('')).join('') +
    '|' +
    JSON.stringify(JEU.lettres) +
    '|' +
    zoneCourante().sasFerme();
  if (cle === cleDecor) return;
  cleDecor = cle;
  toileDecor.width = LARGEUR_CARTE * tailleCase * DPR;
  toileDecor.height = HAUTEUR_CARTE * tailleCase * DPR;
  bctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  bctx.clearRect(0, 0, LARGEUR_CARTE * tailleCase, HAUTEUR_CARTE * tailleCase);
  for (let r = 0; r < HAUTEUR_CARTE; r++)
    for (let c = 0; c < LARGEUR_CARTE; c++) dessinerTuile(bctx, JEU.M[r][c], r, c, tailleCase);
  const [lx, ly] = zoneCourante().logo;
  dessinerLogoPuntatore(bctx, lx * tailleCase, ly * tailleCase, tailleCase * 1.15);
}
