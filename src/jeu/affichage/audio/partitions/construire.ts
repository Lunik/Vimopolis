/* Les constructeurs de thèmes : à partir d'une grille d'accords et d'une mélodie, ils écrivent toutes les pistes
   (pad, basse, arpège, lead, batterie…) et disent lesquelles jouent dans chaque état du jeu.
   Les données musicales (grilles, mélodies) sont dans themes.ts et personnages.ts. */
import { midi, nomDe, transposer } from './notation';
import type { Couche, Piste, Theme, Timbre } from './types';

export interface Accord {
  pad: string[];
  basse: string;
  /* Quatre notes pour l’arpège, du grave à l’aigu. */
  arp: string[];
  /* Quinte, pour les accents des combats. */
  stab: string;
}

/* Un accord, écrit à plat : accord('a2', 'a3 e4 g4 b4') ; l'arpège reprend le pad si on ne le précise pas. */
export const accord = (basse: string, pad: string, arp?: string, stab?: string): Accord => {
  const notes = pad.split(' ');
  return {
    pad: notes,
    basse,
    arp: (arp ?? pad).split(' '),
    stab: stab ?? `${notes[0]}+${notes[2] ?? notes[1]}`
  };
};

export const SILENCE = '.:16';
const mesures = (grille: Accord[], f: (a: Accord) => string) => grille.map(f).join(' ');
const repete = (m: string, n = 8) => Array(n).fill(m).join(' ');
const haut = (a: Accord) => nomDe(midi(a.basse) + 12);

/* Les façons de jouer la basse, selon le caractère de la zone. */
export const BASSES = {
  /* Une basse qui roule : croches, octave sur le troisième temps, petite syncope avant la mesure suivante. */
  croches: (a: Accord) =>
    `${a.basse}:2 ${a.basse}:2 ${haut(a)}:2 ${a.basse}:2 ${a.basse}:2 ${a.basse}:2 ${haut(a)}:1 ${a.basse}:1 ${haut(a)}:2`,
  /* Les croches du contretemps, avec l'octave en écho. */
  contretemps: (a: Accord) =>
    `.:2 ${a.basse}:2 .:2 ${haut(a)}:2 .:2 ${a.basse}:2 .:1 ${haut(a)}:1 ${a.basse}:2`,
  noires: (a: Accord) => `${a.basse}:4 ${a.basse}:4 ${a.basse}:4 ${a.basse}:4`,
  /* Doubles-croches, avec la note à l’octave sur le dernier temps de chaque noire. */
  doublesCroches: (a: Accord) =>
    Array.from({ length: 16 }, (_, i) => (i % 4 === 3 ? haut(a) : a.basse)).join(' ')
};
export const ARPS = {
  montant: (a: Accord) =>
    [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 1].map(i => a.arp[i % a.arp.length]).join(' '),
  sauts: (a: Accord) =>
    [0, 2, 1, 3, 0, 2, 1, 3, 0, 2, 1, 3, 3, 2, 1, 0].map(i => a.arp[i % a.arp.length]).join(' ')
};

/* Chaque batterie : la mesure qui boucle, et le roulement de la dernière mesure qui relance la boucle. */
export const BATTERIES = {
  douce: ['k . h . . . h . k . . k . . h h', 'k . h . k . h . s . s . s s s s'],
  pleine: ['k . o . k+c . o . k . o . k+c . o .', 'k . o . k+c . o . k . s . s s s s'],
  combat: ['k . h . s . h k . k h . s . h h', 'k . h . s . h k . k h . s s s s'],
  boss: ['k h k h s h k h k h k k s h k s', 'k h k h s h k h s s s s s s s s'],
  lourde: ['k . . . s . . . k . . k s . . .', 'k . . . s . . . k . s . s . s s']
};
const huit = ([mesure, roulement]: string[]) => repete(mesure, 7) + ' ' + roulement;

export interface ReglagesZone {
  id: string;
  bpm: number;
  /* Huit mesures d'accords, et la mélodie en huit mesures de 16 pas. */
  grille: Accord[];
  lead: string[];
  basse: 'croches' | 'contretemps' | 'noires';
  arp: 'montant' | 'sauts';
  /* Demi-tons au-dessus de la mineur : règle les deux pièces fixes (le thème de Don Puntatore et le pad de la défaite). */
  tonalite: number;
  /* Envoi d'écho de la mélodie clairsemée : plus bas quand elle est syncopée, pour que l'écho ne comble pas ses silences. */
  echo?: number;
}

