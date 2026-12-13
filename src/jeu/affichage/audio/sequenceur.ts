/* Le séquenceur : il lit les thèmes en boucle sur l’horloge du contexte audio. Un minuteur se réveille toutes les 25 ms
   et programme à l’avance (150 ms) les notes à venir, ce qui garde un tempo exact même si la page rame.
   Un changement de couche ou de thème prend effet sur un temps. Pour un thème, c’est un fondu enchaîné d’un temps,
   le tempo glissant de l’un à l’autre : les pulsations restent alignées et la musique garde sa cohérence. */

import { busActif, type Bus } from './contexte';
import { PREFS } from './prefs';
import { frappe, note, type Frappe } from './synthes';
import { analyser, midi, type Evenement } from './partitions/notation';
import {
  bipPuce,
  courbeFondu,
  delaiEcho,
  dureePas,
  FONDU_PAS,
  GLISSE_PAS,
  pasDeTempo
} from './partitions/transition';
import type { Couche, Phrase, Piste, Theme } from './partitions/types';

interface PisteAnalysee {
  piste: Piste;
  parPas: Map<number, Evenement>;
  longueur: number;
}

const ANALYSES = new WeakMap<Theme, Record<string, PisteAnalysee>>();
function analyses(theme: Theme) {
  let a = ANALYSES.get(theme);
  if (!a) {
    a = {};
    for (const [nom, piste] of Object.entries(theme.pistes)) {
      const { evenements, pas } = analyser(piste.motif);
      a[nom] = { piste, parPas: new Map(evenements.map(e => [e.pas, e])), longueur: pas };
    }

    ANALYSES.set(theme, a);
  }

  return a;
}

const AVANCE = 0.15;
const PERIODE = 25;

/* La voie d'un thème : ses notes passent toutes par elle, ce qui permet de le faire fondre d'un bloc quand un autre
   le remplace (sans que ses notes qui résonnent encore ne reviennent), et de faire « pomper » pads et arpèges
   sous la grosse caisse. */
export interface Voie {
  musique: GainNode;
  pompe: GainNode;
}

/* Un thème en train de jouer : où il en est (pas), dans quel état (couche) et sur quelle voie. */
export interface Jouant {
  theme: Theme;
  couche: Couche;
  pas: number;
  voie: Voie;
}

let courant: Jouant | null = null;
/* Le thème qui s'efface pendant un fondu, encore joué pour quelques pas. */
let sortant: (Jouant & { restant: number }) | null = null;
let themeCible: Theme | null = null;
let coucheCible: Couche = 'silence';
/* L'horloge commune : le tempo du moment (il glisse d'un thème à l'autre) et l'instant du prochain pas. */
let bpm = 0;
let bpmVers = 0;
let glisse = 0;
/* Le tempo auquel l'écho est calé : on ne touche au retard que lorsque le tempo change. */
let bpmEcho = 0;
let prochain = 0;
let minuteur: ReturnType<typeof setInterval> | null = null;

export function nouvelleVoie(bus: Bus): Voie {
  const musique = bus.ctx.createGain(),
    pompe = bus.ctx.createGain();
  pompe.connect(musique);
  musique.connect(bus.musique);
  return { musique, pompe };
}

/* Débranche une voie une fois ses dernières notes éteintes. */
const retirer = (v: Voie) => setTimeout(() => v.musique.disconnect(), 3000);

/* Dit au séquenceur quoi jouer ; il l'applique au bon moment. */
export function viser(t: Theme, c: Couche) {
  themeCible = t;
  coucheCible = c;
}

/* Programme à l'instant t0 les notes du pas en cours du thème j (d1 : durée d'une double-croche).
   Le temps réel et un rendu hors ligne passent par cette fonction : on entend dans l'un ce qu'on exporte dans l'autre. */
export function programmer(bus: Bus, j: Jouant, t0: number, d1: number) {
  const en = analyses(j.theme);
  for (const nom of j.theme.etats[j.couche]) {
    const a = en[nom];
    if (!a) continue;
    const e = a.parPas.get(j.pas % a.longueur);
    if (!e) continue;
    const pas = j.pas % a.longueur,
      ouvert = pas >= a.longueur / 2,
      { piste } = a,
      d = e.duree * d1,
      /* Pads et arpèges passent par le bus qui pompe ; la basse, le lead et la batterie restent pleins. */
      dest = piste.timbre === 'pad' || piste.timbre === 'arp' ? j.voie.pompe : j.voie.musique;
    for (const son of e.sons) {
      if (piste.timbre === 'batterie') {
        frappe(bus, j.voie.musique, son as Frappe, t0, { vol: piste.vol * (son === 'k' ? 1 : accent(pas)) });
        if (son === 'k') pomper(j.voie, t0);
      } else if (piste.timbre === 'puce') {
        /* L'accord de puce : les notes de l'accord défilent à toute allure, comme sur une console 8 bits. */
        if (son === e.sons[0]) arpegerPuce(bus, j.voie, e.sons.map(midi), t0, d, piste.vol, bipPuce(d1));
      } else
        note(bus, dest, piste.timbre, midi(son), t0, piste.timbre === 'pad' ? d : d * 0.9, {
          vol: piste.vol * (piste.timbre === 'pad' ? 1 : accent(pas) * (ouvert ? 1.06 : 1)),
          ouvert,
          echo: piste.echo,
          reverbe: piste.reverbe
        });
    }
  }
}

