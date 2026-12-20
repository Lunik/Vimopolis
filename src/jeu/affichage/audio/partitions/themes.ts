/* Les thèmes des zones et du menu. Chacun a sa tonalité, son tempo, ses accords et sa mélodie : on doit reconnaître
   où l'on est à l'oreille. Les zones pas encore jouables empruntent le thème de Petit-Octet.
   Les thèmes des personnages sont dans personnages.ts. */
import { accord, construireZone } from './construire';
import type { Theme } from './types';

const a = accord;

/* Petit-Octet : la mineur, 116 à la noire. Une ville qui s'éveille. Les accords sont enrichis (septièmes, neuvièmes,
   quarte suspendue) et voicés large : Am9, Fmaj7, Cmaj9, G6, puis Am9, Fmaj7, Gsus4 et E7sus4, qui retombe
   doucement sur Am9.
   La mélodie s'ouvre sur un appel qui monte : l'arpège de la mineur (la, do, mi) puis un saut jusqu'au la aigu, tenu,
   avant de redescendre par degrés. La première phrase monte jusqu'au do aigu et reste en suspens ; la seconde reprend
   l'appel, grimpe plus haut encore et culmine sur le mi aigu de la dernière mesure, tenu comme un cri. */
export const BAS_TAMPON = construireZone({
  id: 'bas-tampon',
  bpm: 116,
  basse: 'croches',
  arp: 'montant',
  tonalite: 0,
  grille: [
    a('a2', 'a3 e4 g4 b4', undefined, 'a4+e5'),
    a('f2', 'f3 c4 e4 a4', undefined, 'f4+c5'),
    a('c3', 'g3 d4 e4 b4', 'e4 g4 b4 d5', 'c5+g5'),
    a('g2', 'g3 b3 e4 d4', 'g3 b3 d4 a4', 'g4+d5'),
    a('a2', 'a3 e4 g4 b4', undefined, 'a4+e5'),
    a('f2', 'f3 c4 e4 a4', undefined, 'f4+c5'),
    a('g2', 'g3 c4 d4 a4', undefined, 'g4+d5'),
    a('e2', 'e3 a3 b3 d4', undefined, 'e4+b4')
  ],
  lead: [
    'a4:2 c5:2 e5:4 a5:6 g5:2',
    'f5:4 e5:2 c5:2 e5:4 a4:4',
    'e5:2 g5:2 c6:4 b5:2 g5:2 e5:4',
    'd5:4 g5:4 e5:4 d5:4',
    'a4:2 c5:2 e5:4 a5:6 b5:2',
    'c6:4 a5:2 f5:2 a5:4 c6:4',
    'd6:4 c6:2 a5:2 g5:4 d5:4',
    'a5:2 b5:2 e6:8 .:4'
  ]
});

/* District Insertion : ré majeur, 124. Plus clair, plus ouvert, une lumière lime : Dmaj9, Bm7, Gmaj7, Asus4,
   puis Dmaj9, Em7, Gmaj7, A7sus4. La mélodie court en gammes et en sauts de tierces, syncopée, et finit sur un mi
   aigu qui reste en l'air. La basse passe en contretemps, l'arpège saute. */
export const INSERTION = construireZone({
  id: 'insertion',
  bpm: 124,
  basse: 'contretemps',
  arp: 'sauts',
  tonalite: 5,
  echo: 0.1,
  grille: [
    a('d3', 'a3 c#4 e4 f#4', 'f#4 a4 c#5 e5', 'd5+a5'),
    a('b2', 'b3 d4 f#4 a4', undefined, 'b4+f#5'),
    a('g2', 'g3 d4 f#4 b4', 'g3 b3 d4 f#4', 'g4+d5'),
    a('a2', 'a3 d4 e4 b4', undefined, 'a4+e5'),
    a('d3', 'a3 c#4 e4 f#4', 'f#4 a4 c#5 e5', 'd5+a5'),
    a('e3', 'b3 d4 e4 g4', 'e3 g3 b3 d4', 'e4+b4'),
    a('g2', 'g3 d4 f#4 b4', 'g3 b3 d4 f#4', 'g4+d5'),
    a('a2', 'a3 d4 e4 g4', undefined, 'a4+e5')
  ],
  lead: [
    'f#5:2 a5:2 f#5:1 e5:1 d5:2 e5:4 f#5:4',
    'd5:2 f#5:2 b5:4 a5:2 f#5:2 d5:4',
    'b4:2 d5:2 g5:4 f#5:2 d5:2 b4:4',
    'e5:4 a5:4 g5:2 e5:2 .:4',
    'f#5:2 a5:2 d6:6 c#6:2 a5:4',
    'b5:2 g5:2 e5:4 g5:2 b5:2 d6:4',
    'd6:4 b5:2 g5:2 f#5:4 a5:4',
    'e6:2 d6:2 e6:8 .:4'
  ]
});

