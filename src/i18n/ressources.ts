/* Tous les textes du site, rangés par langue puis par partie. Les fichiers JSON sont la seule source des textes. */

import jeuFr from './fr/jeu.json';
import interfaceFr from './fr/interface.json';
import communFr from './fr/commun.json';
import accueilFr from './fr/accueil.json';
import conceptFr from './fr/concept.json';
import designFr from './fr/design.json';
import personnagesFr from './fr/personnages.json';
import jeuEn from './en/jeu.json';
import interfaceEn from './en/interface.json';
import communEn from './en/commun.json';
import accueilEn from './en/accueil.json';
import conceptEn from './en/concept.json';
import designEn from './en/design.json';
import personnagesEn from './en/personnages.json';

export const LANGUES = ['fr', 'en'] as const;
export type Langue = (typeof LANGUES)[number];

export const RESSOURCES = {
  fr: {
    translation: {
      jeu: jeuFr,
      interface: interfaceFr,
      commun: communFr,
      accueil: accueilFr,
      concept: conceptFr,
      design: designFr,
      personnages: personnagesFr
    }
  },
  en: {
    translation: {
      jeu: jeuEn,
      interface: interfaceEn,
      commun: communEn,
      accueil: accueilEn,
      concept: conceptEn,
      design: designEn,
      personnages: personnagesEn
    }
  }
};
