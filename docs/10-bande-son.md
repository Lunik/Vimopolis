# 10. Bande-son

Toute la musique et tous les bruitages sont **synthétisés dans le navigateur** (Web Audio) : aucun fichier son, donc rien à télécharger, un site qui reste léger et qui joue hors ligne. La partition est une donnée (`src/jeu/affichage/audio/partitions/`), le moteur du jeu n’en sait rien.

## Identité

Une synthwave sombre et nette, entre chiptune et néon : basses en saturation douce, pads larges, arpèges à écho, cuivres synthétiques. **Chaque endroit a sa propre musique** (tonalité, tempo, accords et mélodie), pour savoir où l'on est à l'oreille : le menu, chaque zone, et chaque personnage quand il parle.

Sous chaque thème, une petite voix **8 bits** arpège l'accord de chaque mesure à toute allure (une note par triple-croche, calée sur la grille du tempo) sur une onde carrée étroite (25 %), comme les « accords » des consoles d'autrefois. Elle se tait en combat pour laisser la place aux percussions.

Le mixage joue la synthwave : pads et arpèges « pompent » sous la grosse caisse (sidechain), la basse est légèrement saturée, le pad est étalé en stéréo et le lead est une dent de scie triple à filtre à enveloppe, doublé à l'octave grave.

## Le menu et les zones

Le menu et l'accueil ont leur thème, qui ne se joue nulle part ailleurs ; les zones ont chacune le leur. Les huit mesures bouclent, et un roulement de caisse claire relance la boucle.

| Thème | Quand | Tonalité | Tempo | Accords | Caractère |
|---|---|---|---|---|---|
| Menu | splash, accueil, choix des zones | mi mineur | 92 | Em9, Cmaj7, Am9, Bsus4, puis Em9, Cmaj7, Dadd9, Bsus4 | Un ciel de néon avant d'entrer dans la ville : lent, suspendu, mélodie rare qui monte vers un si aigu sans conclure. |
| Petit-Octet | zone 1 | la mineur | 116 | Am9, Fmaj7, Cmaj9, G6, puis Am9, Fmaj7, Gsus4, E7sus4 | Une ville qui s'éveille. Un appel qui monte (l'arpège de la mineur, saut au la aigu), deux phrases, un mi aigu tenu comme un cri. Basse qui roule. |
| District Insertion | zone 2 | ré majeur | 124 | Dmaj9, Bm7, Gmaj7, Asus4, puis Dmaj9, Em7, Gmaj7, A7sus4 | Plus clair, une lumière lime : gammes et sauts de tierces, syncopes, mélodie qui reste en l'air sur un mi aigu. Basse en contretemps. |
| Marché des Opérateurs | zone 3 | sol mineur | 132 | Gm9, E♭maj7, Cm9, D7sus4, puis Gm9, B♭maj7, Am7♭5, D7 | Un marché couvert à la criée. La mélodie fait le commissaire-priseur : trois fois la même note avant de retomber, comme une annonce qu'on rejoue, et un ré aigu tenu, adjugé. Basse en contretemps. |
| Quartier Visuel | zone 4 | fa lydien | 120 | Fmaj7♯11, G6, Em7, Am9, puis Fmaj7♯11, Dm9, G6, Cmaj9 | Des galeries sous les écrans géants. Le si naturel, la quarte augmentée du lydien, garde la ville en suspens. La mélodie choisit d'abord : elle pose une note, s'étend par degrés jusqu'à l'autre bout, revient d'un saut (comme <kbd>o</kbd> dans une sélection) et finit sur un mi aigu tenu. |
| Coffres des Registres | zone 5 | ré dorien | 100 | Dm9, B♭maj7, Gm9, A7sus4, puis Dm9, Fmaj7, Gm9, A7sus4 | Des chambres fortes sous le Grand Écran, un écho long comme un couloir de casiers : la mélodie ouvre un coffre, puis un autre, et revient à la note de départ. |
| Spire de Commande | à venir | | | (thème de Petit-Octet, en attendant le sien) | |

Dans une zone, les états montent en intensité en ajoutant des pistes (strates verticales) ; le changement prend effet au prochain temps.

| État | Quand | Pistes |
|---|---|---|
| Titre | splash et accueil | pad, accord 8 bits, basse douce, arpège, mélodie complète, batterie douce |
| Menu | choix des zones | pad, accord 8 bits, basse douce, mélodie clairsemée |
| Ville | mode Normal | + batterie douce |
| Insertion | mode Insertion (lime) | basse 8es, arpège, mélodie clairsemée et sa doublure, batterie quatre temps |
| Simulateur | Simulateur de bond | basse, arpège, batterie douce |
| Combat | glitch (magenta) | basse en doubles-croches, accents de cuivre, arpège rapide, batterie serrée |
| Boss | la Boucle infinie, le Répétiteur, le Golem, l’Archiviste, Don Puntatore | combat + thème de Don Puntatore (tritone) |
| Victoire | combat gagné, fin de zone, bilan | pad, arpège, mélodie complète + fanfare (la zone, en triomphe) |
| Défaite | combat perdu | pad grave seul + chute en trois notes |

## Les thèmes des personnages

