/* Les zones de Vimopolis, dans l’ordre du jeu.
   Finir une zone donne l’étoile d’argent ; la finir avec le minimum de frappes donne l’étoile d’or.
   Ces minimums sont vérifiés par les solveurs des tests, qui jouent toutes les routes possibles.
   Le nom et les notions de chaque zone sont lus dans la langue du moment (jeu.zones.liste). */

import { texte } from '../i18n';

export interface ZoneListee {
  id: string;
  readonly nom: string;
  readonly notions: string;
  min?: number;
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
    min: 48,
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
    min: 78,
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
    min: 999,
    jouable: true
  },
  {
    id: 'visuel',
    get nom() {
      return texte('jeu.zones.liste.visuel.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.visuel.notions');
    }
  },
  {
    id: 'registres',
    get nom() {
      return texte('jeu.zones.liste.registres.nom');
    },
    get notions() {
      return texte('jeu.zones.liste.registres.notions');
    }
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
