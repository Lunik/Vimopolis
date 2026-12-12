/* Côté navigateur : branche React sur l’instance de textes du moteur, et garde <html lang> à jour. */

import { initReactI18next } from 'react-i18next';
import { i18n } from '../jeu/logique/i18n';

initReactI18next.init(i18n);

if (typeof document !== 'undefined')
  i18n.on('languageChanged', () => {
    document.documentElement.lang = i18n.resolvedLanguage ?? 'fr';
  });

export default i18n;
