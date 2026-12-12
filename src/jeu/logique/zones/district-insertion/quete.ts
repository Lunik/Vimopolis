/* La mission en cours au District Insertion, ses indices sur les lignes vides, et le nom des lieux. */

import { JEU } from '../../etat';
import { estVide } from '../../ville/insertion';
import { passerelleEcrite } from './carte';
import { texte } from '../../i18n';

export function queteDistrictInsertion() {
  if (JEU.fin) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.1');
  if (JEU.ins) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.2');
  if (!JEU.cap.has('ia')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.3');
  if (!passerelleEcrite('quai')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.4');
  if (JEU.vivants.i1) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.5');
  if (!JEU.vus.has('ping2')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.6');
  if (!passerelleEcrite('ping')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.7');
  if (JEU.M[6][24] === 'o') return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.8');
  if (JEU.vivants.i2) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.9');
  if (!passerelleEcrite('place')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.10');
  if (!JEU.cap.has('o')) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.11');
  if (!passerelleEcrite('taniere'))
    return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.12');
  if (JEU.vivants.boucle) return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.13');
  return texte('jeu.zones.districtInsertion.quete.queteDistrictInsertion.14');
}

export function indiceDistrictInsertion() {
  if (JEU.ins) return '';
  const r = JEU.r,
    c = JEU.c;
  if (estVide(r, c + 1))
    return JEU.cap.has('ia')
      ? texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.1')
      : texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.2');
  if (estVide(r, c - 1))
    return JEU.cap.has('ia')
      ? texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.3')
      : texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.4');
  if (estVide(r + 1, c))
    return JEU.cap.has('o')
      ? texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.5')
      : texte('jeu.zones.districtInsertion.quete.indiceDistrictInsertion.6');
  return '';
}

export function lieuDistrictInsertion() {
  if (JEU.r >= 10) return texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.1');
  if (JEU.r >= 8) return texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.2');
  if (JEU.r === 7)
    return JEU.c >= 9
      ? texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.3')
      : texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.4');
  return JEU.c <= 5
    ? texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.5')
    : texte('jeu.zones.districtInsertion.quete.lieuDistrictInsertion.6');
}
