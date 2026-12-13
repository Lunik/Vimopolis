/* Les voix : de petits synthés et percussions sur Web Audio, sans fichier son. Chaque fonction programme
   une note à l’instant t (en secondes du contexte) et laisse le navigateur la jouer. */

import type { Bus } from './contexte';
import type { Timbre } from './partitions/types';

export const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export type Frappe = 'k' | 's' | 'h' | 'o' | 'c';

interface Options {
  vol?: number;
  /* Parts envoyées à l’écho et à la réverbération. */
  echo?: number;
  reverbe?: number;
  /* Mesures « ouvertes » (seconde moitié de la boucle) : le filtre du lead s'ouvre un peu plus. */
  ouvert?: boolean;
}

/* Enveloppe linéaire puis exponentielle : attaque a, tenue jusqu’à t+d, relâchement r. */
function enveloppe(g: GainNode, t: number, d: number, a: number, r: number, v: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.setValueAtTime(v, Math.max(t + a, t + d));
  g.gain.exponentialRampToValueAtTime(0.0001, t + d + r);
}

function envoyer(bus: Bus, src: AudioNode, dest: AudioNode, o: Options) {
  src.connect(dest);
  if (o.echo) {
    const e = bus.ctx.createGain();
    e.gain.value = o.echo;
    src.connect(e).connect(bus.echo);
  }

  if (o.reverbe) {
    const e = bus.ctx.createGain();
    e.gain.value = o.reverbe;
    src.connect(e).connect(bus.reverbe);
  }
}

/* Une onde carrée étroite (rapport cyclique de 25 %), la voix typique des puces 8 bits. Calculée une fois par contexte. */
const IMPULSIONS = new WeakMap<BaseAudioContext, PeriodicWave>();
function impulsion25(ctx: BaseAudioContext) {
  let w = IMPULSIONS.get(ctx);
  if (!w) {
    const n = 40,
      re = new Float32Array(n),
      im = new Float32Array(n);
    for (let k = 1; k < n; k++) re[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * 0.25);
    w = ctx.createPeriodicWave(re, im);
    IMPULSIONS.set(ctx, w);
  }

  return w;
}

/* La courbe de saturation de la basse, calculée une fois. */
let saturation: Float32Array<ArrayBuffer> | null = null;
function courbe() {
  if (!saturation) {
    saturation = new Float32Array(257);
    for (let i = 0; i < 257; i++) saturation[i] = Math.tanh((i / 128 - 1) * 2.2) / Math.tanh(2.2);
  }

  return saturation;
}

function osc(bus: Bus, type: OscillatorType, f: number, t: number, fin: number, detune = 0) {
  const o = bus.ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.detune.value = detune;
  o.start(t);
  o.stop(fin);
  return o;
}

