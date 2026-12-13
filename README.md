# Vimopolis · Curseur

**Curseur** est un RPG néon, en français et en anglais, où l’on apprend Vim en jouant. Vous incarnez **Cursy**, un petit curseur, le dernier programme qui clignote encore dans **Vimopolis**, une ville-terminal tenue par la Famiglia Puntatore. Vous traversez la ville avec les touches de Vim, vous déboguez les glitchs en réparant leurs mots, et des simulateurs cachés installent de nouvelles routines.

▶ **Jouer** : <https://lunik.github.io/Vimopolis/jeu/>

## Ce que contient le dépôt

| Chemin | Rôle |
|---|---|
| [`src/`](src/) | L’application React (Vite, TypeScript), installable hors ligne (PWA) : accueil, jeu, planche de personnages, design, concept. |
| [`src/jeu/logique/`](src/jeu/logique/) | La logique du jeu : Vim, ville, combats, simulateur, zones, code de progression. Sans accès au DOM, pour être testée dans Node. |
| [`src/jeu/assets/`](src/jeu/assets/) | Les dessins du jeu : les personnages, et les tuiles, glitchs et décors de la ville. |
| [`src/jeu/affichage/`](src/jeu/affichage/) | L’affichage du jeu : composants React, état de l’interface, rendu canvas, calques SVG, styles. |
| [`src/i18n/`](src/i18n/) | Tous les textes affichés, en français et en anglais (i18next). La langue suit le navigateur, ou le choix FR/EN de la navigation. |
| [`src/pages/`](src/pages/) | Les pages annexes : accueil, concept, design, planche de personnages. |
| [`design/`](design/) | Les jetons de design au format DTCG (couleurs, thèmes, polices) et le script qui en dérive tout le style du site. |
| [`public/`](public/) | Les icônes de l’application, générées depuis `public/icone.svg`. |
| [`docs/`](docs/) | Le dossier de conception en Markdown : pitch, univers, personnages, gameplay, zones, direction artistique, écriture, technique, feuille de route. |
| [`tests/`](tests/) | Les tests (Vitest) : complétion des niveaux, minimums de frappes, code de progression, textes. Lancés par la CI avant chaque publication. |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Vérifie, teste et construit à chaque push et pull request ; publie sur GitHub Pages depuis `main`. |

## Lancer en local

Il faut Node 22 (voir `.nvmrc`) :

```sh
npm ci
npm run dev        # serveur de développement, http://localhost:5173/Vimopolis/
npm run build      # construit dist/
npm run preview    # sert dist/ comme en ligne
npm run tokens     # régénère les styles après un changement dans design/tokens/
```

## Tester

```sh
npm test
```

Les tests (Vitest) rejouent le moteur dans Node, en français puis en anglais ; `npm run test:watch` les relance à chaque modification. Ils vérifient le parcours complet des deux zones, les combats (fuite et défaite), la rotation des dialogues, que les objectifs des combats du District Insertion et du Marché des Opérateurs sont minimaux, que le petit Vim des combats fait comme le vrai (texte, curseur, registre), que le minimum de frappes de chaque zone (48 et 78, les seuils de l’étoile d’or) est juste en le recalculant par un solveur, que les codes de progression de l’ancien site restent valides, que tout se joue aussi en anglais, et que les textes français et anglais se correspondent.

## Publier

Le workflow [`pages.yml`](.github/workflows/pages.yml) publie `dist/` à chaque push sur `main`. À activer une fois dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

## Le dossier de conception

1. [Pitch](docs/01-pitch.md)
2. [Univers et lore](docs/02-univers.md)
3. [Personnages](docs/03-personnages.md)
4. [Gameplay](docs/04-gameplay.md)
5. [Zones](docs/05-zones.md)
6. [Direction artistique](docs/06-direction-artistique.md)
7. [Écriture et ton](docs/07-ecriture.md)
8. [Technique](docs/08-technique.md)
9. [Feuille de route](docs/09-feuille-de-route.md)
10. [Bande-son](docs/10-bande-son.md)
