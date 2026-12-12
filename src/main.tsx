import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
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

/* L’application se met à jour d’elle-même : une nouvelle version publiée remplace l’ancienne au prochain chargement. */
registerSW({ immediate: true });

detecterLangue();

createRoot(document.getElementById('racine')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
