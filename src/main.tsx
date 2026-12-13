import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import './design/tokens.css';
import './styles/base.css';
import './styles/nav.css';
import './styles/commun.css';
import { detecterLangue } from './i18n/detection';
import { App } from './App';
import { lancerMisesAJour } from './commun/mise-a-jour';

/* L’application se met à jour d’elle-même, sans attendre que le joueur recharge la page (voir commun/mise-a-jour.ts). */
lancerMisesAJour();

detecterLangue();

createRoot(document.getElementById('racine')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
