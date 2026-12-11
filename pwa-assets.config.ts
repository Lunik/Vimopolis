import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';
import { TOKENS } from './src/design/tokens';

/* Icônes de l’application installable, tirées de public/icone.svg (fond nuit, Cursy au centre). */
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: TOKENS.nuit.profonde } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: TOKENS.nuit.profonde } }
  },
  images: ['public/icone.svg']
});
