/* La langue du visiteur : celle qu’il a choisie dans la navigation, sinon celle de son navigateur.
   Une langue ni française ni anglaise donne l’anglais. Seul le sélecteur écrit le choix. */

import LanguageDetector from 'i18next-browser-languagedetector';
import i18n from '.';
import type { Langue } from './ressources';

export const CLE_LANGUE = 'vimopolis.langue';

export function detecterLangue() {
  const detecteur = new LanguageDetector(i18n.services, {
    order: ['localStorage', 'navigator'],
    lookupLocalStorage: CLE_LANGUE,
    caches: []
  });
  const trouvees = detecteur.detect() ?? [];
  const langue = i18n.services.languageUtils.getBestMatchFromCodes(
    Array.isArray(trouvees) ? trouvees : [trouvees]
  );
  i18n.changeLanguage(langue);
}

export function choisirLangue(langue: Langue) {
  try {
    localStorage.setItem(CLE_LANGUE, langue);
  } catch {
    /* navigation privée : le choix vaut pour la visite */
  }
  i18n.changeLanguage(langue);
}