/* Le Marché des Opérateurs : sol mineur, 132. Un marché couvert à la criée : Gm9, E♭maj7, Cm9, D7sus4, puis Gm9,
   B♭maj7, Am7♭5 et D7, qui ramène au sol. La mélodie fait le commissaire-priseur : elle répète trois fois la même
   note avant de retomber, comme une annonce qu'on rejoue, et finit sur un ré aigu tenu, adjugé. */
export const OPERATEURS = construireZone({
  id: 'operateurs',
  bpm: 132,
  basse: 'contretemps',
  arp: 'montant',
  tonalite: 10,
  echo: 0.12,
  grille: [
    a('g2', 'g3 a#3 d4 a4', undefined, 'g4+d5'),
    a('d#2', 'd#3 g3 a#3 d4', 'g3 a#3 d4 g4', 'd#4+a#4'),
    a('c3', 'g3 a#3 d4 d#4', undefined, 'c5+g5'),
    a('d3', 'a3 c4 d4 g4', undefined, 'd4+a4'),
    a('g2', 'g3 a#3 d4 a4', undefined, 'g4+d5'),
    a('a#2', 'a#3 d4 f4 a4', undefined, 'a#4+f5'),
    a('a2', 'g3 a3 c4 d#4', undefined, 'a4+d#5'),
    a('d3', 'f#3 c4 d4 a4', undefined, 'd4+a4')
  ],
  lead: [
    'd5:2 d5:2 d5:2 c5:2 a#4:4 g4:4',
    'g5:2 g5:2 g5:2 f5:2 d#5:4 d5:4',
    'd#5:2 d5:2 c5:2 a#4:2 c5:4 g4:4',
    'a4:2 c5:2 d5:6 g5:2 f5:2 d5:2',
    'd5:2 d5:2 d5:2 c5:2 a#4:2 d5:2 g5:4',
    'f5:2 f5:2 f5:2 d5:2 a#5:6 a5:2',
    'a5:2 g5:2 d#5:2 c5:2 d#5:4 a4:4',
    'f#5:2 a5:2 d6:8 .:4'
  ]
});

/* Le Quartier Visuel : fa lydien, 120. Des galeries sous les écrans géants, une lumière cyan : Fmaj7♯11, G6,
   Em7, Am9, puis Fmaj7♯11, Dm9, G6 et Cmaj9, qui se pose sans s'arrêter. Le si naturel, la quarte augmentée du
   lydien, garde la ville en suspens. La mélodie choisit d'abord : elle pose une note, s'étend par degrés jusqu'à
   l'autre bout, revient d'un saut (comme {o} qui saute à l'autre bout de la sélection), et finit sur un mi aigu tenu. */
export const VISUEL = construireZone({
  id: 'visuel',
  bpm: 120,
  basse: 'croches',
  arp: 'sauts',
  tonalite: 5,
  echo: 0.14,
  grille: [
    a('f2', 'f3 a3 b3 e4', 'c4 e4 a4 b4', 'f4+c5'),
    a('g2', 'g3 b3 d4 e4', undefined, 'g4+d5'),
    a('e2', 'e3 g3 b3 d4', undefined, 'e4+b4'),
    a('a2', 'a3 c4 e4 b4', 'e4 g4 b4 c5', 'a4+e5'),
    a('f2', 'f3 a3 b3 e4', 'c4 e4 a4 b4', 'f4+c5'),
    a('d3', 'a3 c4 e4 f4', undefined, 'd4+a4'),
    a('g2', 'g3 b3 d4 e4', undefined, 'g4+d5'),
    a('c3', 'g3 b3 d4 e4', 'e4 g4 b4 d5', 'c5+g5')
  ],
  lead: [
    'c5:2 d5:2 e5:2 f5:2 g5:4 b5:4',
    'b5:2 a5:2 g5:2 d5:2 e5:8',
    'e5:2 f5:2 g5:2 a5:2 b5:4 e5:4',
    'c6:4 b5:2 a5:2 e5:8',
    'c5:2 d5:2 e5:2 f5:2 g5:4 b5:4',
    'a5:2 f5:2 d5:2 a4:2 d5:4 f5:4',
    'g5:2 b5:2 d6:4 b5:2 g5:2 d5:4',
    'e5:2 g5:2 e6:8 .:4'
  ]
});

