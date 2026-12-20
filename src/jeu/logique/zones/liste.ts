/* Les zones de Vimopolis, dans l’ordre du jeu.
   Finir une zone donne l’étoile d’argent ; la finir en seuil frappes ou moins donne l’étoile d’or.
   Le seuil n’est pas le minimum possible : c’est une bonne route de référence, plus 10 % de marge
   (tests/etoiles.test.ts rejoue chaque route et vérifie la règle).
   Le plancher est une borne basse prouvée : aucune partie ne peut finir la zone en moins de frappes.
   Il sert à refuser les codes de progression impossibles ; il n’a pas besoin d’être atteignable.
   Le nom et les notions de chaque zone sont lus dans la langue du moment (jeu.zones.liste). */

import { texte } from '../i18n';

export interface ZoneListee {
  id: string;
  readonly nom: string;
  readonly notions: string;
  seuil?: number;
  plancher?: number;
  jouable?: boolean;
}

export const ZONES: ZoneListee[] = [
  {
    id: 'bas-tampon',
    get nom() {
      return texte('jeu.zones.liste.bas-tampon.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.bas-tampon.notions');
    },
    seuil: 53,
    /* Le minimum, prouvé par le solveur de la première version des étoiles. */
    plancher: 48,
    jouable: true
  },
  {
    id: 'insertion',
    get nom() {
      return texte('jeu.zones.liste.insertion.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.insertion.notions');
    },
    seuil: 86,
    /* Le minimum, prouvé par le solveur de la première version des étoiles. */
    plancher: 78,
    jouable: true
  },
  {
    id: 'operateurs',
    get nom() {
      return texte('jeu.zones.liste.operateurs.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.operateurs.notions');
    },
    seuil: 148,
    /* Les objectifs prouvés des quatre combats (4 + 11 + 8 + 27), sans compter un seul pas. */
    plancher: 50,
    jouable: true
  },
  {
    id: 'visuel',
    get nom() {
      return texte('jeu.zones.liste.visuel.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.visuel.notions');
    },
    seuil: 101,
    /* Les objectifs prouvés des quatre combats (4 + 3 + 3 + 15), sans compter un seul pas. */
    plancher: 25,
    jouable: true
  },
  {
    id: 'registres',
    get nom() {
      return texte('jeu.zones.liste.registres.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.registres.notions');
    },
    seuil: 92,
    /* Les objectifs des quatre combats (7 + 7 + 8 + 9), sans compter un seul pas. */
    plancher: 31,
    jouable: true
  },
  {
    id: 'spire',
    get nom() {
      return texte('jeu.zones.liste.spire.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.spire.notions');
    }
  }
];
