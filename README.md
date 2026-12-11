# Vimopolis · Curseur

**Curseur** est un RPG néon où l’on apprend Vim en jouant. Vous incarnez **Cursy**, un petit curseur, le dernier programme qui clignote encore dans **Vimopolis**, une ville-terminal tenue par la Famiglia Puntatore. Vous traversez la ville avec les touches de Vim, vous déboguez les glitchs en réparant leurs mots, et des simulateurs cachés installent de nouvelles routines.

▶ **Jouer** : <https://lunik.github.io/Vimopolis/jeu/>

## Ce que contient le dépôt

| Chemin | Rôle |
|---|---|
| [`site/`](site/) | Le site publié sur GitHub Pages : accueil, jeu, planche de personnages, design. Pur HTML, CSS et JavaScript, sans dépendance ni étape de build. |
| [`site/jeu/`](site/jeu/index.html) | La démo jouable, seule sur sa page : Petit-Octet et le District Insertion. Le moteur de jeu vit dans `<script id="moteur">`, sans accès au DOM, pour être testé dans Node. |
| [`site/concept/`](site/concept/index.html) | Le concept en une page : lore, boucle de jeu, glitchs, simulateurs, quartiers, direction artistique et suite. |
| [`site/personnages/`](site/personnages/index.html) | La planche de character design : portraits, sprites de carte, silhouettes, expressions, versions holo. |
| [`site/design/`](site/design/index.html) | L’identité visuelle : palette, typographies, touches, dialogues, interface, accessibilité. |
| [`docs/`](docs/) | Le dossier de conception en Markdown : pitch, univers, personnages, gameplay, zones, direction artistique, écriture, technique, feuille de route. |
| [`tests/`](tests/) | Les tests du moteur, lancés par la CI avant chaque publication. |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Teste puis publie `site/` sur GitHub Pages à chaque push sur `main`. |

## Lancer en local

Aucune installation : ouvrez `site/index.html` dans un navigateur, ou servez le dossier pour avoir les mêmes chemins qu’en ligne :

```sh
python3 -m http.server 8000 --directory site
# puis http://localhost:8000/
```

## Tester

Les tests rejouent le moteur du jeu dans Node 18 ou plus récent :

```sh
./tests/lancer.sh
```

Ils vérifient le parcours complet des deux zones, les combats (fuite et défaite), la rotation des dialogues, que les objectifs des combats du District Insertion sont minimaux, et que le minimum de frappes de chaque zone (48 et 78, les seuils de l’étoile d’or) est juste, en le recalculant par un solveur.

## Publier

Le workflow [`pages.yml`](.github/workflows/pages.yml) publie à chaque push sur `main`. À activer une fois dans le dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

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
