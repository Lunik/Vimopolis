# 8. Technique

## Une page statique

Le site est du HTML, du CSS et du JavaScript sans dépendance ni étape de build. GitHub Pages publie le dossier `site/` tel quel.

| Page | Contenu |
|---|---|
| `site/index.html` | accueil |
| `site/jeu/index.html` | le jeu, tout en un fichier, sans autre contenu |
| `site/concept/index.html` | le concept illustré en une page |
| `site/personnages/index.html` | la planche de personnages |
| `site/design/index.html` | le design système |
| `site/commun.css` | jetons et styles partagés par l’accueil et le design |

## Le jeu

Le fichier du jeu sépare trois scripts :

1. **`<script id="moteur">`** : l’état du jeu et ses règles (cartes, quêtes, combats, simulateurs, comptes de frappes). Chaque zone a sa carte et ses personnages ; `JEU.zone` dit laquelle est en cours, et `jeuReset(zone)` la lance. Il ne touche jamais au DOM. On l’extrait et on l’exécute dans Node pour les tests.
2. **`<script id="portraits">`** : le module `PORTRAIT`, copie du moteur de dessin de la planche. Il expose `peindre(canvas, id, expression, t, holo, nom)`, `qui(nom)` (quel personnage parle) et `humeur(id, texte)` (quelle expression pour cette réplique).
3. **Le rendu** : canvas de la ville, HUD, dialogues, clavier virtuel, menu des zones.

### Sauvegarde

Seuls les records et les étoiles sont gardés, zone par zone, dans le `localStorage` du navigateur (`curseur.zones.v1`). L’identifiant interne de Petit-Octet reste `bas-tampon`, son ancien nom, pour ne pas effacer les records déjà enregistrés.

### Combats

Une émulation de Vim sur une ou plusieurs lignes : mouvements, opérateurs <kbd>d</kbd> et <kbd>c</kbd>, <kbd>r</kbd>, <kbd>x</kbd>, insertion (<kbd>i</kbd> <kbd>a</kbd> <kbd>I</kbd> <kbd>A</kbd> <kbd>o</kbd> <kbd>O</kbd>), <kbd>u</kbd>, <kbd>.</kbd> et comptes. La feuille de route prévoit de la remplacer par un vrai Vim (Neovim embarqué ou vim.wasm).

## Les tests

`tests/lancer.sh` exécute le moteur dans Node :

| Script | Vérifie |
|---|---|
| `parcours.js` | une partie complète de Petit-Octet, jusqu’à la fin du chapitre |
| `combats.js` | les deux combats, la corruption, l’intégrité, `:q!` |
| `dialogues.js` | l’ordre des scènes et les routines installées |
| `solveur-minimum.js` | le minimum de frappes de Petit-Octet (48) par recherche en largeur, puis la route rejouée pour l’étoile d’or |
| `insertion.js` | une partie complète du District Insertion, avec <kbd>Effacer</kbd>, les routines manquantes et les trois combats |
| `combats-insertion.js` | que l’objectif de chaque combat du District Insertion est le minimum possible (IDA\*) |
| `solveur-insertion.js` | le minimum de frappes du District Insertion (78), puis la route rejouée |

```sh
./tests/lancer.sh
python3 -m http.server 8000 --directory site   # puis http://localhost:8000/
```

## Publication

`.github/workflows/pages.yml` se lance à chaque push sur `main` (ou à la main) : il passe les tests, puis publie `site/` sur GitHub Pages. Dans les réglages du dépôt, *Settings → Pages → Source* doit valoir *GitHub Actions*.
