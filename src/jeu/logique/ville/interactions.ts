/* Lancer une zone, et tout ce que fait {K} : parler aux alliés, lire les bornes, entrer dans les accès.
   Ce qui change d’une zone à l’autre est délégué à ses règles (zoneCourante()). */

import { JEU, REGLES, annoncer, zoneCourante } from '../etat';
import { pnjEn } from './carte';
import { ZONES } from '../zones/liste';

export function lancerZone(zone?: string) {
  (REGLES[zone] || REGLES['bas-tampon']).reset();
}

export function quete() {
  return zoneCourante().quete();
}

export function indice() {
  const t = JEU.M[JEU.r][JEU.c];
  if (zoneCourante().indice && !pnjEn(JEU.r, JEU.c) && !'PEo'.includes(t)) return zoneCourante().indice();
  if (pnjEn(JEU.r, JEU.c)) return 'Tapez {K} pour ouvrir le canal.';
  if (t === 'P') return 'Une borne holo. Tapez {K} pour la lire.';
  if (t === 'S' || t === 'E') return 'Un accès. Tapez {K} pour entrer.';
  if (t === 'D') return 'Une porte. Tapez {K} pour frapper.';
  if (t === 'o')
    return JEU.cap.has('x')
      ? 'Vous êtes sur un bloc corrompu. Tapez {x} pour le désintégrer.'
      : 'Un bloc corrompu vous retient. Impossible de passer.';
  return '';
}

export function interagir() {
  const p = pnjEn(JEU.r, JEU.c);
  if (p) return parler(p);
  const t = JEU.M[JEU.r]?.[JEU.c],
    acces = zoneCourante().acces[t];
  if (acces) return acces();
  if (t === 'o') return annoncer(indice(), 'ko');
  annoncer('Rien sous le curseur. Placez-vous sur un allié, une borne ou un accès, puis tapez {K}.');
}

export function parler(p) {
  const deja = JEU.vus.has(p.id);
  JEU.vus.add(p.id);
  return zoneCourante().parler(p, deja);
}

export function rencontre(id: string) {
  return zoneCourante().rencontre(id);
}

/* Fin de zone : l’étoile d’argent, et l’or si le minimum de frappes est atteint. */
export function terminerZone() {
  JEU.fin = true;
  const z = ZONES.find(x => x.id === JEU.zone);
  JEU.resultat = { zone: z.id, frappes: JEU.frappes, min: z.min, or: JEU.frappes <= z.min };
  annoncer(`Zone terminée en ${JEU.frappes} frappes.`, 'ok');
}
