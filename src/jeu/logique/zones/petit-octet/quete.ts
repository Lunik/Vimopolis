/* La mission en cours à Petit-Octet, et le nom du lieu où se trouve Cursy. */

import { JEU } from '../../etat';
import { texte } from '../../i18n';

export function quetePetitOctet() {
  if (JEU.fin) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.1');
  if (!JEU.vus.has('doyenne')) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.2');
  if (!JEU.cap.has('x')) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.3');
  if (JEU.M[8][6] === 'o') return texte('jeu.zones.petitOctet.quete.quetePetitOctet.4');
  if (JEU.vivants.c1) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.5');
  if (!JEU.cap.has('w')) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.6');
  if (JEU.c < 18) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.7');
  if (JEU.vivants.c2) return texte('jeu.zones.petitOctet.quete.quetePetitOctet.8');
  return texte('jeu.zones.petitOctet.quete.quetePetitOctet.9');
}

export function lieuPetitOctet() {
  return JEU.c >= 18
    ? texte('jeu.zones.petitOctet.quete.lieuPetitOctet.1')
    : JEU.r <= 7
      ? texte('jeu.zones.petitOctet.quete.lieuPetitOctet.2')
      : texte('jeu.zones.petitOctet.quete.lieuPetitOctet.3');
}
