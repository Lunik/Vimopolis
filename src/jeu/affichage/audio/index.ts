/* Le son du jeu : l’affichage appelle mettreAJourAudio() après chaque changement. On y lit un instantané du jeu,
   chef.ts en tire la musique et les bruitages, et le séquenceur les joue. Rien ici ne touche au moteur. */

import { JEU } from '../../logique';
import { UI } from '../etat/interface';
import { evenements, etatMusical, VIDE, type Ecran, type Instantane } from './chef';
import { apresReveil, busExiste, reprendre, reveiller, suspendre } from './contexte';
import { themeParId } from './partitions/personnages';
import { JINGLES } from './partitions/phrases';
import { arreter, jouerPhrase, lancer, viser } from './sequenceur';
import { blip, jouerSon } from './sfx';
import type { IdSon } from './sons';

function ecran(): Ecran {
  const v = UI.accueil.vue;
  if (v === 'splash') return 'splash';
  if (v) return 'accueil';
  return UI.menu.ouvert ? 'menu' : 'jeu';
}

export function instantane(): Instantane {
  if (!JEU.zone) return VIDE;
  const cb = JEU.combat,
    en = JEU.enig,
    e = ecran(),
    ton = JEU.mode === 'combat' && cb ? cb.ton : JEU.mode === 'enigme' && en ? en.ton : JEU.ton,
    msg = JEU.mode === 'combat' && cb ? cb.msg : JEU.mode === 'enigme' && en ? en.msg : JEU.msg;
  return {
    ecran: e,
    indice: e === 'menu' ? UI.menu.i : UI.accueil.i,
    bilan: e === 'menu' && !!UI.menu.bilan,
    orNeuf: !!UI.menu.bilan?.orNeuf,
    zone: JEU.zone,
    mode: JEU.mode,
    ins: !!JEU.ins,
    dalles: JEU.ins ? JEU.ins.pile.length : 0,
    r: JEU.mode === 'enigme' && en ? en.r : JEU.r,
    c: JEU.mode === 'enigme' && en ? en.c : JEU.c,
    niv: JEU.niv,
    caps: JEU.cap ? JEU.cap.size : 0,
    fin: JEU.fin,
    frappes: JEU.frappes,
    etoiles: JEU.etoiles,
    combat: JEU.mode === 'combat' && cb ? (cb.fini ?? 'en-cours') : null,
    combatId: cb ? cb.id : null,
    combatFrappes: cb ? cb.frappes : 0,
    parle: JEU.mode === 'dialogue' && JEU.dlg ? JEU.dlg.qui : null,
    msg,
    ton
  };
}

let dernier: Instantane | null = null;
let ecouteurs = false;

function jouer(signal: string) {
  const [genre, id] = [signal.slice(0, signal.indexOf(':')), signal.slice(signal.indexOf(':') + 1)];
  if (genre === 'son') jouerSon(id as IdSon);
  else if (genre === 'jingle') jouerPhrase(JINGLES[id]);
}

function jouerMusique() {
  const s = dernier;
  if (!s) return;
  const { theme, couche } = etatMusical(s);
  viser(themeParId(theme), couche);
  lancer();
}

/* Le premier geste du joueur réveille l’audio ; la musique démarre dès qu’il est prêt. */
function ecouterPage() {
  if (ecouteurs || typeof document === 'undefined') return;
  ecouteurs = true;
  apresReveil(jouerMusique);
  document.addEventListener('visibilitychange', () => {
    if (!dernier) return;
    if (document.hidden) suspendre();
    else reprendre();
  });
}

export function mettreAJourAudio() {
  ecouterPage();
  const bus = reveiller();
  if (!bus) return;
  const ap = instantane(),
    av = dernier;
  dernier = ap;
  jouerMusique();
  if (av) for (const s of evenements(av, ap)) jouer(s);
}

/* Les crochets du moteur : des coups précis, que le diff des instantanés ne voit pas. */
export const sonsMoteur = {
  coup: () => jouerSon('coup', 0.06),
  morsure: () => jouerSon('morsure', 0.06),
  eclat: () => jouerSon('eclat', 0.08),
  plouf: () => jouerSon('plouf', 0.05),
  label: () => jouerSon('commande', 0.05)
};

/* Le « blip » de la machine à écrire : un caractère sur deux, sans dépasser 22 par seconde. */
let blipsVus = 0;
let blipsT = 0;
export function blipsDialogue(visibles: number, qui: string) {
  if (visibles < blipsVus) blipsVus = 0;
  if (visibles === blipsVus) return;
  const now = performance.now();
  if (visibles % 2 === 0 && now - blipsT > 45) {
    blipsT = now;
    blip(qui);
  }

  blipsVus = visibles;
}

/* En quittant le jeu : la musique s’arrête et le prochain passage repart d’un état neuf. */
export function arreterAudio() {
  arreter();
  dernier = null;
  if (busExiste()) suspendre();
}