/* Les accents : temps 1 et 3 plus fermes (+12 %), contretemps plus légers (-12 %), le reste neutre. */
export function accent(pas: number): number {
  const q = pas % 16;
  return q % 8 === 0 ? 1.12 : q % 4 === 0 ? 1 : 0.88;
}

/* L'effet « sidechain » de la synthwave : à chaque grosse caisse, pads et arpèges plongent puis remontent. */
function pomper(v: Voie, t: number) {
  const g = v.pompe.gain;
  g.cancelScheduledValues(t);
  g.setValueAtTime(0.3, t);
  g.linearRampToValueAtTime(1, t + 0.2);
}

/* L'accord de puce : les notes de l'accord défilent en triples-croches, calées sur la grille (bip : leur durée). */
function arpegerPuce(bus: Bus, v: Voie, notes: number[], t0: number, d: number, vol: number, bip: number) {
  for (let k = 0; k * bip < d - 1e-9; k++)
    note(bus, v.musique, 'puce', notes[k % notes.length], t0 + k * bip, bip, { vol });
}

/* La bascule : sur un temps, l'ancien thème continue de jouer en s'effaçant, le nouveau commence à sa première mesure
   en s'imposant, et le tempo glisse de l'un à l'autre. Les deux pulsations restent alignées puisqu'on part d'un temps. */
function basculer(bus: Bus, t: number) {
  if (!courant || !themeCible) return;
  const duree = FONDU_PAS * dureePas(bpm),
    debut = Math.max(t, bus.ctx.currentTime);
  sortant = { ...courant, restant: FONDU_PAS };
  sortant.voie.musique.gain.cancelScheduledValues(debut);
  sortant.voie.musique.gain.setValueCurveAtTime(courbeFondu(false), debut, duree);
  courant = { theme: themeCible, couche: coucheCible, pas: 0, voie: nouvelleVoie(bus) };
  courant.voie.musique.gain.value = 0;
  courant.voie.musique.gain.setValueCurveAtTime(courbeFondu(true), debut, duree);
  bpmVers = themeCible.bpm;
  glisse = GLISSE_PAS;
}

function tic() {
  const bus = busActif();
  if (!bus) return;
  if (!courant) {
    if (!themeCible) return;
    courant = { theme: themeCible, couche: coucheCible, pas: 0, voie: nouvelleVoie(bus) };
    bpm = bpmVers = themeCible.bpm;
    glisse = 0;
  }

  while (prochain < bus.ctx.currentTime + AVANCE) {
    /* Un changement de thème ou de couche ne prend effet que sur un temps. */
    if (courant.pas % 4 === 0 && themeCible) {
      if (themeCible !== courant.theme) {
        if (!sortant) basculer(bus, prochain);
      } else if (coucheCible !== courant.couche) courant.couche = coucheCible;
    }

    /* L'écho suit le tempo, doucement pour ne pas faire glisser la hauteur des répétitions. */
    if (bpm !== bpmEcho) {
      bpmEcho = bpm;
      bus.retardEcho.delayTime.setTargetAtTime(delaiEcho(bpm), bus.ctx.currentTime, 0.08);
    }

    const d = dureePas(bpm);
    /* Rien n'est programmé si le son est coupé : l'horloge, elle, avance. */
    if (!PREFS.muet && PREFS.musique > 0) {
      programmer(bus, courant, prochain, d);
      if (sortant) programmer(bus, sortant, prochain, d);
    }

    courant.pas++;
    if (sortant && --sortant.restant <= 0) {
      retirer(sortant.voie);
      sortant = null;
    } else if (sortant) sortant.pas++;
    if (glisse > 0) {
      bpm = pasDeTempo(bpm, bpmVers, glisse);
      glisse--;
    }

    prochain += d;
  }
}

export function lancer() {
  const bus = busActif();
  if (!bus || minuteur) return;
  prochain = bus.ctx.currentTime + 0.08;
  minuteur = setInterval(tic, PERIODE);
}

export function arreter() {
  if (minuteur) clearInterval(minuteur);
  minuteur = null;
  courant?.voie.musique.disconnect();
  sortant?.voie.musique.disconnect();
  courant = sortant = null;
  bpmEcho = 0;
  themeCible = null;
  coucheCible = 'silence';
}

/* Joue une phrase (signature d’un personnage, jingle) tout de suite, en faisant baisser la musique un instant. */
export function jouerPhrase(p: Phrase, baisse = 0.45) {
  const bus = busActif();
  if (!bus || PREFS.muet) return;
  const { ctx } = bus,
    t0 = ctx.currentTime + 0.02,
    pasS = dureePas(p.bpm),
    { evenements, pas: total } = analyser(p.motif);
  for (const e of evenements)
    for (const son of e.sons)
      note(bus, bus.sons, p.timbre, midi(son), t0 + e.pas * pasS, e.duree * pasS * 0.95, {
        vol: p.vol,
        echo: p.echo,
        reverbe: p.reverbe
      });
  if (p.fond) {
    const f = analyser(p.fond);
    for (const e of f.evenements)
      for (const son of e.sons)
        note(bus, bus.sons, 'pad', midi(son), t0, e.duree * pasS, { vol: p.vol * 0.7, reverbe: 0.5 });
  }

  /* La musique s’efface sous la phrase, puis revient. */
  const dur = Math.max(total, 4) * pasS;
  bus.musique.gain.cancelScheduledValues(t0);
  bus.musique.gain.setTargetAtTime(PREFS.musique * 0.55 * baisse, t0, 0.05);
  bus.musique.gain.setTargetAtTime(PREFS.musique * 0.55, t0 + dur, 0.35);
}
