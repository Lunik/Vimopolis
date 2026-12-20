/* Le chef d’orchestre : deux fonctions pures, sans DOM ni Web Audio, donc testables dans Node.
   etatMusical dit quelle musique joue pour un instantané du jeu ; evenements compare deux instantanés
   et liste les bruitages et phrases à jouer entre les deux. */

import { PREFIXE_PERSO, signatureDe } from './partitions/personnages';
import type { Couche } from './partitions/types';

export type Ecran = 'splash' | 'accueil' | 'menu' | 'jeu';

/* Ce que le son a besoin de savoir du jeu à un instant donné. */
export interface Instantane {
  ecran: Ecran;
  /* Ligne choisie dans l’accueil ou le menu des zones. */
  indice: number;
  /* Le menu des zones montre le bilan d’une zone terminée. */
  bilan: boolean;
  /* Une étoile d’or vient d’être gagnée. */
  orNeuf: boolean;
  zone: string;
  mode: string;
  ins: boolean;
  dalles: number;
  r: number;
  c: number;
  niv: number;
  caps: number;
  fin: boolean;
  frappes: number;
  etoiles: number;
  combat: null | 'en-cours' | 'victoire' | 'defaite' | 'fuite';
  combatId: string | null;
  combatFrappes: number;
  /* Qui parle, ou null hors dialogue. */
  parle: string | null;
  msg: string;
  ton: string;
}

export const VIDE: Instantane = {
  ecran: 'splash',
  indice: 0,
  bilan: false,
  orNeuf: false,
  zone: 'bas-tampon',
  mode: '',
  ins: false,
  dalles: 0,
  r: 0,
  c: 0,
  niv: 0,
  caps: 0,
  fin: false,
  frappes: 0,
  etoiles: 0,
  combat: null,
  combatId: null,
  combatFrappes: 0,
  parle: null,
  msg: '',
  ton: ''
};

/* Les combats de boss ont leur propre piste (le thème de Don Puntatore). */
const BOSS = new Set(['boucle', 'repetiteur', 'golem', 'archiviste', 'puntatore']);

/* Ce qui joue : un thème (« menu », l'identifiant d'une zone, ou « perso:root » pour un personnage) et sa couche.
   Le menu et l'accueil ont leur propre musique ; en jeu, c'est celle de la zone, sauf pendant un dialogue :
   là, c'est le thème de qui parle. */
export function etatMusical(s: Instantane): { theme: string; couche: Couche } {
  if (s.ecran === 'splash' || s.ecran === 'accueil') return { theme: 'menu', couche: 'titre' };
  if (s.ecran === 'menu')
    return s.bilan ? { theme: s.zone, couche: 'victoire' } : { theme: 'menu', couche: 'menu' };
  const perso = s.parle && signatureDe(s.parle);
  if (perso) return { theme: PREFIXE_PERSO + perso, couche: 'ville' };
  const zone = s.zone;
  if (s.fin) return { theme: zone, couche: 'victoire' };
  if (s.mode === 'combat') {
    if (s.combat === 'victoire') return { theme: zone, couche: 'victoire' };
    if (s.combat === 'defaite') return { theme: zone, couche: 'defaite' };
    return { theme: zone, couche: s.combatId && BOSS.has(s.combatId) ? 'boss' : 'combat' };
  }

  if (s.mode === 'enigme') return { theme: zone, couche: 'enigme' };
  return { theme: zone, couche: s.ins ? 'insertion' : 'ville' };
}

/* Les signaux : « son:<id> » un bruitage, « jingle:<id> » une fanfare. */
export function evenements(av: Instantane, ap: Instantane): string[] {
  const sorties: string[] = [];
  const ajouter = (s: string) => sorties.push(s);

  if (av.ecran !== ap.ecran) {
    if (ap.ecran === 'jeu') {
      ajouter(av.ecran === 'accueil' || av.zone !== ap.zone ? 'jingle:zoneDebut' : 'son:retour');
    } else if (av.ecran !== 'splash') ajouter('son:menu');
    else ajouter('son:choix');
    return sorties;
  }

  if (ap.ecran !== 'jeu') {
    if (av.indice !== ap.indice) ajouter('son:menu');
    if (!av.orNeuf && ap.orNeuf) ajouter('son:etoileOr');
    return sorties;
  }

  /* Une zone relancée : les frappes repartent de zéro. */
  if (av.zone !== ap.zone || ap.frappes < av.frappes) {
    ajouter('jingle:zoneDebut');
    return sorties;
  }

  if (!av.fin && ap.fin) ajouter('jingle:zoneFinie');
  if (ap.etoiles > av.etoiles) ajouter('son:etoile');
  if (av.mode !== 'combat' && ap.mode === 'combat') ajouter('son:alerte');
  if (av.combat !== ap.combat) {
    if (ap.combat === 'victoire') ajouter('jingle:victoire');
    else if (ap.combat === 'defaite') ajouter('jingle:defaite');
    else if (ap.combat === 'fuite') ajouter('son:fuite');
  }

  if (!av.ins && ap.ins) ajouter('son:insEntree');
  else if (av.ins && !ap.ins) ajouter('son:insSortie');
  else if (ap.dalles > av.dalles) ajouter('son:dalle');
  else if (ap.dalles < av.dalles) ajouter('son:touche');
  if (ap.niv > av.niv) ajouter('son:niveau');
  if (ap.caps > av.caps) ajouter('son:cle');
  if (ap.combatFrappes > av.combatFrappes && ap.combat === 'en-cours') ajouter('son:frappe');

  if (!ap.ins && ap.mode !== 'dialogue' && ap.mode !== 'combat' && (av.r !== ap.r || av.c !== ap.c)) {
    const d = Math.abs(av.r - ap.r) + Math.abs(av.c - ap.c);
    ajouter(d > 1 ? 'son:bond' : 'son:pas');
  }

  /* Un refus : le message d’erreur change, ou Cursy reste sur place en erreur. */
  if (
    !sorties.length &&
    ap.ton === 'ko' &&
    av.mode === ap.mode &&
    (av.msg !== ap.msg || (av.r === ap.r && av.c === ap.c))
  )
    ajouter('son:erreur');
  return sorties;
}
