/* La mission en cours à Petit-Octet, et le nom du lieu où se trouve Cursy. */

import { JEU } from '../../etat';

export function quetePetitOctet() {
  if (JEU.fin) return 'Chapitre 1 terminé. Prochain quartier : le District Insertion.';
  if (!JEU.vus.has('doyenne')) return 'Contacter Root ({K})';
  if (!JEU.cap.has('x')) return 'Trouver la camarade Katia, à l’atelier de patchs, à l’est';
  if (JEU.M[8][6] === 'o') return 'Désintégrer le bloc corrompu, au nord ({x})';
  if (JEU.vivants.c1) return 'Déboguer le glitch parasite, rue du Nord';
  if (!JEU.cap.has('w')) return 'Réussir le Simulateur de bond';
  if (JEU.c < 18) return 'Franchir le flux par le relais ({w})';
  if (JEU.vivants.c2) return 'Déboguer le glitch écho';
  return 'Infiltrer la tour Puntatore';
}

export function lieuPetitOctet() {
  return JEU.c >= 18 ? 'Rive est · tour Puntatore' : JEU.r <= 7 ? 'Rue du Nord' : 'Petit-Octet · la planque';
}