/* Une note : midi, durée en secondes, sur le bus dest (musique ou bruitages). */
export function note(
  bus: Bus,
  dest: AudioNode,
  timbre: Timbre,
  midi: number,
  t: number,
  d: number,
  o: Options = {}
) {
  const { ctx } = bus,
    f = hz(midi),
    v = o.vol ?? 0.5,
    sortie = ctx.createGain(),
    filtre = ctx.createBiquadFilter();
  filtre.type = 'lowpass';
  filtre.connect(sortie);
  let fin = t + d + 0.3;
  switch (timbre) {
    case 'basse': {
      fin = t + d + 0.12;
      filtre.frequency.setValueAtTime(f * 7, t);
      filtre.frequency.exponentialRampToValueAtTime(f * 2, t + Math.min(d, 0.25));
      filtre.Q.value = 5;
      /* Saturation douce : la basse gagne des harmoniques et tient la place sous le reste. */
      const sat = ctx.createWaveShaper();
      sat.curve = courbe();
      filtre.disconnect();
      filtre.connect(sat).connect(sortie);
      osc(bus, 'sawtooth', f, t, fin).connect(filtre);
      const s = ctx.createGain();
      s.gain.value = 0.9;
      osc(bus, 'sine', f / 2, t, fin)
        .connect(s)
        .connect(sortie);
      enveloppe(sortie, t, d, 0.006, 0.1, v);
      break;
    }

    case 'pad': {
      fin = t + d + 1.4;
      filtre.frequency.setValueAtTime(700, t);
      filtre.frequency.linearRampToValueAtTime(2200, t + d * 0.7);
      /* Trois dents de scie désaccordées, étalées de gauche à droite : un pad large (l'accord a déjà quatre notes). */
      for (const dt of [-16, 0, 16]) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = dt / 16;
        osc(bus, 'sawtooth', f, t, fin, dt).connect(pan).connect(filtre);
      }

      enveloppe(sortie, t, d, 0.3, 1.2, v * 0.2);
      break;
    }

    case 'arp': {
      fin = t + d + 0.2;
      filtre.frequency.setValueAtTime(f * 9, t);
      filtre.frequency.exponentialRampToValueAtTime(f * 1.5, t + d);
      osc(bus, 'square', f, t, fin).connect(filtre);
      enveloppe(sortie, t, 0.01, 0.003, d, v * 0.55);
      break;
    }

    case 'lead': {
      fin = t + d + 0.4;
      /* Le filtre s'ouvre à l'attaque puis se referme : le lead « claque » puis chante. */
      const ouv = o.ouvert ? 1.3 : 1;
      filtre.frequency.setValueAtTime(f * 2.5 * ouv, t);
      filtre.frequency.linearRampToValueAtTime(Math.min(11000, f * 9 * ouv), t + 0.05);
      filtre.frequency.exponentialRampToValueAtTime(Math.min(8000, f * 4 * ouv), t + Math.max(0.15, d));
      filtre.Q.value = 2.5;
      const voix = [
        osc(bus, 'sawtooth', f, t, fin, -11),
        osc(bus, 'sawtooth', f, t, fin, 0),
        osc(bus, 'sawtooth', f, t, fin, 11),
        osc(bus, 'square', f / 2, t, fin, 4)
      ];
      voix.forEach(o => o.connect(filtre));
      const lfo = osc(bus, 'sine', 5.5, t, fin),
        pro = ctx.createGain();
      pro.gain.setValueAtTime(0, t);
      pro.gain.setValueAtTime(0, t + 0.18);
      pro.gain.linearRampToValueAtTime(16, t + Math.min(d, 0.6));
      lfo.connect(pro);
      voix.forEach(o => pro.connect(o.detune));
      enveloppe(sortie, t, d, 0.008, 0.28, v * 0.3);
      break;
    }

    case 'cuivre': {
      fin = t + d + 0.3;
      filtre.frequency.setValueAtTime(f * 2, t);
      filtre.frequency.linearRampToValueAtTime(f * 6, t + 0.12);
      filtre.frequency.linearRampToValueAtTime(f * 3, t + d);
      osc(bus, 'sawtooth', f, t, fin, -9).connect(filtre);
      osc(bus, 'sawtooth', f, t, fin, 9).connect(filtre);
      enveloppe(sortie, t, d, 0.04, 0.22, v * 0.5);
      break;
    }

    case 'pluck': {
      fin = t + d + 0.2;
      filtre.frequency.value = 5000;
      osc(bus, 'triangle', f, t, fin).connect(filtre);
      osc(bus, 'square', f * 2, t, fin).connect(filtre);
      enveloppe(sortie, t, 0.005, 0.002, d, v * 0.5);
      break;
    }

    case 'cloche': {
      fin = t + d + 0.8;
      filtre.frequency.value = 12000;
      const porteuse = osc(bus, 'sine', f, t, fin),
        mod = osc(bus, 'sine', f * 3.5, t, fin),
        indice = ctx.createGain();
      indice.gain.setValueAtTime(f * 2.2, t);
      indice.gain.exponentialRampToValueAtTime(1, t + d + 0.5);
      mod.connect(indice).connect(porteuse.frequency);
      porteuse.connect(filtre);
      enveloppe(sortie, t, 0.01, 0.002, d + 0.6, v * 0.5);
      break;
    }

    case 'puce': {
      /* Un « bip » de puce : onde carrée étroite, attaque et chute nettes, aucun filtre ni écho. */
      fin = t + d + 0.02;
      const o = ctx.createOscillator();
      o.setPeriodicWave(impulsion25(ctx));
      o.frequency.setValueAtTime(f, t);
      o.start(t);
      o.stop(fin);
      o.connect(sortie);
      sortie.gain.setValueAtTime(v, t);
      sortie.gain.setValueAtTime(v * 0.6, t + d * 0.5);
      sortie.gain.setValueAtTime(0.0001, t + d);
      break;
    }

    case 'sinus': {
      fin = t + d + 0.1;
      filtre.frequency.value = 8000;
      osc(bus, 'sine', f, t, fin).connect(filtre);
      enveloppe(sortie, t, d, 0.004, 0.08, v * 0.6);
      break;
    }
  }

  /* Coupe-bas : sous 100 Hz, seules la basse et la grosse caisse ont leur place. Le lead gagne un peu d'air (plateau aigu). */
  let src: AudioNode = sortie;
  if (timbre !== 'basse' && timbre !== 'puce' && timbre !== 'sinus') {
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 100;
    src = sortie.connect(hp);
    if (timbre === 'lead') {
      const air = ctx.createBiquadFilter();
      air.type = 'highshelf';
      air.frequency.value = 5500;
      air.gain.value = 4;
      src = hp.connect(air);
    }
  }

  envoyer(bus, src, dest, o);
}

/* Une percussion à l’instant t. */
export function frappe(bus: Bus, dest: AudioNode, k: Frappe, t: number, o: Options = {}) {
  const { ctx } = bus,
    v = o.vol ?? 0.5,
    g = ctx.createGain();
  const bruit = (f: number, type: BiquadFilterType, q = 1) => {
    const s = ctx.createBufferSource(),
      b = ctx.createBiquadFilter();
    s.buffer = bus.bruit;
    s.loopStart = 0;
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    s.connect(b).connect(g);
    s.start(t, (t * 0.37) % 0.5);
    s.stop(t + 0.4);
  };
  if (k === 'k') {
    const f = osc(bus, 'sine', 150, t, t + 0.4);
    f.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    f.connect(g);
    enveloppe(g, t, 0.01, 0.002, 0.24, v * 1.1);
  } else if (k === 's') {
    bruit(1800, 'bandpass', 0.8);
    const c = osc(bus, 'triangle', 190, t, t + 0.2);
    c.frequency.exponentialRampToValueAtTime(110, t + 0.1);
    c.connect(g);
    enveloppe(g, t, 0.01, 0.002, 0.16, v * 0.8);
  } else if (k === 'h' || k === 'o') {
    bruit(7500, 'highpass');
    enveloppe(g, t, 0.005, 0.001, k === 'o' ? 0.22 : 0.04, v * 0.35);
  } else {
    bruit(1500, 'bandpass', 1.4);
    g.gain.setValueAtTime(0.0001, t);
    for (const dt of [0, 0.011, 0.022]) g.gain.linearRampToValueAtTime(v * 0.7, t + dt + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  }

  envoyer(bus, g, dest, { echo: o.echo, reverbe: k === 's' || k === 'c' ? 0.25 : o.reverbe });
}
