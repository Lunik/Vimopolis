/* Les textes du jeu passent tous par ici. Une seule instance d’i18next sert le moteur et l’affichage ;
   elle démarre en français, de façon synchrone, pour que les tests lisent toujours les mêmes textes.
   L’affichage choisit ensuite la langue du navigateur (src/i18n/detection.ts).
   Le moteur traduit au moment où il parle : un texte déjà à l’écran garde sa langue. */

import i18next, { type i18n as Instance } from 'i18next';
import { LANGUES, RESSOURCES } from '../../i18n/ressources';

export const i18n: Instance = i18next.createInstance();

i18n.init({
  resources: RESSOURCES,
  lng: 'fr',
  fallbackLng: 'en',
  supportedLngs: [...LANGUES],
  initAsync: false,
  /* Les textes ne vont jamais dans du HTML brut : React s’occupe de l’échappement. */
  interpolation: { escapeValue: false },
  nsSeparator: false,
  returnNull: false
});

/* Un texte. Le moteur l’appelle texte(), pour ne pas le confondre avec ses nombreux t (temps, tuile). */
export const t = (cle: string, valeurs?: Record<string, unknown>): string => i18n.t(cle, valeurs) as string;
export const texte = t;

/* Une suite de répliques, rangée en tableau dans les fichiers de textes. */
export const lignes = (cle: string, valeurs?: Record<string, unknown>): string[] =>
  i18n.t(cle, { ...valeurs, returnObjects: true }) as unknown as string[];