/* Un thème de zone ou de menu : huit mesures, avec une piste par rôle et un état du jeu pour chaque dosage. */
export function construireZone(r: ReglagesZone): Theme {
  const p = (timbre: Piste['timbre'], motif: string, vol: number, extra: Partial<Piste> = {}): Piste => ({
    timbre,
    motif,
    vol,
    ...extra
  });
  const fixe = (motif: string) => (r.tonalite ? transposer(motif, r.tonalite) : motif);
  const lead = r.lead.join(' ');
  const leadVille = [r.lead[0], r.lead[1], SILENCE, SILENCE, r.lead[4], r.lead[5], SILENCE, SILENCE].join(
    ' '
  );
  const g = r.grille;

  const pistes: Record<string, Piste> = {
    pad: p(
      'pad',
      mesures(g, a => `${a.pad.join('+')}:16`),
      0.5,
      { reverbe: 0.5 }
    ),
    padBas: p('pad', fixe(repete('a2+e3+a3:16')), 0.5, { reverbe: 0.6 }),
    basse: p('basse', mesures(g, BASSES[r.basse]), 0.55),
    basseDouce: p('basse', mesures(g, BASSES.noires), 0.42),
    basseCombat: p('basse', mesures(g, BASSES.doublesCroches), 0.5),
    /* L'accord 8 bits : tout l'accord de la mesure, arpégé à toute allure par la voix de puce. */
    puce: p(
      'puce',
      mesures(g, a => `${a.pad.join('+')}:16`),
      0.13
    ),
    arp: p('arp', mesures(g, ARPS[r.arp]), 0.4, { echo: 0.08, reverbe: 0.15 }),
    arpRapide: p('arp', mesures(g, ARPS.sauts), 0.3, { echo: 0.1 }),
    lead: p('lead', lead, 0.5, { echo: 0.16, reverbe: 0.3 }),
    /* Le lead doublé à l'octave grave : du corps, et la mélodie sonne plus large. */
    doublure: p('pluck', transposer(lead, -12), 0.4, { reverbe: 0.25 }),
    leadVille: p('lead', leadVille, 0.38, { echo: r.echo ?? 0.14, reverbe: 0.4 }),
    /* La doublure du lead clairsemé : elle se tait quand lui se tait, sinon elle jouerait une seconde mélodie décalée. */
    doublureVille: p('pluck', transposer(leadVille, -12), 0.4, { reverbe: 0.25 }),
    stabs: p(
      'cuivre',
      mesures(g, a => `.:2 ${a.stab}:2 .:2 ${a.stab}:2 .:2 ${a.stab}:2 .:2 ${a.stab}:2`),
      0.32,
      {
        reverbe: 0.15
      }
    ),
    /* Le thème de Don Puntatore : un tritone qui gronde sous les combats de boss. */
    puntatore: p('cuivre', fixe(repete('a2:6 a2:2 a2:2 d#3:6 a2:4 c3:2 d#3:2 d3:4 .:4', 4)), 0.5, {
      reverbe: 0.2
    }),
    batterieDouce: p('batterie', huit(BATTERIES.douce), 0.45),
    batteriePleine: p('batterie', huit(BATTERIES.pleine), 0.55),
    batterieCombat: p('batterie', huit(BATTERIES.combat), 0.6),
    batterieBoss: p('batterie', huit(BATTERIES.boss), 0.65)
  };

  return {
    id: r.id,
    bpm: r.bpm,
    pistes,
    etats: {
      silence: [],
      titre: ['pad', 'puce', 'basseDouce', 'arp', 'lead', 'doublure', 'batterieDouce'],
      menu: ['pad', 'puce', 'basseDouce', 'leadVille'],
      ville: ['pad', 'puce', 'basseDouce', 'leadVille', 'batterieDouce'],
      insertion: ['pad', 'puce', 'basse', 'arp', 'leadVille', 'doublureVille', 'batteriePleine'],
      enigme: ['pad', 'puce', 'basse', 'arp', 'batterieDouce'],
      combat: ['pad', 'basseCombat', 'stabs', 'arpRapide', 'batterieCombat'],
      boss: ['pad', 'basseCombat', 'stabs', 'arpRapide', 'puntatore', 'batterieBoss'],
      victoire: ['pad', 'puce', 'arp', 'lead', 'doublure'],
      defaite: ['padBas']
    }
  };
}

export interface ReglagesPerso {
  id: string;
  bpm: number;
  /* Quatre mesures d'accords, et la mélodie en quatre mesures de 16 pas. */
  grille: Accord[];
  lead: string;
  timbre: Timbre;
  vol?: number;
  echo?: number;
  reverbe?: number;
  basse?: 'croches' | 'contretemps' | 'noires';
  /* Une mesure de batterie, répétée. */
  batterie?: string;
  arp?: Timbre;
  puce?: boolean;
}

/* Le thème d'un personnage, joué en fond tant que son dialogue est à l'écran : quatre mesures qui bouclent,
   les mêmes dans tous les états du jeu. */
export function construirePerso(r: ReglagesPerso): Theme {
  const pistes: Record<string, Piste> = {
    pad: { timbre: 'pad', motif: mesures(r.grille, a => `${a.pad.join('+')}:16`), vol: 0.45, reverbe: 0.5 },
    lead: {
      timbre: r.timbre,
      motif: r.lead,
      vol: r.vol ?? 0.5,
      echo: r.echo ?? 0.15,
      reverbe: r.reverbe ?? 0.4
    }
  };
  if (r.basse) pistes.basse = { timbre: 'basse', motif: mesures(r.grille, BASSES[r.basse]), vol: 0.45 };
  if (r.arp)
    pistes.arp = {
      timbre: r.arp,
      motif: mesures(r.grille, ARPS.montant),
      vol: 0.3,
      echo: 0.15,
      reverbe: 0.3
    };
  if (r.puce)
    pistes.puce = { timbre: 'puce', motif: mesures(r.grille, a => `${a.pad.join('+')}:16`), vol: 0.13 };
  if (r.batterie) pistes.batterie = { timbre: 'batterie', motif: repete(r.batterie, 4), vol: 0.45 };
  const jouent = Object.keys(pistes);
  const etats = Object.fromEntries(
    (
      ['titre', 'menu', 'ville', 'insertion', 'enigme', 'combat', 'boss', 'victoire', 'defaite'] as Couche[]
    ).map(c => [c, jouent])
  ) as Record<Couche, string[]>;
  etats.silence = [];
  return { id: r.id, bpm: r.bpm, pistes, etats };
}