/* Les Coffres des Registres : ré dorien, 100. Des chambres fortes sous le Grand Écran, un écho long comme un couloir de
   casiers : Dm9, Bbmaj7, Gm9, A7sus4, puis Dm9, Fmaj7, Gm9 et A7sus4, qui reste en suspens. Le si bémol des accords
   ferme chaque coffre sur lui-même ; la mélodie en ouvre un, puis un autre, et revient toujours à la note de départ. */
export const REGISTRES = construireZone({
  id: 'registres',
  bpm: 100,
  basse: 'noires',
  arp: 'sauts',
  tonalite: 2,
  echo: 0.2,
  grille: [
    a('d2', 'd3 f3 a3 e4', 'a3 c4 e4 f4', 'd4+a4'),
    a('a#1', 'a#2 d3 f3 a3', undefined, 'a#3+f4'),
    a('g2', 'g3 a#3 d4 f4', 'd4 f4 a4 a#4', 'g4+d5'),
    a('a2', 'a3 d4 e4 g4', undefined, 'a4+e5'),
    a('d2', 'd3 f3 a3 e4', 'a3 c4 e4 f4', 'd4+a4'),
    a('f2', 'f3 a3 c4 e4', undefined, 'f4+c5'),
    a('g2', 'g3 a#3 d4 f4', 'd4 f4 a4 a#4', 'g4+d5'),
    a('a2', 'a3 d4 e4 g4', undefined, 'a4+e5')
  ],
  lead: [
    'a4:4 d5:4 f5:4 e5:4',
    'd5:6 f5:2 a5:8',
    'g5:4 f5:4 d5:4 a4:4',
    'e5:4 g5:4 a5:8',
    'a4:4 d5:4 f5:4 e5:4',
    'c5:6 a4:2 f5:8',
    'g5:4 f5:4 d5:4 f5:4',
    'e5:8 a4:4 .:4'
  ]
});

/* Le menu et l'accueil : mi mineur, 92, plus lent et plus suspendu. C'est le thème du titre, d'un ciel de néon avant
   d'entrer dans la ville : Em9, Cmaj7, Am9, Bsus4, puis Em9, Cmaj7, Dadd9, Bsus4. La mélodie est rare, tenue, et
   monte vers un si aigu sans jamais conclure. */
export const MENU = construireZone({
  id: 'menu',
  bpm: 92,
  basse: 'noires',
  arp: 'montant',
  tonalite: 7,
  grille: [
    a('e2', 'b3 d4 f#4 g4', undefined, 'e4+b4'),
    a('c3', 'g3 b3 c4 e4', 'c4 e4 g4 b4', 'c5+g5'),
    a('a2', 'a3 c4 e4 b4', undefined, 'a4+e5'),
    a('b2', 'b3 e4 f#4 a4', undefined, 'b4+f#5'),
    a('e2', 'b3 d4 f#4 g4', undefined, 'e4+b4'),
    a('c3', 'g3 b3 c4 e4', 'c4 e4 g4 b4', 'c5+g5'),
    a('d3', 'a3 d4 e4 f#4', 'd4 f#4 a4 e5', 'd5+a5'),
    a('b2', 'b3 e4 f#4 a4', undefined, 'b4+f#5')
  ],
  lead: [
    'b4:6 e5:6 d5:4',
    'e5:8 g5:4 b4:4',
    'c5:6 b4:2 a4:8',
    'e5:4 f#5:4 e5:8',
    'g5:6 b5:6 a5:4',
    'g5:4 e5:4 c5:8',
    'a5:4 f#5:4 d5:4 e5:4',
    'e5:2 f#5:2 b5:12'
  ]
});

/* Les thèmes qui s'enchaînent avec l'écran : huit mesures chacun. */
export const THEMES: Record<string, Theme> = {
  'bas-tampon': BAS_TAMPON,
  insertion: INSERTION,
  operateurs: OPERATEURS,
  visuel: VISUEL,
  registres: REGISTRES,
  menu: MENU
};
export const themeDe = (zone: string): Theme => THEMES[zone] || BAS_TAMPON;
