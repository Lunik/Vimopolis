/* La mission en cours au Quartier Visuel, ses indices, et le nom des lieux. */

import { JEU } from '../../etat';
import { cadreIntact } from '../../ville/carte';
import { estVide } from '../../ville/insertion';
import {
  BORD_DE_LA_FAILLE,
  PIED_DE_L_ECHELLE,
  RUE_TRANSVERSALE,
  enseignesAllumees,
  failleCouverte,
  rangeeAlignee
} from './carte';
import { texte } from '../../i18n';

const Q = 'jeu.zones.quartierVisuel.quete.';
const I = 'jeu.zones.quartierVisuel.indice.';
const L = 'jeu.zones.quartierVisuel.lieu.';

export function queteQuartierVisuel() {
  if (JEU.fin) return texte(Q + 'fin');
  if (JEU.ins) return texte(JEU.ins.bloc ? Q + 'bloc' : Q + 'insertion');
  if (JEU.vis) return texte(Q + 'visuel');
  if (JEU.op) return texte(Q + 'operateur');
  if (!JEU.cap.has('v')) return texte(Q + 'rootDepart');
  if (!JEU.cap.has('~')) return texte(Q + 'katia');
  if (enseignesAllumees()) return texte(Q + 'enseignes');
  if (JEU.vivants.v1) return texte(Q + 'inverti');
  if (!JEU.cap.has('V')) return texte(Q + 'ping');
  if (!rangeeAlignee()) return texte(Q + 'rangee');
  if (JEU.vivants.v2) return texte(Q + 'decaleur');
  if (!JEU.cap.has('b')) return texte(Q + 'root');
  if (cadreIntact('chantier')) return texte(Q + 'cadre');
  if (JEU.vivants.v3) return texte(Q + 'colonne');
  if (!failleCouverte()) return texte(JEU.regBloc ? Q + 'faille' : Q + 'pan');
  if (JEU.vivants.golem) return texte(Q + 'golem');
  return texte(Q + 'sas');
}

export function indiceQuartierVisuel() {
  if (JEU.ins || JEU.vis) return '';
  const r = JEU.r,
    c = JEU.c,
    t = JEU.M[r][c];
  if (t === 'B') return texte(I + 'panneau');
  if (t === 'G')
    return texte(
      I + (!JEU.cap.has('v') ? 'enseigneSansV' : !JEU.cap.has('~') ? 'enseigneSansTilde' : 'enseigne')
    );
  if (r === RUE_TRANSVERSALE.r - 1 && c === RUE_TRANSVERSALE.c && !rangeeAlignee())
    return JEU.cap.has('V') ? texte(I + 'rangee') : texte(I + 'rangeeSansV');
  if (r === BORD_DE_LA_FAILLE.r && c === BORD_DE_LA_FAILLE.c && !failleCouverte())
    return texte(JEU.regBloc ? I + 'failleRegistre' : I + 'faille');
  if (r === PIED_DE_L_ECHELLE.r && c === PIED_DE_L_ECHELLE.c && estVide(r - 1, c))
    return texte(JEU.cap.has('bI') ? I + 'echelle' : I + 'echelleSansBloc');
  /* Devant le cadre du Chantier. */
  if (cadreIntact('chantier') && r >= 2 && r <= 6 && c >= 20 && c <= 24)
    return texte(JEU.cap.has('b') ? I + 'cadre' : I + 'cadreSansBloc');
  if (estVide(r, c + 1)) return texte(I + 'videEst');
  if (estVide(r, c - 1)) return texte(I + 'videOuest');
  return '';
}

export function lieuQuartierVisuel() {
  const r = JEU.r,
    c = JEU.c,
    lieu = (k: string) => texte(L + k);
  if (r === 1 && c >= 18) return lieu('belvedere');
  if (r <= 4 && c <= 7) return lieu('cour');
  if (r <= 6 && c >= 18) return lieu('chantier');
  if (r <= 6) return lieu('avenueNord');
  if (r === 7) return lieu('avenue');
  if (c <= 7) return r >= 11 ? lieu('monteCharge') : lieu('galeries');
  if (r >= 11 && c <= 16) return lieu('avenueSud');
  if (r >= 11) return lieu('grandEcran');
  return lieu('avenue');
}
