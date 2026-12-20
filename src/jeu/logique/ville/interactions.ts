/* Lancer une zone, et tout ce que fait {K} : parler aux alliés, lire les bornes, entrer dans les accès.
   Ce qui change d’une zone à l’autre est délégué à ses règles (zoneCourante()). */

import { JEU, REGLES, annoncer, zoneCourante } from '../etat';
import { pnjEn, retient } from './carte';
import { ZONES } from '../zones/liste';
import { texte } from '../i18n';

export function lancerZone(zone?: string) {
  /* Le mode Visuel et le registre en bloc n’existent qu’au Quartier Visuel : on ne les emporte pas ailleurs. */
  JEU.vis = null;
  JEU.regBloc = null;
  /* Les coffres n'existent qu'aux Coffres des Registres : on ne les emporte pas ailleurs. */
  JEU.regs = {};
  JEU.nomReg = null;
  (REGLES[zone] || REGLES['bas-tampon']).reset();
}

export function quete() {
  return zoneCourante().quete();
}

export function indice() {
  const t = JEU.M[JEU.r][JEU.c];
  if (zoneCourante().indice && !pnjEn(JEU.r, JEU.c) && !'PEo'.includes(t)) return zoneCourante().indice();
  if (pnjEn(JEU.r, JEU.c)) return texte('jeu.ville.interactions.indice.1');
  if (t === 'P') return texte('jeu.ville.interactions.indice.2');
  if (t === 'S' || t === 'E') return texte('jeu.ville.interactions.indice.3');
  if (t === 'D') return texte('jeu.ville.interactions.indice.4');
  if (t === 'o')
    return JEU.cap.has('x')
      ? texte('jeu.ville.interactions.indice.5')
      : texte('jeu.ville.interactions.indice.6');
  return '';
}

export function interagir() {
  const p = pnjEn(JEU.r, JEU.c);
  if (p) return parler(p);
  const t = JEU.M[JEU.r]?.[JEU.c],
    acces = zoneCourante().acces[t];
  if (acces) return acces();
  if (retient(JEU.r, JEU.c)) return annoncer(indice(), 'ko');
  annoncer(texte('jeu.ville.interactions.interagir.1'));
}

export function parler(p) {
  const deja = JEU.vus.has(p.id);
  JEU.vus.add(p.id);
  return zoneCourante().parler(p, deja);
}

export function rencontre(id: string) {
  return zoneCourante().rencontre(id);
}

/* Fin de zone : l’étoile d’argent, et l’or si la zone est finie sous son seuil de frappes. */
export function terminerZone() {
  JEU.fin = true;
  const z = ZONES.find(x => x.id === JEU.zone);
  JEU.resultat = { zone: z.id, frappes: JEU.frappes, seuil: z.seuil, or: JEU.frappes <= z.seuil };
  annoncer(texte('jeu.ville.interactions.terminerZone.1', { frappes: JEU.frappes }), 'ok');
}