Quand un dialogue est à l'écran, **c'est le thème de qui parle qui joue**, en fond, quatre mesures qui bouclent. Le passage de l'un à l'autre est un fondu enchaîné (voir ci-dessous), d'un personnage à l'autre comme au retour à la zone. Dès que le dialogue se ferme, la musique de la zone reprend. Son interlocuteur fixe aussi la hauteur du « blip » de la machine à écrire. Un terminal joue le thème de son propriétaire, avec un blip une quarte plus bas. Une borne, un sas, un panneau ou une machine n'ont pas de thème : la zone continue de jouer.

| Personnage | Tonalité, tempo | Timbre | Idée |
|---|---|---|---|
| Root (ses hologrammes et son terminal) | do majeur, 84 | pluck | lent et chaud, une mélodie qui descend se poser |
| Katia (son hologramme et son terminal) | do majeur, 128 | arpège carré | espiègle, qui sautille, caisse douce |
| Ping | sol majeur, 100 | pluck | ritournelle de ferme, sans batterie |
| Don Puntatore (et son hologramme) | la mineur, 96 | cuivre grave | un tritone qui gronde, caisse lourde |
| Néko-chan | ré majeur, 110 | cloche FM | holographique, un pad qui scintille |
| Système | la mineur, 120 | sinus | froid et numérique, bips sur un accord 8 bits |
| Glitchs | mi mineur, 140 | arpège carré | un motif qui bégaie et monte d'un demi-ton, caisse de combat |

## Les transitions

Passer d'un thème à l'autre ne coupe jamais net : c'est une bascule sur la grille des temps, pour garder une cohérence sonore.

- **Sur un temps** : la bascule attend le prochain temps (au plus un temps, soit une demi-seconde environ), donc les pulsations des deux thèmes tombent ensemble.
- **Fondu enchaîné** : pendant un temps, l'ancien thème continue de jouer en s'effaçant pendant que le nouveau démarre à sa première mesure en s'imposant. Les courbes sont à puissance constante (cos et sin), sans creux au milieu.
- **Tempo qui glisse** : les deux thèmes ne sont pas au même tempo ; le tempo commun glisse de l'un à l'autre sur deux temps, sans à-coup.
- **Une voie par thème** : chaque thème joue sur sa voie, qu'on fond d'un bloc ; les notes qui résonnent encore (la queue d'un pad) ne reviennent pas après le fondu.
- **Écho calé sur le tempo** : le retard de l'écho est une croche pointée, recalculée à chaque changement de tempo ; chaque répétition tombe sur la grille des doubles-croches au lieu de répéter la mélodie en décalé.
- **Dans le même thème**, un changement de couche (ville vers combat) ajoute ou retire des pistes sur un temps, sans fondu.

## Bruitages

Un bruitage est une petite liste de bips (forme d’onde, hauteur, glissando, durée, bruit) : voir `sons.ts`. Pas, bond, mur, refus, dalle posée, entrée et sortie du mode Insertion, commande tapée, bloc désintégré, chute dans le flux, coup, morsure, fuite, navigation dans les menus, nouvelle routine, niveau, étoile d’argent et d’or, alerte de combat.

## Écouter sur le site

Les pages [Design](https://lunik.github.io/Vimopolis/design/) et [Personnages](https://lunik.github.io/Vimopolis/personnages/) ont des boutons pour écouter les thèmes (menu, zones et leurs couches, personnages), les bruitages et les fanfares. Un seul thème joue à la fois, en changer fait le même fondu enchaîné que dans le jeu, et la musique s'arrête en quittant la page. Le code est dans `audio/apercu.ts` et `src/commun/Ecouter.tsx`.

## Réglages et accessibilité

- Un interrupteur et deux curseurs (musique, bruitages) dans la navigation, retenus dans `curseur.audio.v1`.
- Rien ne sonne avant le premier geste du joueur (règle des navigateurs) ; la musique s’arrête en quittant le jeu et se suspend quand l’onglet est caché.
- Le son n’est jamais la seule information : chaque signal sonore a son équivalent visuel.

## Technique

- `contexte.ts` : contexte audio, deux bus (musique, bruitages), limiteur, écho, réverbération.
- `synthes.ts` : les voix (basse, pad, arpège, lead, cuivre, pluck, cloche FM) et la batterie.
- `sequenceur.ts` : lit les thèmes sur l’horloge audio, avec un minuteur de 25 ms qui programme 150 ms à l’avance ; un changement de couche ou de thème prend effet sur un temps ; pour un thème, c’est un fondu enchaîné (voir les transitions ci-dessous).
- `chef.ts` : fonctions pures, testées dans Node ; `etatMusical` choisit le thème (menu, zone ou personnage) et la couche, `evenements` compare deux instantanés du jeu et liste les bruitages.
- `index.ts` : lit le jeu après chaque changement (`rafraichir`) ; le moteur n’est pas modifié.
- `partitions/` : `themes.ts` (menu et zones), `personnages.ts` (un thème par personnage), `construire.ts` (les pistes à partir d’une grille d’accords et d’une mélodie).
- Les partitions s’écrivent en notation texte (`a3+c4+e4:16`, `k . h .`) : voir `partitions/notation.ts`.

## Pistes pour la suite

- Thèmes propres aux quatre zones à venir, et variations d’une même zone au fil de la quête.
- Un mode « bande-son seule » sans bruitages, et une version simplifiée pour les écrans de bilan.
- Enregistrer des stems pour le thème principal si la synthèse atteint sa limite.
