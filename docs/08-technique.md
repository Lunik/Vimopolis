# 8. Technique

## Une application React

Le site est une application React 19 écrite en TypeScript, construite par Vite et installable hors ligne (PWA, service worker généré par `vite-plugin-pwa`). Le routeur garde les adresses de l’ancien site statique : `/jeu/`, `/personnages/`, `/design/`, `/concept/`. La construction copie `index.html` dans chacun de ces dossiers et dans `404.html`, pour que GitHub Pages serve un lien direct.

| Chemin | Contenu |
|---|---|
| `src/App.tsx` | les routes ; chaque page est chargée à la demande |
| `src/pages/` | accueil, concept, design, personnages : un dossier par page, avec sa feuille de style limitée à sa page |
| `src/jeu/logique/` | la logique du jeu, sans DOM |
| `src/jeu/assets/` | les dessins : personnages, tuiles et glitchs de la ville |
| `src/jeu/affichage/` | l’affichage du jeu : composants, état de l’interface, rendu, styles |
| `src/commun/` | ce que les pages partagent : navigation, titre de page, petits outils |
| `src/styles/` | styles globaux, navigation, jetons partagés par l’accueil et le design |
| `public/icone.svg` | l’icône d’où `npx pwa-assets-generator` tire favicon et icônes d’application |

## Le jeu

Le jeu (`src/jeu/`) se range en trois parties, et chaque fichier ne fait qu’une chose :

1. **La logique** (`logique/`) : l’état du jeu et ses règles. `vim/` émule Vim pour les combats ; `ville/` gère la carte, les déplacements, l’Insertion et les dialogues ; `combat/` et `simulateur/` les deux épreuves ; `zones/` décrit chaque zone dans son dossier (carte, combats, quête, répliques de chaque allié, règles) ; `progression/` écrit et lit le code de progression. `JEU.zone` dit quelle zone est en cours, `lancerZone(zone)` la lance, `jouerTouche(k)` joue une touche. La logique ne touche jamais au DOM (son `tsconfig` n’inclut pas les types du navigateur) : les tests l’importent telle quelle dans Node.
2. **Les assets** (`assets/`) : les dessins, écrits avec les instructions d’un canvas 2D. `personnages/` a un fichier par personnage (plus la palette, les visages et les formes communes) ; `ville/` dessine les tuiles, les glitchs, Cursy sur la carte, les bulles et le fond lointain.
3. **L’affichage** (`affichage/`) :
   - `etat/` tient l’état de l’écran (accueil, menu des zones, sauvegarde, clavier virtuel, défilement du dialogue) et prévient React à chaque changement (`useJeu`) ;
   - `rendu/` dessine, à chaque image d’une seule boucle d’animation (`boucle.ts`), la ville sur deux canvas (le sol, puis ce qui passe devant), avec la caméra, la parallaxe et les effets ; le combat et le Simulateur de bond suivent le même principe ;
   - `svg/` traduit les dessins en éléments SVG : `SvgCtx` enregistre les instructions du canvas et les rend en chemins, dégradés et filtres. Entre les deux canvas, un calque SVG porte Cursy, les PNJ et les glitchs ; `personnages/Perso.tsx` rend un personnage animé (clignement, respiration, hologramme) dans les dialogues et sur la planche ;
   - `composants/` range les composants React par partie de l’écran (écran, scène, combat, simulateur, accueil, menu des zones, panneau de mission, clavier) ;
   - `styles/` découpe la feuille du jeu de la même façon ; `jeu.css` les importe dans l’ordre de la cascade.

### Sauvegarde

Les records et les étoiles sont gardés, zone par zone, dans le `localStorage` du navigateur (`curseur.zones.v1`), les statistiques et les succès à part (`curseur.profil.v1`). Ces clés n’ont pas changé avec le passage à React : la progression déjà enregistrée reste. L’identifiant interne de Petit-Octet reste `bas-tampon`, son ancien nom, pour ne pas effacer les records déjà enregistrés.

### Combats

Une émulation de Vim sur une ou plusieurs lignes : mouvements, opérateurs <kbd>d</kbd> et <kbd>c</kbd>, <kbd>r</kbd>, <kbd>x</kbd>, insertion (<kbd>i</kbd> <kbd>a</kbd> <kbd>I</kbd> <kbd>A</kbd> <kbd>o</kbd> <kbd>O</kbd>), <kbd>u</kbd>, <kbd>.</kbd> et comptes. La feuille de route prévoit de la remplacer par un vrai Vim (Neovim embarqué ou vim.wasm).

## Les tests

`npm test` lance `tests/lancer.sh`, qui importe la logique du jeu (`src/jeu/logique`) dans Node grâce à `tsx` :

| Script | Vérifie |
|---|---|
| `parcours.mjs` | une partie complète de Petit-Octet, jusqu’à la fin du chapitre |
| `combats.mjs` | les deux combats, la corruption, l’intégrité, `:q!` |
| `dialogues.mjs` | l’ordre des scènes et les routines installées |
| `solveur-minimum.mjs` | le minimum de frappes de Petit-Octet (48) par recherche en largeur, puis la route rejouée pour l’étoile d’or |
| `insertion.mjs` | une partie complète du District Insertion, avec <kbd>Effacer</kbd>, les routines manquantes et les trois combats |
| `combats-insertion.mjs` | que l’objectif de chaque combat du District Insertion est le minimum possible (IDA\*) |
| `solveur-insertion.mjs` | le minimum de frappes du District Insertion (78), puis la route rejouée |
| `code.mjs` | l’écriture et la lecture du code de progression |
| `compat.mjs` | que les codes produits par l’ancien site (`codes-v1.json`) se relisent à l’identique |

```sh
npm ci
npm test
npm run dev
```

## Publication

`.github/workflows/pages.yml` se lance à chaque push et à chaque pull request : `npm ci`, vérification des types, tests, construction. Sur `main` seulement, il publie ensuite `dist/` sur GitHub Pages. Dans les réglages du dépôt, *Settings → Pages → Source* doit valoir *GitHub Actions*.
