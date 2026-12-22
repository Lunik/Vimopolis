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
| `src/commun/` | ce que les pages partagent : navigation, sélecteur de langue, titre de page, petits outils |
| `src/i18n/` | les textes affichés, en français et en anglais, et la détection de la langue |
| `src/styles/` | styles globaux, navigation, styles partagés par l’accueil et le design |
| `design/` | les jetons de design (DTCG) et leur générateur ; `src/design/` reçoit ce qui en est tiré |
| `public/icone.svg` | l’icône d’où `npx pwa-assets-generator` tire favicon et icônes d’application |

## Le style : des jetons de design

Toutes les couleurs et les polices du site viennent de jetons au format DTCG, dans `design/tokens/` :

- `couleurs.tokens.json` : la palette, en groupes (`neon`, `nuit`, `jour`, `terminal`, `ville`, `perso`, `planche`, `concept`) ;
- `theme.clair.tokens.json` et `theme.sombre.tokens.json` : les couleurs d’interface des pages (`ui.fond`, `ui.texte`, `ui.accent`…), qui renvoient à la palette par alias, et les ombres néon ;
- `typographie.tokens.json` : les familles de polices (titre, texte, mono, et celle des lettres dessinées).

`npm run tokens` (`design/generer.ts`) en tire :

- `src/design/tokens.css` : une variable par jeton (`--neon-cyan`, `--ui-fond`, `--police-mono`…), le thème clair par défaut, le sombre selon le système ou `data-theme="dark"`. Chaque couleur a sa variante `-rgb` pour les transparences : `rgb(var(--neon-cyan-rgb) / 0.4)` ;
- `src/design/tokens.ts` : les mêmes valeurs pour les dessins (`TOKENS.ville.toit`), et `alpha(couleur, opacite)` pour une couleur transparente ;
- `public/favicon.svg` et `public/icone.svg`, depuis les modèles de `design/icones/`.

La couleur du navigateur (`index.html`, manifeste de l’application) et le fond des icônes viennent aussi de `TOKENS`. Aucune couleur n’est écrite en dur ailleurs : pour en changer une, on modifie le jeton puis on relance `npm run tokens`. La CI échoue si les fichiers générés ne sont plus à jour (`npm run tokens:check`). Les tailles, marges et espacements, eux, restent dans les feuilles de style de chaque page.

## Les langues

Aucun texte affiché n’est écrit dans le code : tous sont dans `src/i18n/fr/` et `src/i18n/en/`, un fichier JSON par partie du site (`jeu` pour la logique, `interface` pour l’écran du jeu, `commun` pour la navigation, puis `accueil`, `concept`, `design` et `personnages`). Le site utilise i18next avec react-i18next :

- la logique du jeu traduit avec `texte(cle, valeurs)` et `lignes(cle)` (`src/jeu/logique/i18n.ts`), sans DOM, et traduit au moment d’émettre : un texte déjà à l’écran garde sa langue jusqu’au prochain ;
- les composants utilisent `useTranslation()`, et `<Trans>` quand un texte contient des balises (`<kbd>`, `<b>`, liens) ;
- les touches restent marquées entre accolades dans les textes (`{x}`, `{Maj}{k}`) ; les touches nommées gardent leur nom français dans le balisage (`{Entrée}`, `{Échap}`, `{Effacer}`) et l’affichage traduit leur libellé (`interface.touches`) ;
- les pluriels utilisent les suffixes `_one` et `_other` d’i18next.

La langue vient du choix fait dans la navigation (boutons FR et EN, gardés dans le `localStorage` sous `vimopolis.langue`), sinon des langues du navigateur (`navigator.languages`). Une langue ni française ni anglaise donne l’anglais. Les énigmes des combats ont leur version anglaise, avec le même objectif de frappes ; les tests le vérifient.

Pour ajouter un texte : écrire la clé dans les deux langues. `tests/textes.test.ts` échoue si une clé manque d’un côté, ou si les touches `{…}`, les valeurs `{{…}}` ou les balises diffèrent entre les deux versions.

## Le jeu

Le jeu (`src/jeu/`) se range en trois parties, et chaque fichier ne fait qu’une chose :

