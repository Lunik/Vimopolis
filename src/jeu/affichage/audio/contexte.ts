/* Le contexte audio : créé à la demande (après un geste du joueur), avec deux bus (musique, bruitages),
   un limiteur, un écho et une réverbération partagés. Rien ici n’est joué : voir synthes.ts et sequenceur.ts. */

import { PREFS, surPrefs } from './prefs';

export interface Bus {
  ctx: AudioContext;
  sortie: GainNode;
  musique: GainNode;
  sons: GainNode;
  /* Entrées des effets partagés : on y envoie une part du signal. */
  echo: GainNode;
  /* Le retard de l'écho : le séquenceur le cale sur le tempo (une croche pointée). */
  retardEcho: DelayNode;
  reverbe: GainNode;
  bruit: AudioBuffer;
}

let bus: Bus | null = null;

/* Un bruit blanc d’une seconde, partagé par les percussions et les bruitages. */
function bruitBlanc(ctx: AudioContext) {
  const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate),
    d = b.getChannelData(0);
  let s = 1;
  for (let i = 0; i < d.length; i++) {
    s = (s * 16807) % 2147483647;
    d[i] = (s / 2147483647) * 2 - 1;
  }
  return b;
}

/* Une réponse impulsionnelle synthétique : du bruit qui s’éteint en 1,8 s. */
function impulsion(ctx: AudioContext) {
  const n = Math.floor(ctx.sampleRate * 1.8),
    b = ctx.createBuffer(2, n, ctx.sampleRate);
  let s = 7;
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) {
      s = (s * 16807) % 2147483647;
      d[i] = ((s / 2147483647) * 2 - 1) * Math.pow(1 - i / n, 2.6);
    }
  }
  return b;
}

function creer(): Bus | null {
  const Ctor: typeof AudioContext | undefined =
    typeof window === 'undefined'
      ? undefined
      : window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  bus = monter(new Ctor({ latencyHint: 'interactive' }));
  appliquerPrefs();
  surPrefs(appliquerPrefs);
  return bus;
}

/* Monte le graphe audio sur un contexte : les deux bus, le limiteur, l'écho et la réverbération.
   Le jeu l'appelle avec un contexte temps réel ; un rendu hors ligne (OfflineAudioContext) peut l'appeler aussi. */
export function monter(ctx: AudioContext): Bus {
  const limiteur = ctx.createDynamicsCompressor();
  limiteur.threshold.value = -10;
  limiteur.knee.value = 8;
  limiteur.ratio.value = 12;
  limiteur.attack.value = 0.003;
  limiteur.release.value = 0.2;
  const sortie = ctx.createGain();
  sortie.connect(limiteur).connect(ctx.destination);
  const musique = ctx.createGain(),
    sons = ctx.createGain();
  musique.connect(sortie);
  sons.connect(sortie);

  /* Écho (croche pointée, filtré) et réverbération, mêlés à la sortie. */
  const echo = ctx.createGain(),
    retard = ctx.createDelay(1),
    retour = ctx.createGain(),
    filtre = ctx.createBiquadFilter();
  retard.delayTime.value = 0.375;
  /* Peu de retour (une ou deux répétitions), et chaque répétition est assombrie et amincie : elle reste à l'arrière-plan. */
  retour.gain.value = 0.2;
  filtre.type = 'lowpass';
  filtre.frequency.value = 2500;
  const mince = ctx.createBiquadFilter();
  mince.type = 'highpass';
  mince.frequency.value = 300;
  echo.connect(retard);
  retard.connect(mince).connect(filtre).connect(retour).connect(retard);
  filtre.connect(sortie);
  const reverbe = ctx.createGain(),
    conv = ctx.createConvolver(),
    mouille = ctx.createGain();
  conv.buffer = impulsion(ctx);
  mouille.gain.value = 0.5;
  reverbe.connect(conv).connect(mouille).connect(sortie);

  return { ctx, sortie, musique, sons, echo, retardEcho: retard, reverbe, bruit: bruitBlanc(ctx) };
}

/* Les niveaux suivent les réglages ; le muet coupe tout en douceur. */
export function appliquerPrefs() {
  if (!bus) return;
  const t = bus.ctx.currentTime;
  bus.sortie.gain.setTargetAtTime(PREFS.muet ? 0 : 0.9, t, 0.04);
  bus.musique.gain.setTargetAtTime(PREFS.musique * 0.55, t, 0.04);
  bus.sons.gain.setTargetAtTime(PREFS.sons * 0.9, t, 0.04);
}

/* À appeler depuis un geste du joueur : crée le contexte si besoin et le réveille. */
export function reveiller(): Bus | null {
  bus ||= creer();
  if (bus && bus.ctx.state !== 'running' && bus.ctx.state !== ('closed' as AudioContextState))
    void bus.ctx.resume().then(
      () => rappel?.(),
      () => {}
    );
  return bus;
}

/* Ce qu’il faut faire une fois le contexte réveillé (relancer la musique). */
let rappel: (() => void) | null = null;
export const apresReveil = (f: () => void) => {
  rappel = f;
};
export const busExiste = () => !!bus;
/* Au retour sur l’onglet : on rallume le contexte seulement s’il a déjà servi. */
export const reprendre = () => {
  if (bus)
    void bus.ctx.resume().then(
      () => rappel?.(),
      () => {}
    );
};

/* Le bus s’il existe déjà, sans le créer (rien ne sonne avant le premier geste). */
export const busActif = () => (bus && bus.ctx.state === 'running' ? bus : null);

export function suspendre() {
  if (bus && bus.ctx.state === 'running') void bus.ctx.suspend().catch(() => {});
}
