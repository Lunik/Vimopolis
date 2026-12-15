/* Le thème de chaque personnage : quatre mesures qui bouclent, jouées en fond tant que son dialogue est à l'écran.
   Chacun a sa tonalité, son tempo et son timbre : on reconnaît qui parle les yeux fermés. */
import { accord, construirePerso, BATTERIES } from './construire';
import { themeDe } from './themes';
import type { Theme } from './types';

const a = accord;

export const PERSONNAGES: Record<string, Theme> = {
  /* Root, le mentor : do majeur, lent et chaud, un pad large et une mélodie de pluck qui descend se poser. */
  root: construirePerso({
    id: 'perso-root',
    bpm: 84,
    timbre: 'pluck',
    echo: 0.35,
    reverbe: 0.5,
    basse: 'noires',
    grille: [a('f2', 'f3 c4 e4 a4'), a('e2', 'e3 b3 d4 g4'), a('d2', 'd3 a3 c4 e4'), a('c3', 'c3 g3 b3 e4')],
    lead: 'a4:4 c5:4 e5:6 d5:2 b4:4 d5:4 g5:8 a4:4 c5:4 d5:4 e5:4 e5:8 d5:4 c5:4'
  }),
  /* Katia : do majeur, 128, espiègle. Des arpèges de carré qui sautillent sur une basse qui roule. */
  katia: construirePerso({
    id: 'perso-katia',
    bpm: 128,
    timbre: 'arp',
    vol: 0.42,
    echo: 0.3,
    basse: 'croches',
    batterie: BATTERIES.douce[0],
    grille: [a('c3', 'c4 e4 g4 d5'), a('g2', 'g3 b3 d4 a4'), a('a2', 'a3 e4 g4 c5'), a('f2', 'f3 c4 e4 a4')],
    lead: [
      'c5 e5 g5 e5 c6 g5 e5 g5 c5 e5 g5 e5 c6:2 g5:2',
      'b4 d5 g5 d5 b5 g5 d5 g5 b4 d5 g5 d5 b5:2 g5:2',
      'a4 c5 e5 c5 a5 e5 c5 e5 a4 c5 e5 c5 a5:2 e5:2',
      'a4 c5 f5 c5 a5 f5 c5 f5 g5:4 e5:4'
    ].join(' ')
  }),
  /* Ping, le farmeur : sol majeur, 100, une ritournelle de ferme, sans batterie, la basse en noires. */
  ping: construirePerso({
    id: 'perso-ping',
    bpm: 100,
    timbre: 'pluck',
    echo: 0.2,
    reverbe: 0.25,
    basse: 'noires',
    grille: [a('g2', 'g3 b3 d4 e4'), a('c3', 'c4 e4 g4 d5'), a('d3', 'd3 a3 c4 f#4'), a('g2', 'g3 b3 d4 e4')],
    lead: 'g4:2 b4:2 d5:4 b4:2 g4:2 a4:4 e5:4 d5:2 c5:2 e5:4 g5:4 f#5:4 e5:2 d5:2 a4:4 d5:4 b4:2 d5:2 g5:6 .:2 g5:4'
  }),
  /* Don Puntatore : la mineur, 96, un tritone qui gronde sur une basse grave et une caisse lourde. */
  puntatore: construirePerso({
    id: 'perso-puntatore',
    bpm: 96,
    timbre: 'cuivre',
    vol: 0.6,
    echo: 0.1,
    reverbe: 0.3,
    basse: 'noires',
    batterie: BATTERIES.lourde[0],
    grille: [a('a2', 'a3 c4 e4'), a('a#2', 'a#3 d4 f4 a4'), a('a2', 'a3 c4 e4'), a('e2', 'g#3 b3 d4 e4')],
    lead: 'a3:6 a3:2 a3:2 d#4:6 a#3:6 a#3:2 a#3:2 e4:6 a3:4 c4:2 d#4:2 d4:4 .:4 e4:6 e4:2 d#4:4 .:4'
  }),
  /* Néko-chan, l'IA holographique : ré majeur, 110, des cloches de verre sur un pad qui scintille. */
  neko: construirePerso({
    id: 'perso-neko',
    bpm: 110,
    timbre: 'cloche',
    vol: 0.45,
    echo: 0.4,
    reverbe: 0.5,
    basse: 'noires',
    arp: 'cloche',
    grille: [
      a('d3', 'f#3 a3 c#4 e4'),
      a('e3', 'b3 d4 f#4 g4'),
      a('f#2', 'a3 c#4 e4 f#4'),
      a('g2', 'b3 d4 f#4 c#5')
    ],
    lead: 'a5:2 f#5:2 e5:2 f#5:2 a5:4 d6:4 b5:4 g5:4 f#5:4 d5:4 a5:2 c#6:2 e6:4 c#6:2 a5:2 f#5:4 g5:4 f#5:4 d6:8'
  }),
  /* La voix du système : la mineur, 120, froide et numérique. Des bips de sinus sur un accord de puce. */
  systeme: construirePerso({
    id: 'perso-systeme',
    bpm: 120,
    timbre: 'sinus',
    vol: 0.4,
    echo: 0.3,
    reverbe: 0.3,
    basse: 'noires',
    puce: true,
    grille: [a('a2', 'a3 c4 e4 g4'), a('a2', 'a3 c4 e4 g4'), a('d3', 'a3 d4 f4 c5'), a('e2', 'e3 a3 b3 d4')],
    lead: 'a5:2 .:2 e6:2 .:2 a6:2 .:6 .:4 e6:2 .:2 b5:2 .:6 d6:2 .:2 a5:2 .:2 f6:2 .:6 e6:2 .:2 b5:2 .:2 g#5:2 .:6'
  }),
  /* Un glitch : mi mineur, 140, un motif qui bégaie et qui monte d'un demi-ton, sur une caisse de combat. */
  glitch: construirePerso({
    id: 'perso-glitch',
    bpm: 140,
    timbre: 'arp',
    vol: 0.4,
    echo: 0.15,
    reverbe: 0.15,
    basse: 'croches',
    batterie: BATTERIES.combat[0],
    grille: [a('e2', 'e3 g3 b3 f4'), a('f2', 'f3 a3 c4 e4'), a('e2', 'e3 g3 b3 f4'), a('e2', 'e3 g#3 b3 d4')],
    lead: [
      'e4 e4 b3 e4 g#4 e4 d4 e4 e4 e4 b3 e4 g#4 e4 d4 e4',
      'f4 f4 c4 f4 a4 f4 e4 f4 f4 f4 c4 f4 a4 f4 e4 f4',
      'e4 e4 b3 e4 g#4 e4 d4 e4 e4 e4 b3 e4 g#4 e4 d4 e4',
      'b4 b4 g#4 b4 e5 b4 g#4 b4 e5:4 .:4'
    ].join(' ')
  })
};

/* Qui parle → le thème qui joue (les identifiants de jeu.locuteurs ; les glitchs s'écrivent « glitch:<combat> »).
   null : un terminal, une borne, un sas… la musique de la zone continue. */
export function signatureDe(qui: string): string | null {
  if (qui.startsWith('glitch:')) return 'glitch';
  switch (qui) {
    case 'root':
    case 'root-holo':
    case 'terminal-root':
      return 'root';
    case 'katia':
    case 'katia-holo':
    case 'terminal-katia':
      return 'katia';
    case 'ping':
      return 'ping';
    case 'puntatore':
    case 'puntatore-holo':
      return 'puntatore';
    case 'neko-holo':
      return 'neko';
    case 'systeme':
      return 'systeme';
    default:
      return null;
  }
}

/* Le thème par identifiant : « perso:root » pour le thème de Root, sinon celui de la zone ou du menu. */
export const PREFIXE_PERSO = 'perso:';
export const themeParId = (id: string): Theme =>
  id.startsWith(PREFIXE_PERSO) && PERSONNAGES[id.slice(PREFIXE_PERSO.length)]
    ? PERSONNAGES[id.slice(PREFIXE_PERSO.length)]
    : themeDe(id);
