/* Les bruitages : joue les bips décrits dans sons.ts, ou le « blip » de la machine à écrire. */

import { busActif } from './contexte';
import { SONS, type IdSon } from './sons';
import { note } from './synthes';

/* Joue un bruitage tout de suite, avec une très légère variation de hauteur pour ne pas lasser (sauf si fixe). */
export function jouerSon(id: IdSon, variation = 0.03) {
  const bus = busActif();
  if (!bus) return;
  const { ctx } = bus,
    t0 = ctx.currentTime + 0.005,
    v = 1 + (Math.random() * 2 - 1) * variation;
  for (const b of SONS[id]) {
    const t = t0 + (b.apres || 0),
      g = ctx.createGain(),
      vol = b.vol ?? 0.4;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + b.d);
    g.connect(bus.sons);
    if (b.echo) {
      const e = ctx.createGain();
      e.gain.value = b.echo;
      g.connect(e).connect(bus.echo);
    }

    if (b.forme === 'bruit') {
      const s = ctx.createBufferSource(),
        f = ctx.createBiquadFilter();
      s.buffer = bus.bruit;
      f.type = 'lowpass';
      f.frequency.setValueAtTime(b.filtre || 2000, t);
      f.frequency.exponentialRampToValueAtTime(Math.max(80, (b.filtre || 2000) * 0.15), t + b.d);
      s.connect(f).connect(g);
      s.start(t, Math.random() * 0.5);
      s.stop(t + b.d + 0.02);
    } else {
      const o = ctx.createOscillator();
      o.type = b.forme;
      o.frequency.setValueAtTime(b.f * v, t);
      if (b.vers) o.frequency.exponentialRampToValueAtTime(Math.max(20, b.f * v * b.vers), t + b.d);
      o.connect(g);
      o.start(t);
      o.stop(t + b.d + 0.02);
    }
  }
}

/* Le « blip » de la machine à écrire : une hauteur par personnage, d’après son identifiant de locuteur. */
const VOIX: Record<string, number> = {
  root: 62,
  'root-holo': 69,
  'terminal-root': 57,
  katia: 72,
  'katia-holo': 79,
  'terminal-katia': 67,
  ping: 60,
  'neko-holo': 84,
  puntatore: 43,
  'puntatore-holo': 50,
  systeme: 76
};
export function blip(qui: string) {
  const bus = busActif();
  if (!bus) return;
  const midi = qui.startsWith('glitch:') ? 48 + Math.floor(Math.random() * 3) * 7 : (VOIX[qui] ?? 66);
  note(
    bus,
    bus.sons,
    qui === 'systeme' ? 'sinus' : 'pluck',
    midi + (Math.random() < 0.5 ? 0 : 2),
    bus.ctx.currentTime + 0.003,
    0.05,
    {
      vol: 0.28
    }
  );
}
