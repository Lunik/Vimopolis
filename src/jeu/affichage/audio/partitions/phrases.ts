/* Les phrases courtes jouées une fois : les jingles (début et fin de zone, victoire, défaite, titre).
   Écrites en la mineur ; les phrases sont jouées à 120 à la noire sauf mention contraire. */
import type { Phrase } from './types';

export const JINGLES: Record<string, Phrase> = {
  /* Début de zone : le motif, puis une quinte qui s’ouvre. */
  zoneDebut: {
    timbre: 'lead',
    bpm: 112,
    motif: 'a4:2 c5:2 e5:2 a5:6 .:4',
    vol: 0.5,
    echo: 0.4,
    reverbe: 0.4,
    fond: 'a3+e4+a4:16'
  },
  /* Victoire d’un combat. */
  victoire: {
    timbre: 'cuivre',
    bpm: 132,
    motif: 'a4:2 c5:2 e5:2 a5:2 g5:2 a5:6',
    vol: 0.55,
    echo: 0.3,
    reverbe: 0.4,
    fond: 'a3+c4+e4:16'
  },
  /* Défaite : trois notes qui s’effondrent. */
  defaite: {
    timbre: 'lead',
    bpm: 80,
    motif: 'e5:3 c5:3 a4:3 e4:7',
    vol: 0.45,
    reverbe: 0.6,
    fond: 'a2+e3+a3:16'
  },
  /* Fin de zone : la grande fanfare. */
  zoneFinie: {
    timbre: 'cuivre',
    bpm: 120,
    motif: 'a4:2 e5:2 a5:2 c6:6 b5:2 a5:2 e6:8',
    vol: 0.6,
    echo: 0.4,
    reverbe: 0.5,
    fond: 'a3+c4+e4+a4:24'
  },
  /* Le titre : l'appel du thème, très aéré, au début de l’accueil. */
  titre: {
    timbre: 'lead',
    bpm: 92,
    motif: 'e5:4 c5:4 a4:4 d5:8 .:8 e5:4 c5:4 a4:12',
    vol: 0.5,
    echo: 0.5,
    reverbe: 0.6
  }
};