1. **La logique** (`logique/`) : l’état du jeu et ses règles. `vim/` émule Vim pour les combats ; `ville/` gère la carte, les déplacements, l’Insertion et les dialogues ; `combat/` et `simulateur/` les deux épreuves ; `zones/` décrit chaque zone dans son dossier (carte, combats, quête, répliques de chaque allié, règles) ; `progression/` écrit et lit le code de progression. `JEU.zone` dit quelle zone est en cours, `lancerZone(zone)` la lance, `jouerTouche(k)` joue une touche. La logique ne touche jamais au DOM (son `tsconfig` n’inclut pas les types du navigateur) : les tests l’importent telle quelle dans Node.
2. **Les assets** (`assets/`) : les dessins, écrits avec les instructions d’un canvas 2D. `personnages/` a un fichier par personnage (plus la palette, les visages et les formes communes) ; `ville/` dessine les tuiles, les glitchs, Cursy sur la carte, les bulles et le fond lointain.
3. **L’affichage** (`affichage/`) :
   - `etat/` tient l’état de l’écran (accueil, menu des zones, sauvegarde, clavier virtuel, défilement du dialogue) et prévient React à chaque changement (`useJeu`) ;
   - `rendu/` dessine, à chaque image d’une seule boucle d’animation (`boucle.ts`), la ville sur deux canvas (le sol, puis ce qui passe devant), avec la caméra, la parallaxe et les effets ; le combat et le Simulateur de bond suivent le même principe ;
   - `svg/` traduit les dessins en éléments SVG : `SvgCtx` enregistre les instructions du canvas et les rend en chemins, dégradés et filtres. Entre les deux canvas, un calque SVG porte Cursy, les PNJ et les glitchs ; `personnages/Perso.tsx` rend un personnage animé (clignement, respiration, hologramme) dans les dialogues et sur la planche ;
   - `composants/` range les composants React par partie de l’écran (écran, scène, combat, simulateur, accueil, menu des zones, panneau de mission, clavier) ;
   - `audio/` joue la bande-son (Web Audio) : `chef.ts` décide de la musique d’après un instantané du jeu, appelé depuis `rafraichir()` ; le moteur n’est pas touché (voir [la bande-son](10-bande-son.md)) ;
   - `styles/` découpe la feuille du jeu de la même façon ; `jeu.css` les importe dans l’ordre de la cascade.

### Sauvegarde

Les records et les étoiles sont gardés, zone par zone, dans le `localStorage` du navigateur (`curseur.zones.v1`), les statistiques et les succès à part (`curseur.profil.v1`) ; les réglages du son sont dans `curseur.audio.v1`. Ces clés n’ont pas changé avec le passage à React : la progression déjà enregistrée reste. L’identifiant interne de Petit-Octet reste `bas-tampon`, son ancien nom, pour ne pas effacer les records déjà enregistrés.

### Combats

Une émulation de Vim sur une ou plusieurs lignes : mouvements, opérateurs <kbd>d</kbd> et <kbd>c</kbd>, <kbd>r</kbd>, <kbd>x</kbd>, insertion (<kbd>i</kbd> <kbd>a</kbd> <kbd>I</kbd> <kbd>A</kbd> <kbd>o</kbd> <kbd>O</kbd>), <kbd>u</kbd>, <kbd>.</kbd> et comptes. La feuille de route prévoit de la remplacer par un vrai Vim (Neovim embarqué ou vim.wasm).

## Les tests

`npm test` lance Vitest (`vitest.config.ts`), qui importe la logique du jeu (`src/jeu/logique`) dans Node, sans navigateur. `npm run test:watch` relance les tests à chaque modification.

| Test | Vérifie |
|---|---|
| `parcours.test.ts` | une partie complète de Petit-Octet, jusqu’à la fin du chapitre |
| `combats.test.ts` | la fuite par `:q!`, la défaite et le retour à la planque |
| `dialogues.test.ts` | que chaque allié fait tourner ses répliques |
| `insertion.test.ts` | une partie complète du District Insertion, avec <kbd>Effacer</kbd>, les routines manquantes et les trois combats |
| `combats-insertion.test.ts` | que l’objectif de chaque combat du District Insertion est le minimum possible (IDA\*) |
| `parcours-operateurs.test.ts` | une partie complète du Marché des Opérateurs, piège du registre compris, et le panneau du belvédère |
| `combats-operateurs.test.ts` | que l’objectif de chaque combat du Marché est minimal (recherche de changement en changement) |
| `parcours-registres.test.ts` | une partie complète des Coffres des Registres : les deux tronçons gardés dans deux coffres pendant qu’on arrache les casiers |
| `vim-registres.test.ts` | que les registres nommés du petit Vim font comme Vim 9, sur 104 cas |
| `etoiles.test.ts` | la route de référence de chaque zone, rejouée : elle finit la zone avec l’étoile d’or, et le seuil vaut la route plus 10 % |
| `code.test.ts` | l’écriture et la lecture du code de progression : aller-retour, sel, altération, saisie, faux codes |
| `compat.test.ts` | que les codes produits par l’ancien site (`codes-v1.json`) se relisent à l’identique |
| `textes.test.ts` | que les textes français et anglais ont les mêmes clés, touches, valeurs et balises |

Vitest a deux projets. `fr` lance tout ; `en` rejoue en anglais les parcours, les combats, les dialogues et les routes de référence (`LANGUE=en`, solutions dans `tests/aide/langue.ts`) : aucune règle ne dépend de la langue. Les parcours, combats et dialogues sont aussi comparés à leur trace enregistrée, une par langue, dans `tests/__instantanes__/<langue>/`. Après un changement voulu (une réplique, une carte), `npx vitest run -u` réécrit ces traces : relire leur diff avant de valider. En CI, une trace absente fait échouer le test au lieu d’être écrite.

```sh
npm ci
npm test
npm run dev
```

## Publication

`.github/workflows/pages.yml` se lance à chaque push et à chaque pull request : `npm ci`, vérification des types, tests, construction. Sur `main` seulement, il publie ensuite `dist/` sur GitHub Pages. Dans les réglages du dépôt, *Settings → Pages → Source* doit valoir *GitHub Actions*.
