/* L’état de la partie, et les outils que tout le moteur partage. */

import { texte } from './i18n';
import type { DefCombat, Effets, Jeu, RegleZone, Texte, Ton } from './types';

/* Les effets visuels : l’affichage remplace ces crochets vides par les siens. */
export const FX: Effets = { label() {}, eclat() {}, plouf() {}, morsure() {}, coup() {} };

/* Tout l’état de la partie : lancerZone() le remplit. */
export const JEU = {} as Jeu;

/* Les règles de chaque zone et les combats de toutes les zones.
   zones/index.ts les remplit, chargé en dernier : les règles citent les données de chaque zone. */
export const REGLES: Record<string, RegleZone> = {};
export const COMBATS: Record<string, DefCombat> = {};

export const zoneCourante = () => REGLES[JEU.zone];

/* Une frappe compte quand Cursy agit : en ville, en combat ou en simulation.
   Lire un dialogue ou valider un écran de fin ne coûte rien. */
export const frappeCompte = () =>
  !JEU.fin &&
  (JEU.mode === 'monde' ||
    (JEU.mode === 'combat' && !JEU.combat.fini) ||
    (JEU.mode === 'enigme' && !JEU.enig.fini));

/* Le nom affiché de qui parle : un personnage (jeu.locuteurs) ou un glitch (« glitch:c1 »). */
export const nomDe = (qui: string) =>
  qui.startsWith('glitch:') ? COMBATS[qui.slice(7)].nom : texte('jeu.locuteurs.' + qui);

/* Ouvre un dialogue ; ensuite est appelé après la dernière réplique. qui désigne celui qui parle. */
export function dire(qui: string, lignes: string[], ensuite?: () => void) {
  JEU.dlg = { nom: nomDe(qui), qui, lignes, i: 0, ensuite: ensuite || null };
  JEU.mode = 'dialogue';
}

/* Écrit dans le journal, sous l’écran. */
export const annoncer = (t: Texte, ton: Ton = '') => {
  JEU.msg = t;
  JEU.ton = ton;
};

/* Dans les textes, {6l} s’affiche en deux touches et {Entrée} en une seule. */
export const enTouches = t => '{' + String(t).replace(/[{}]/g, '') + '}';

/* Chaque allié a une réplique utile la première fois, puis des répliques qui tournent
   et révèlent qui il est. tour() avance d’une réplique à chaque visite. */
export function repliqueSuivante(cle, repliques) {
  const n = (JEU.bavard[cle] = (JEU.bavard[cle] || 0) + 1);
  return repliques[(n - 1) % repliques.length];
}
