import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { TOKENS } from './src/design/tokens';

/* Le site est servi par GitHub Pages sous /Vimopolis/. */
const BASE = '/Vimopolis/';
/* Les pages de l’application : chacune reçoit une copie d’index.html, pour qu’un lien direct
   (/Vimopolis/jeu/) réponde 200 sans passer par le 404 de GitHub Pages. */
export const PAGES = ['jeu', 'personnages', 'design', 'concept'];

function pagesStatiques(): Plugin {
  return {
    name: 'pages-statiques',
    apply: 'build',
    closeBundle() {
      const dist = resolve(__dirname, 'dist'),
        index = resolve(dist, 'index.html');
      for (const p of PAGES) {
        mkdirSync(resolve(dist, p), { recursive: true });
        copyFileSync(index, resolve(dist, p, 'index.html'));
      }
      copyFileSync(index, resolve(dist, '404.html'));
    }
  };
}

/* La couleur de la barre du navigateur, dans index.html, vient elle aussi des jetons. */
function couleurTheme(): Plugin {
  return {
    name: 'couleur-theme',
    transformIndexHtml: html => html.replace('%COULEUR_THEME%', TOKENS.nuit.profonde)
  };
}

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Curseur · Vimopolis',
        short_name: 'Curseur',
        description: 'Un RPG néon pour apprendre Vim en jouant.',
        lang: 'fr',
        start_url: BASE + 'jeu/',
        scope: BASE,
        display: 'standalone',
        background_color: TOKENS.nuit.profonde,
        theme_color: TOKENS.nuit.profonde,
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        navigateFallback: BASE + 'index.html',
        cleanupOutdatedCaches: true
      }
    }),
    couleurTheme(),
    pagesStatiques()
  ]
});
