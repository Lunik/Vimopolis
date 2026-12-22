# 6. Direction artistique

La version illustrée de ce chapitre est la page [Design](https://lunik.github.io/Vimopolis/design/) ; les personnages sont dessinés sur la [planche](https://lunik.github.io/Vimopolis/personnages/).

## Ambiance

Une synthwave de terminal : la nuit d’une ville-écran, des néons qui tracent les rues, une grille d’horizon. Lisible avant d’être spectaculaire : chaque lueur porte une information.

## Palette : une couleur, un seul sens

Les valeurs font foi dans les jetons de design (`design/tokens/couleurs.tokens.json`) ; le site et les dessins en sont tirés.

| Couleur | Valeur | Sens, et seulement celui-là |
|---|---|---|
| Cyan | `#2ef2ff` | Cursy, le curseur, le mode Normal, ce qu’on contrôle |
| Magenta | `#ff2bd6` | la corruption, les glitchs, le mode combat |
| Ambre | `#ffc23d` | le canal (parler, lire), les étoiles, les récompenses |
| Violet | `#a970ff` | la Famiglia et Don Puntatore |
| Lime | `#b6ff3b` | le mode Insertion, une touche tout juste apprise, la réussite |
| Rouge | `#ff3b5c` | le danger immédiat : intégrité basse, délai qui expire |
| Glace | `#e6f2ff` | le texte courant, jamais de blanc pur |
| Nuit | `#05061a` | le fond |
| Bleus de structure | `#1b1e52`, `#3a3f86` | les corps, les murs, les cadres |

- La couleur n’est jamais le seul signal : un mode s’affiche aussi en toutes lettres, une étoile a deux formes (argent, or).
- Pas de dégradé entre deux sens. Un halo reprend la couleur de son objet.
- Un même objet peut changer de couleur quand il change de sens : aux Coffres des Registres, un coffre vide est en bleu de structure, comme les murs, et passe au cyan quand il garde une copie. Sa lettre reste écrite dans les deux cas.
- Contraste d’au moins 4,5:1 pour le texte sur la nuit.

## Typographies

| Rôle | Police | Usage |
|---|---|---|
| Titres | Chakra Petch | titres, noms des personnages, ligne de mode |
| Texte | Atkinson Hyperlegible | dialogues, consignes, documentation |
| Code | JetBrains Mono | touches, lignes de combat, compteurs |

## Les touches

Une touche s’écrit toujours comme une touche de clavier (`<kbd>`), jamais en texte brut : <kbd>d</kbd><kbd>w</kbd>, <kbd>Maj</kbd><kbd>k</kbd>. Une touche par capuchon ; une combinaison s’écrit en capuchons accolés. Les libellés sont en français (<kbd>Maj</kbd>, <kbd>Entrée</kbd>, <kbd>Échap</kbd>).

## Les dialogues

Une seule boîte pour tout le monde : cadre néon, nom dans la couleur du personnage, portrait à gauche.

- **En personne** : cadre plein.
- **En hologramme** (« · holo » dans le nom) : cadre en pointillés et portrait projeté : teinte de la couleur du personnage, lignes de balayage, bande qui défile, scintillement, socle de projecteur. Néko-chan, hologramme de nature, garde son dessin normal.
- **Sans visage** (borne, simulateur, sas, butin) : un moniteur sans pied dont l’écran affiche un signe : `i`, `[w]`, `+1`, `#` ou un `>_` qui clignote.

## Les personnages : un seul dessin, deux échelles

Chaque personnage est dessiné une fois, en vectoriel, dans une boîte de 100 unités. Le même code produit le sprite de la carte, le portrait de dialogue et la planche.

1. **Une silhouette lisible en 16 pixels** : on reconnaît chacun à sa forme seule (le chapeau de Katia, le fedora du Don, le casque de Ping).
2. **Un trait néon de sa couleur**, sur un corps en bleus de structure.
3. **Pas de détail qui ne se lit pas** : ni texte, ni logo, ni accessoire ambigu.
4. **L’expression par le visage et la posture** : six humeurs (neutre, joie, surprise, colère, ruse, inquiétude), choisies d’après la réplique.

## L’interface

- **HUD** : niveau, intégrité, frappes de la zone, quête en cours ; à partir du Marché, le registre ; aux Coffres des Registres, les coffres remplis, avec leur nom et leur contenu (`"a PONT  "b RAIL`).
- **Ligne de mode**, comme dans Vim : NORMAL en cyan, COMBAT en magenta, INSERTION en lime, CANAL en ambre.
- **Clavier virtuel** : touche inconnue éteinte, touche apprise allumée, touche tout juste gagnée qui pulse en lime.

## Identité sonore

Le son suit les mêmes règles que l’image : **une couleur, un seul sens** devient **un lieu, une musique**. Détail complet dans [la bande-son](10-bande-son.md).

- **Palette sonore** : une synthwave sombre et nette, entre chiptune et néon. Basses légèrement saturées, pads larges et « pompés » sous la grosse caisse, arpèges à écho, cuivres synthétiques. Tout est synthétisé dans le navigateur, sans fichier son.
- **Signature** : sous chaque thème, une petite voix 8 bits arpège l’accord de la mesure sur une onde carrée étroite, comme les consoles d’autrefois. C’est le fil qui relie tous les lieux.
- **Un lieu, une musique** : le menu, chaque zone et chaque personnage ont leur tonalité, leur tempo et leur mélodie. À l’oreille, on sait où l’on est (menu en mi mineur, Petit-Octet en la mineur, District Insertion en ré majeur, Marché des Opérateurs en sol mineur, Quartier Visuel en fa lydien, Coffres des Registres en ré dorien).
- **Le mode s’entend** : les couches s’ajoutent selon l’état. Ville : pad, basse douce, mélodie clairsemée. Insertion (lime) : arpège et batterie pleine, plus lumineux. Combat (magenta) : basse rapide et caisse dure. Victoire : pad, arpège et mélodie doublée. Défaite : un pad grave seul.
- **Les glitchs ont leur voix** : un arpège de carré qui bégaie et monte d’un demi-ton ; le Système, des sinus froids et numériques. Le héros n’a pas de thème : c’est le lead clair de la zone que l’on entend en jouant.
- **Sobre et lisible** : l’écho reste en retrait (jamais une seconde mélodie), le grave est réservé à la basse et à la grosse caisse, et les transitions se font en fondu enchaîné, calé sur le tempo.
- **Les bruitages** (pas, mur, bond, mode, coup, dégât, éclat, éclaboussure, menu) restent brefs et lisibles, un par action.

## Mouvement et accessibilité

| Élément | Mouvement | Avec `prefers-reduced-motion` |
|---|---|---|
| Lettres de Cursy | flottent en décalé | figées |
| Hologrammes | balayage, scintillement, glitch de bande | balayage fixe, sans scintillement |
| Fumée, curseur `>_` | dérive, clignotement | figés |
| Touche apprise | pulsation lime | contour lime fixe |

Le son se coupe et se règle dans la navigation, et ne porte jamais seul une information (voir [la bande-son](10-bande-son.md)).

Cibles tactiles d’au moins 44 px sur le clavier virtuel. Tout se joue au clavier ; rien ne demande la souris, et pour cause.
