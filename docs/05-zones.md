# 5. Zones

Chaque quartier enseigne une famille de commandes et la transforme en routine. L’ordre suit celui dans lequel on apprend Vim, et chaque routine rouvre des zones déjà visitées, comme dans un metroidvania.

| # | Quartier | Notions de Vim | Routine dans la ville | Boss | État |
|---|---|---|---|---|---|
| 1 | **Petit-Octet** | <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd>, comptes, <kbd>x</kbd>, <kbd>f</kbd>, <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd>, <kbd>d</kbd><kbd>w</kbd>, <kbd>r</kbd> | se déplacer, désintégrer, bondir par-dessus le flux | le glitch écho | jouable |
| 2 | **District Insertion** | <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd>, <kbd>Échap</kbd> | écrire des passerelles dans les lignes vides, ouvrir des lignes | la Boucle infinie, qui n’échappe jamais | jouable |
| 3 | **Marché des Opérateurs** | <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + mouvements, objets de texte, <kbd>.</kbd> | découper, copier, recâbler, rejouer un geste | le Répétiteur | jouable |
| 4 | **Quartier Visuel** | <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>~</kbd>, <kbd>&gt;</kbd> <kbd>&lt;</kbd>, insertion en bloc | choisir avant d’agir, réaligner des rangées, déplacer des pans entiers d’immeubles | le Golem | jouable |
| 5 | **Coffres des Registres** | <kbd>"</kbd><kbd>a</kbd>, <kbd>"</kbd><kbd>0</kbd>, <kbd>"</kbd><kbd>_</kbd> (puis, plus tard, <kbd>"</kbd><kbd>Maj</kbd><kbd>a</kbd>, macros <kbd>q</kbd><kbd>a</kbd>…<kbd>@</kbd><kbd>a</kbd> et marques <kbd>m</kbd><kbd>a</kbd>) | mémoires nommées qu’une coupe n’écrase pas | l’Archiviste | jouable |
| 6 | Spire de Commande | <kbd>/</kbd>, `:s`, `:g`, `:normal` | se téléporter par recherche, réécrire tout un quartier | Don Puntatore | à venir |

## Petit-Octet, la zone 1

### Déroulé

1. **Contacter Root** dans sa planque. Il installe les comptes, puis Néko-chan l’encourage. Si l’on va d’abord chez Katia, Root donne quand même les comptes plus tard : aucun ordre ne bloque.
2. **Trouver la camarade Katia**, à l’atelier de patchs, à l’est. Elle installe <kbd>x</kbd>. Don Puntatore s’invite en hologramme.
3. **Désintégrer le bloc corrompu** au nord avec <kbd>x</kbd>.
4. **Déboguer le glitch parasite**, rue du Nord : *le chqat doort* → *le chat dort*. Il lâche l’implant relatif.
5. **Réussir le Simulateur de bond**, qui installe <kbd>w</kbd> et <kbd>b</kbd>.
6. **Franchir le flux** par le relais de la 8ᵉ ligne, conseillé par Ping.
7. **Déboguer le glitch écho** : *le pont pont est soljde* → *le pont est solide*.
8. **Infiltrer la tour Puntatore** par son sas. Fin du chapitre 1.

### L’étoile d’or : 53 frappes

L’or se gagne sous un seuil, pas au minimum : la route de référence plus 10 % de marge. Elle fait 48 frappes, le minimum prouvé par la première version des étoiles, qui gardait un solveur ; 48 reste le plancher des codes de progression. `tests/etoiles.test.ts` la rejoue :

```
h h j K | 6l K | 4h 4k x | 3k | fqxfox | 3k 4l K | e 9e 7l | l 5j 2w | 2k w | wdwfjri | 2k K
```

Le passage chez Root est obligatoire pour obtenir les comptes, sans lesquels la route est bien plus longue. L’écho se résout en 7 frappes : <kbd>w</kbd> <kbd>d</kbd><kbd>w</kbd> <kbd>f</kbd><kbd>j</kbd> <kbd>r</kbd><kbd>i</kbd>.

## Le District Insertion, la zone 2

La Famiglia a effacé la moitié des rues du quartier. Là où il n’y a plus rien, la ville affiche une **ligne vide**, marquée « ~ » comme les lignes qui suivent la fin d’un fichier dans Vim. On ne la traverse pas, on l’écrit : en mode Insertion, chaque lettre tapée pose une dalle, et la lettre reste gravée dessus. Cursy devient une barre, comme le curseur de Vim en Insertion, et la ligne de mode affiche « -- INSERTION -- ».

| Touche | Dans la ville |
|---|---|
| <kbd>i</kbd> | écrire juste avant le curseur, vers l’ouest |
| <kbd>a</kbd> | écrire juste après le curseur, vers l’est |
| <kbd>Maj</kbd><kbd>i</kbd> | filer au début de la rue, puis écrire vers l’ouest |
| <kbd>Maj</kbd><kbd>a</kbd> | filer au bout de la rue, puis écrire vers l’est |
| <kbd>o</kbd> / <kbd>Maj</kbd><kbd>o</kbd> | ouvrir une ligne en dessous / au-dessus, puis écrire vers l’est |
| <kbd>Effacer</kbd> | retirer la dernière dalle de l’insertion en cours |
| <kbd>Échap</kbd> | revenir en mode Normal ; tant qu’on ne l’a pas fait, <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd> s’écrivent au lieu de déplacer |

On démarre avec toutes les routines de Petit-Octet (comptes, <kbd>x</kbd>, <kbd>w</kbd> et <kbd>b</kbd>, l’implant relatif), au niveau 3.

### Déroulé

1. **Retrouver la camarade Katia** sur le quai. Elle installe <kbd>i</kbd> et <kbd>a</kbd>.
2. **Écrire la passerelle du quai** : au bord, <kbd>a</kbd>, trois lettres, <kbd>Échap</kbd>.
3. **Déboguer le glitch lacune** : *la ue est vde* → *la rue est vide*, objectif 9 frappes.
4. **Rejoindre Ping**, au nord. Il installe <kbd>Maj</kbd><kbd>a</kbd> et <kbd>Maj</kbd><kbd>i</kbd> : « Le milieu, c’est pour les touristes. »
5. **Écrire la passerelle du bout de la rue** avec <kbd>Maj</kbd><kbd>a</kbd>, désintégrer un bloc corrompu avec <kbd>x</kbd>.
6. **Franchir le flux** avec <kbd>b</kbd> et **déboguer le glitch tronqueur** : *ue sans fi* → *rue sans fin*, objectif 6 frappes.
7. **Rejoindre la place** à l’ouest avec <kbd>Maj</kbd><kbd>i</kbd> et lire le **terminal de Root**, qui installe <kbd>o</kbd> ; Néko-chan ajoute <kbd>Maj</kbd><kbd>o</kbd>.
8. **Ouvrir une ligne** vers la tanière, en contrebas : au bord sud-est de la place, <kbd>o</kbd>, trois lettres, <kbd>Échap</kbd>.
9. **Déboguer la Boucle infinie**, un combat sur plusieurs lignes : *tant que vrai / tourner* → *tant que vrai : / ␣␣tourner / sortir*, objectif 17 frappes.
10. **Prendre l’ascenseur de la Famiglia**. Fin du chapitre 2 ; Don Puntatore donne rendez-vous au Marché des Opérateurs.

### L’étoile d’or : 86 frappes

Comme pour Petit-Octet : la route de référence, 78 frappes (le minimum prouvé par l’ancien solveur, et le plancher des codes), plus 10 %. Les trois combats se jouent avec leur solution minimale, prouvée par une recherche IDA\* (`tests/combats-insertion.test.ts`). La route (« +3 » : trois lettres quelconques, « ⎋ » : <kbd>Échap</kbd>) :

```
2l K | w a+3⎋ | w (lacune) | w 3k K | A+3⎋ | l 3k x 2k | b (tronqueur) | I+4⎋ | b j K | w j o+3⎋ | w (Boucle) | 4l K
```

Les combats se déclenchent sur les <kbd>w</kbd> et <kbd>b</kbd> marqués, et se jouent en 9, 6 et 17 frappes. Comme à Petit-Octet, <kbd>w</kbd> et <kbd>b</kbd> filent jusqu’au bout de la rue quand il n’y a pas de flux à franchir. Parler à Ping coûte une frappe et en rend deux : <kbd>Maj</kbd><kbd>a</kbd> remplace <kbd>w</kbd> <kbd>a</kbd>, <kbd>Maj</kbd><kbd>i</kbd> remplace <kbd>b</kbd> <kbd>i</kbd>. Pour la dernière ligne, il faut se placer au bord sud-est de la place : chaque case plus à l’ouest coûte une lettre de plus.

## Le Marché des Opérateurs, la zone 3

Le marché couvert de Vimopolis, où l’on échangeait autrefois des routines à la criée. La Famiglia l’a racheté : les allées croulent sous des caisses de souris invendues, ses gars ont coupé les passerelles aux ciseaux, et des dalles « CLIC » barrent les passages. Don Puntatore l’avait annoncé : « il faudra couper, copier, recoller ».

Le quartier enseigne la grammaire de Vim : une commande se compose d’un **opérateur**, ce qu’on fait, suivi d’un **mouvement**, jusqu’où on le fait.

### La règle de la zone

> **Un opérateur agit sur tout ce que son mouvement aurait traversé.**

Dans la ville, une **file de caisses** contiguës est un **mot**. On monte sur la première caisse : comme le bloc corrompu de Petit-Octet, elle retient Cursy. De là, <kbd>x</kbd> n’en retire qu’une, <kbd>d</kbd><kbd>w</kbd> efface la file entière.

| Touche | Dans la ville |
|---|---|
| <kbd>0</kbd> / <kbd>$</kbd> | filer au début / au bout de la rue, comme <kbd>Maj</kbd><kbd>i</kbd> et <kbd>Maj</kbd><kbd>a</kbd> mais sans passer en Insertion ; une caisse ou un glitch arrête la course |
| <kbd>d</kbd> + mouvement | désintégrer ce que le mouvement traverse : <kbd>d</kbd><kbd>w</kbd> une file de caisses, <kbd>3</kbd><kbd>d</kbd><kbd>w</kbd> trois files de suite, <kbd>d</kbd><kbd>$</kbd> toutes les caisses jusqu’au bout de la rue (ou jusqu’au premier glitch), <kbd>d</kbd><kbd>0</kbd> jusqu’au début |
| <kbd>d</kbd><kbd>d</kbd> | vider toute la rue où se tient Cursy, d’un mur à l’autre |
| <kbd>y</kbd> + mouvement (<kbd>y</kbd><kbd>w</kbd>, <kbd>y</kbd><kbd>$</kbd>…), <kbd>y</kbd><kbd>y</kbd> | copier ce que le mouvement traverse (dalles écrites, caisses) dans le **registre**, sans y toucher |
| <kbd>p</kbd> / <kbd>Maj</kbd><kbd>p</kbd> | poser le contenu du registre sur la ligne vide ou la faille, à l’est / à l’ouest de Cursy ; sur une ligne vide, tout se traverse une fois posé ; au-dessus de la faille, seule une dalle écrite tient |
| <kbd>c</kbd> + mouvement (<kbd>c</kbd><kbd>w</kbd>, <kbd>c</kbd><kbd>$</kbd>…) | arracher ce que le mouvement traverse et passer aussitôt en Insertion pour écrire à sa place |
| <kbd>.</kbd> | rejouer le dernier changement depuis la case de Cursy : un <kbd>d</kbd><kbd>w</kbd>, un <kbd>p</kbd>, un <kbd>c</kbd><kbd>w</kbd> avec son texte |

Le HUD affiche le registre (`"` suivi de son contenu) et la touche en attente d’un mouvement (« d… », comme un compte). Comme dans Vim, <kbd>d</kbd> remplit lui aussi le registre, et un <kbd>d</kbd> de trop écrase ce qu’on venait de copier : un piège voulu, qui prépare les Coffres des Registres.

**La faille** (case `V`) coupe le marché en deux rives. Ce n’est pas une ligne vide : on ne l’écrit pas, les lettres tapées y tombent (<kbd>a</kbd>, <kbd>i</kbd>, <kbd>o</kbd> sont refusés au bord, avec un message). Seule une dalle déjà écrite, copiée avec <kbd>y</kbd> puis posée avec <kbd>p</kbd> ou <kbd>Maj</kbd><kbd>p</kbd>, y tient ; des caisses posées y tombent. Sans elle, le joueur franchirait les coupures en tapant quatre lettres, et ni <kbd>y</kbd> ni le piège du registre ne serviraient.

Les dalles « CLIC » de la Famiglia sont posées sur le vide et on ne marche pas dessus. <kbd>d</kbd><kbd>w</kbd> les arrache mais laisse une ligne vide à écrire (<kbd>a</kbd>, lettres, <kbd>Échap</kbd>) ; <kbd>c</kbd><kbd>w</kbd> fait les deux d’un coup. Et une fois un <kbd>c</kbd><kbd>w</kbd> tapé avec son texte, <kbd>.</kbd> le rejoue en une frappe sur la dalle suivante : c’est la leçon du quartier.

On démarre avec toutes les routines des deux premières zones (comptes, <kbd>x</kbd>, <kbd>w</kbd> et <kbd>b</kbd>, l’implant relatif, le mode Insertion au complet), au niveau 5.

### Le plan

```
 RIVE OUEST                         │ faille │                RIVE EST
                                    │        │
 Belvédère ── allée des CLIC (c, .) ═══════════ Botnet ── Halle : le Répétiteur, monte-charge (sortie)
    │                               │        │
    └──── passerelle haute coupée (P) ══════ Usurpateur ── étal B (.)
                                    │        │                │
 La Criée : terminal de Root (y, p, P)       │              étal A (d 0)
    │       tronçon « PONT » ══ passerelle coupée (y w, p) ── rive est
    │                               │        │                │
 Ascenseur ── Katia (d, 0, $) ── caisses (d $) ── Swap       Serre : Ping (.)
```

Une faille traverse le marché du nord au sud. Sur le belvédère, un vieux panneau d’affichage (case `B`, dessinée comme les bornes holo, lue avec <kbd>K</kbd>) raconte le marché d’avant : une affichette de plus à chaque lecture, sans rien d’obligatoire. Le joueur la franchit trois fois : vers l’est en posant « PONT », vers l’ouest en le reposant sur la passerelle haute, et vers l’est encore par l’allée des CLIC. Chaque rive est faite de blocs d’immeubles et de petites places, et chaque obstacle est une courte file de 3 ou 4 cases, pas une rue entière.

![Carte du Marché des Opérateurs](maquettes/zone3-carte.png)

La carte est dessinée par le rendu du jeu. `tests/parcours-operateurs.test.ts` la joue de bout en bout, en français et en anglais, piège du registre compris.

### Déroulé

1. **Sortir de l’ascenseur de la Famiglia** et retrouver la camarade Katia, qui tient un étal juste à côté. Elle installe <kbd>d</kbd>, avec <kbd>0</kbd> et <kbd>$</kbd> : « <kbd>x</kbd>, c’est le marteau. <kbd>d</kbd>, c’est la scie. Tu dis quoi, et jusqu’où. »
2. **Désintégrer l’allée des caisses** : deux files de caisses jusqu’au Swap. <kbd>d</kbd><kbd>$</kbd> les efface toutes d’un coup, le glitch arrête la coupe.
3. **Déboguer le glitch Swap** : *le tarvail paie* → *le travail paie*, objectif 4 frappes (<kbd>f</kbd><kbd>a</kbd> <kbd>x</kbd> <kbd>p</kbd>).
4. **Lire le terminal de Root** à la Criée, au nord. Il installe <kbd>y</kbd> et <kbd>p</kbd> ; Néko-chan ajoute <kbd>Maj</kbd><kbd>p</kbd>.
5. **Réparer la passerelle coupée** : au bord de la faille, un tronçon intact, gravé « PONT ». <kbd>y</kbd><kbd>w</kbd> dessus, puis <kbd>p</kbd> au bord. Les caisses du registre, elles, tomberaient dans la faille.
6. **Rejoindre Ping à la Serre**, au sud de la rive est. Il installe <kbd>.</kbd> : « Un geste rejoué, c’est du loot gratuit. »
7. **Vider les deux étals** de la rive est : <kbd>d</kbd><kbd>0</kbd> sur le premier, monter, <kbd>.</kbd> sur le second.
8. **Déboguer le glitch Usurpateur** : *le mulot gagne* → *le clavier gagne*, objectif 11 frappes (<kbd>w</kbd> <kbd>c</kbd><kbd>w</kbd> clavier <kbd>Échap</kbd>). Il lâche le **module de recâblage**, <kbd>c</kbd>.
9. **Combler la passerelle haute**, à l’ouest, avec <kbd>Maj</kbd><kbd>p</kbd>. C’est le piège : le dernier <kbd>d</kbd> a mis les caisses de l’étal au registre, et elles tombent dans la faille. Il faut retourner recopier « PONT », puis revenir.
10. **Recâbler l’allée des CLIC**, depuis le belvédère : <kbd>c</kbd><kbd>w</kbd> sur la première dalle, quatre lettres, <kbd>Échap</kbd>, puis <kbd>.</kbd> sur la suivante.
11. **Déboguer le Botnet**, qui garde l’entrée de la Halle : *clic ouvrir / clic lire / clic copier / clic fermer* → *ouvrir / lire / copier / fermer*, objectif 8 frappes (<kbd>d</kbd><kbd>w</kbd> puis trois fois <kbd>j</kbd> <kbd>.</kbd>).
12. **Déboguer le Répétiteur**, le commissaire-priseur de la Halle : un combat sur plusieurs lignes (voir plus bas), objectif 27 frappes.
13. **Prendre le monte-charge**. Fin du chapitre 3 ; Don Puntatore donne rendez-vous au Quartier Visuel : « Tou sais couper, piccolo. Ma tou vois même pas ce que tou coupes. »

### Le Répétiteur, le boss

Le texte corrompu, puis le texte sain :

```
etal("souris")          etal("clavier")
etal("souris")          etal("clavier")
etal("souris")          etal("clavier")
etal("souris")          ouvrir()
fermer()
```

Le minimum est de 27 frappes. Le solveur trouve deux routes, vérifiées aussi dans un vrai Vim :

```
dd | ci"clavier⎋ | j. | j. | G | cwouvrir⎋
ci"clavier⎋ | j. | j. | j | cjouvrir()⎋
```

Il réunit tout le quartier : l’objet de texte <kbd>c</kbd><kbd>i</kbd><kbd>"</kbd> (qui cherche les guillemets plus loin sur la ligne), <kbd>.</kbd> pour les annonces répétées, et pour la ligne en trop, soit <kbd>d</kbd><kbd>d</kbd> suivi de <kbd>G</kbd> (la dernière ligne), soit <kbd>c</kbd><kbd>j</kbd>, qui remplace deux lignes par une.

En anglais, le texte est *stall("mouse")* → *stall("keypad")* et *close()* → *restart()*. Le nouveau mot ne dépasse pas l’ancien de plus d’une lettre : sinon, après <kbd>j</kbd>, le curseur tomberait derrière les guillemets et <kbd>.</kbd> ne trouverait plus rien à changer, en vrai Vim comme dans l’émulateur.

### Les objectifs

| Combat | Objectif | État |
|---|---|---|
| Swap | 4 | prouvé, retouches partielles comprises |
| Usurpateur | 11 | prouvé, retouches partielles comprises |
| Botnet | 8 | prouvé ligne par ligne |
| Le Répétiteur | 27 | prouvé ligne par ligne |

Les quatre combats sont écrits (`src/jeu/logique/zones/marche-operateurs/combats.ts`), en français et en anglais, avec les mêmes objectifs dans les deux langues. `tests/combats-operateurs.test.ts` les prouve avec un solveur qui cherche de changement en changement (`tests/aide/solveur-changements.ts`) :

- Entre deux changements, il calcule exactement le plus court chemin du curseur vers chaque position, avec tous les mouvements et leurs comptes.
- Il essaie toutes les commandes de l’émulateur depuis chaque position. Une recherche A\* s’arrête au premier texte sain ; sa borne inférieure compte les caractères qui manquent encore au texte.
- La preuve est relative à quatre règles, qui bornent la recherche :
  1. chaque changement rapproche le texte de la cible ;
  2. chaque lettre tapée en Insertion l’en rapproche aussi ;
  3. une copie prend un morceau de la cible ;
  4. ce qu’on tape d’une traite est un morceau d’une ligne de la cible.
- Sur plusieurs lignes, ces règles ne suffisent pas : l’espace des retouches partielles est trop grand. Le Botnet et le Répétiteur sont donc prouvés **ligne par ligne**, où chaque changement termine une ligne de la cible ou retire une ligne en trop. Le test vérifie aussi, sur la première et la dernière ligne de chaque combat, que les retouches partielles ne font pas mieux qu’un seul changement.

L’étoile d’or s’obtient en 148 frappes ou moins : la route de référence en fait 134 (`tests/etoiles.test.ts`), plus 10 % de marge. Le plancher des codes de progression est 50, la somme des objectifs prouvés des quatre combats.

### Ce que ça demande au moteur

- **Combats** : fait. L’émulateur retire les lignes avec <kbd>d</kbd><kbd>d</kbd> (et <kbd>d</kbd><kbd>j</kbd>, <kbd>d</kbd><kbd>G</kbd>…), copie avec <kbd>y</kbd> et <kbd>y</kbd><kbd>y</kbd>, colle avec <kbd>p</kbd> et <kbd>Maj</kbd><kbd>p</kbd>, et son registre distingue les lignes entières des morceaux de ligne.
- **Ville** : un opérateur en attente de son mouvement, le registre et le dernier changement dans l’état du jeu (et dans le code de progression), quatre cases nouvelles (caisse, dalle CLIC, auvent d’étal, faille), et <kbd>0</kbd> et <kbd>$</kbd> en ville, qui reprennent la course de <kbd>Maj</kbd><kbd>i</kbd> et <kbd>Maj</kbd><kbd>a</kbd>.
- **Solveurs** : le registre et le dernier changement agrandissent l’espace des états ; c’est la question ouverte de la feuille de route sur les quartiers trop grands.
- **Dessins et son** : les sprites de Swap, de l’Usurpateur, du Botnet et du Répétiteur, les caisses et les dalles CLIC, le thème du marché.

### Décisions

- On garde la troupe actuelle : Katia, Ping, Root et Néko-chan, sans personnage propre au Marché.
- La ville gagne <kbd>0</kbd> et <kbd>$</kbd>, pour <kbd>d</kbd><kbd>$</kbd>, <kbd>y</kbd><kbd>$</kbd> et <kbd>c</kbd><kbd>$</kbd>.
- Les objets de texte (<kbd>i</kbd><kbd>w</kbd>, <kbd>i</kbd><kbd>"</kbd>…) restent dans les combats : la ville n’a pas d’étals à vider de l’intérieur.
- Le piège du registre est voulu : un seul registre, que <kbd>d</kbd> et <kbd>c</kbd> écrasent comme <kbd>y</kbd>. Le jeu ne gronde pas : quand <kbd>p</kbd> pose autre chose que ce qu’on venait de copier, le journal montre ce qu’a écrasé le dernier <kbd>d</kbd>. Le tronçon « PONT » reste en place, il suffit de le recopier. Les Coffres des Registres (zone 5) apporteront la vraie parade, les registres nommés.


## Le Quartier Visuel, la zone 4

Le quartier des galeries et des écrans géants. La Famiglia y a ouvert son **Studio Glisser-Déposer** : tout a été déplacé à la souris, et tout est retombé de travers. Une rangée d’immeubles a glissé de deux cases, un pan d’immeuble a été découpé puis laissé en plan, les enseignes se sont rallumées en majuscules, et un **cadre de sélection en pointillés**, les « fourmis » de la souris, endort un glitch dans la cour du Chantier. Don Puntatore l’avait annoncé : « Tou vois même pas ce que tou coupes. Au Quartier Visuel, on verra si tou sais choisir. »

Au Marché, on disait l’opérateur, puis le mouvement. Ici, on fait l’inverse : on choisit d’abord, on voit ce qu’on a choisi, et on agit ensuite.

### La règle de la zone

> **On choisit d’abord, on agit ensuite. Ce qui est allumé sera touché, et rien d’autre.**

<kbd>v</kbd> pose une ancre sous Cursy. Ses mouvements allument ensuite la zone choisie, en **aplat cyan**, et la ligne de mode affiche `-- VISUEL --`, `-- VISUEL LIGNE --` ou `-- VISUEL BLOC --`. La touche suivante agit sur toute la zone allumée, et la sélection s’éteint.

En Visuel, Cursy reste au sol : c’est la **tête de sélection** qui se déplace, et c’est **Néko-chan**, l’hologramme de Root, qui la porte : elle flotte sur la case visée et survole les toits, les enseignes et les lignes vides. Sans cela, on ne pourrait jamais sélectionner une rangée d’immeubles, puisque Cursy ne marche pas dessus. Une rangée, dans la ville, va d’un mur d’enceinte à l’autre.

| Touche | Dans la ville |
|---|---|
| <kbd>v</kbd> + mouvements | allumer des cases dans l’ordre de lecture : sur plusieurs rangées, la fin de la première, les rangées du milieu en entier, le début de la dernière |
| <kbd>Maj</kbd><kbd>v</kbd> | allumer des rangées entières |
| <kbd>Ctrl</kbd><kbd>v</kbd> | allumer un rectangle |
| <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd> (avec un compte), <kbd>0</kbd> <kbd>$</kbd> | déplacer la tête de sélection |
| <kbd>o</kbd> | sauter à l’autre bout de la sélection |
| <kbd>~</kbd> | retourner les enseignes allumées dans la sélection |
| <kbd>d</kbd> | briser un cadre sélectionné exactement, ou découper un pan d’immeuble |
| <kbd>y</kbd> | copier un pan d’immeuble |
| <kbd>&gt;</kbd> / <kbd>&lt;</kbd> | pousser les rangées décalées de la sélection de deux cases vers l’est / l’ouest, avec un compte |
| <kbd>Ctrl</kbd><kbd>v</kbd> puis <kbd>Maj</kbd><kbd>i</kbd> / <kbd>Maj</kbd><kbd>a</kbd> | écrire les mêmes dalles sur toutes les lignes vides du bloc, d’un seul geste |
| <kbd>p</kbd> / <kbd>Maj</kbd><kbd>p</kbd> avec un pan au registre | poser le pan à plat, à l’est / à l’ouest de Cursy, sur des lignes vides ou sur la faille |
| <kbd>Échap</kbd> | éteindre la sélection sans rien toucher |

Hors d’une sélection, <kbd>~</kbd>, <kbd>&lt;</kbd> et <kbd>&gt;</kbd> ne font rien dans la ville : le journal rappelle qu’ici, on choisit d’abord. <kbd>.</kbd> rejoue toute la commande, sélection comprise, depuis la case de Cursy.

Le **cadre de la Famiglia** est la mécanique des formes exactes. Un rectangle en **pointillés magenta**, avec ses poignées aux coins, endort le glitch qu’il entoure : on ne peut pas l’atteindre. On le brise en sélectionnant **exactement** le même rectangle, avec le même genre de sélection, puis <kbd>d</kbd>. Trop large, trop étroit ou décalé, le journal le dit et rien ne bouge. Pour le moteur, il suffit de comparer deux ensembles de cases. Les cases du cadre se marchent : Cursy se tient sur un coin pour poser l’ancre.

Les **enseignes inversées** sont des cases nouvelles. En MAJUSCULES, allumées, elles retiennent Cursy comme une caisse du Marché : on y monte, mais on n’en ressort que par où l’on est entré. En minuscules, éteintes, on marche dessus. <kbd>~</kbd> sur la sélection les retourne toutes, et rallume celles qui étaient éteintes.

On démarre avec toutes les routines des trois premières zones, au niveau 5, le plus haut niveau du jeu pour l’instant.

### Le plan

```
 LES GALERIES (v, ~)              LES AVENUES (V, < >)             LE CHANTIER (Ctrl-v)
 cour des Galeries ─── avenue du nord ─────────────── échelle en bloc ── belvédère
    │                               │                       │
 montée des Galeries ─ avenue : Inverti, Ping ─────── cour : terminal de Katia, cadre, Colonne
    │ enseignes GALERIE             │ rangée décalée          │ pan d’immeuble
 Monte-charge, Root              avenue du sud : Décaleur ══ faille ══ Grand Écran : le Golem, sas (sortie)
```

![Carte du Quartier Visuel](maquettes/zone4-carte.png)

C’est la maquette de travail qui a servi à construire la carte. Le jeu dessine maintenant lui-même les enseignes, le pan, le cadre et la sélection ; il ne dessine pas encore le Grand Écran. La carte vérifie trois choses :

- **La faille ne se borde qu’à l’ouest**, par le bout de l’avenue du sud. Comme au Marché, <kbd>p</kbd> pose à l’est de Cursy : le pan ne sert donc qu’une fois la rangée réalignée, et il ne permet d’éviter ni Ping ni le Décaleur.
- **L’échelle ne s’écrit que par ses deux bouts**, depuis la cour du Chantier ou depuis le belvédère.
- **Les deux cases vides** de la rangée décalée ne touchent aucune case où l’on marche. Une fois la rangée réalignée, elles passent en bout de rangée, dans un cul-de-sac.

### Déroulé

1. **Sortir du monte-charge** et retrouver Root, qui a fait le déplacement en personne. Il installe <kbd>v</kbd> et <kbd>~</kbd> : « Ici, on choisit d’abord, on agit ensuite. » Néko-chan prend ensuite le rôle de tête de sélection.
2. **Éteindre les enseignes GALERIE** qui barrent la montée : monter sur l’une d’elles, puis <kbd>v</kbd><kbd>$</kbd><kbd>~</kbd>. Une seule enseigne éteinte suffit pour passer.
3. **Déboguer le glitch Inverti**, sur l’avenue.
4. **Retrouver Ping** sur l’avenue. Il installe <kbd>Maj</kbd><kbd>v</kbd>, <kbd>&gt;</kbd> et <kbd>&lt;</kbd> : « Une rangée entière d’un coup, c’est du loot de raid. »
5. **Réaligner la rangée décalée** : elle a glissé de deux cases vers l’est, et la rue transversale tombe dans un mur. Depuis le cul-de-sac, <kbd>Maj</kbd><kbd>v</kbd><kbd>j</kbd><kbd>&lt;</kbd>.
6. **Déboguer le Décaleur**, sur l’avenue du sud.
7. **Lire le terminal de Katia**, dans la cour du Chantier. Elle installe <kbd>Ctrl</kbd><kbd>v</kbd> ; Néko-chan ajoute l’insertion en bloc. Le terminal est accessible dès l’avenue : on peut le lire plus tôt.
8. **Briser le cadre du Chantier** : depuis un coin, <kbd>Ctrl</kbd><kbd>v</kbd><kbd>2</kbd><kbd>k</kbd><kbd>2</kbd><kbd>l</kbd><kbd>d</kbd>. Colonne se réveille : le déboguer.
9. **Découper le pan d’immeuble** de l’avenue : <kbd>Ctrl</kbd><kbd>v</kbd> sur le pan, <kbd>d</kbd> (ou <kbd>y</kbd>, qui le copie sans l’enlever). Tant que Colonne vit, il tient le pan. Puis <kbd>p</kbd> depuis le bout de l’avenue du sud pose le pan à plat sur la faille.
10. **Déboguer le Golem**, sous le Grand Écran.
11. **Prendre le sas**. Fin du chapitre 4 ; Don Puntatore donne rendez-vous aux Coffres des Registres.

La route de référence fait 91 frappes : l’étoile d’or est à 101.

Deux passages sont facultatifs :
- **La cour des Galeries** garde le panneau d’affichage du quartier.
- **L’échelle du Chantier** est faite de quatre lignes vides empilées. Depuis son pied, <kbd>Ctrl</kbd><kbd>v</kbd><kbd>4</kbd><kbd>k</kbd><kbd>Maj</kbd><kbd>i</kbd>, une lettre, puis <kbd>Échap</kbd> l’écrivent d’un coup : la case du pied n’est pas une ligne vide, elle ne reçoit rien. Comme le curseur de Vim, Cursy finit en haut du bloc. On peut aussi monter ligne par ligne avec <kbd>Maj</kbd><kbd>o</kbd> et <kbd>Échap</kbd>, quatre fois. En haut, le belvédère a son propre panneau.

### Les glitchs

Les objectifs sont le minimum de frappes, prouvé par le solveur de `tests/combats-visuel.test.ts`, sauf pour le Golem.

| Glitch | Texte corrompu → texte sain | Objectif | Une solution minimale |
|---|---|---|---|
| Inverti | *le nÉON bRILLE* → *le Néon Brille* | 4 | <kbd>w</kbd><kbd>g</kbd><kbd>~</kbd><kbd>$</kbd>, ou <kbd>w</kbd><kbd>v</kbd><kbd>$</kbd><kbd>~</kbd> |
| Décaleur | *pour rue: / allumer() / éteindre()* → les deux dernières lignes indentées | 3 | <kbd>j</kbd><kbd>&gt;</kbd><kbd>j</kbd> |
| Colonne | *#rue / #pont / #toit* → *rue / pont / toit* | 3 | <kbd>Ctrl</kbd><kbd>v</kbd><kbd>G</kbd><kbd>d</kbd> |

La première cible de l’Inverti, *le néon brille*, se réparait en quatre frappes par <kbd>v</kbd><kbd>3</kbd><kbd>w</kbd><kbd>u</kbd>, sans jamais inverser la casse : la cible demande maintenant une vraie inversion.

**Le Golem**, le boss. Son texte est son corps : chaque réparation remet un membre en place.

```
golem:                    golem:
#reveiller()                reveiller()
#PORTER(PAN)                porter(pan)
#marcher()                  marcher()
SOURIS SOURIS
```

Le combat a trois phases : la colonne de `#` en bloc, la casse retournée, puis la ligne en trop. L’objectif est de 15 frappes, avec deux routes vérifiées dans Vim :

```
j Ctrl-v 2j c␣␣⎋ | j g~~ | G dd
j Ctrl-v 2j d | >2j | j g~~ | G dd
```

Cet objectif n’est **pas prouvé minimal**. Avec le Visuel, la recherche grandit d’environ treize fois toutes les deux frappes : 4 secondes pour exclure toute solution en 6 frappes, une minute pour 8. Jusqu’à 15, il faudrait des jours. Pour en venir à bout, il faudra calculer à part le plus court chemin vers chaque sélection, au lieu d’essayer chaque mouvement après <kbd>v</kbd>.

### Le Visuel ne gagne pas toujours

Les objectifs des combats suivent le minimum prouvé. Or le Visuel coûte souvent une frappe de plus que la forme opérateur + mouvement : <kbd>&gt;</kbd><kbd>j</kbd> bat <kbd>Maj</kbd><kbd>v</kbd><kbd>j</kbd><kbd>&gt;</kbd>, et <kbd>g</kbd><kbd>~</kbd><kbd>$</kbd> fait jeu égal avec <kbd>v</kbd><kbd>$</kbd><kbd>~</kbd>. C’est vrai dans Vim, et le jeu ne le cache pas : Ping le dit, et les leçons des combats donnent les deux formes.

- **En ville**, le Visuel reste indispensable : le cadre demande une forme exacte, et la tête de sélection est la seule à survoler les toits.
- **En combat**, seul <kbd>Ctrl</kbd><kbd>v</kbd> gagne nettement, sur les colonnes et l’insertion en bloc.

### Dans le moteur

- **Ville** (`logique/ville/visuel.ts`) : le mode Visuel est dans l’état du jeu (`JEU.vis` : le genre, l’ancre et la tête). Lancer une zone l’éteint, comme le registre en bloc (`JEU.regBloc`). Les cases nouvelles sont `G` (enseigne allumée), `g` (enseigne éteinte) et `Q` (pan d’immeuble). Les cadres et les rangées décalées sont des données de la zone (`RegleZone.cadres`, `RegleZone.rangees`), et un glitch gardé par un cadre intact n’est ni atteignable ni rencontré.
- **Combats** : <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>o</kbd>, <kbd>~</kbd> et <kbd>g</kbd><kbd>~</kbd>, <kbd>&gt;</kbd> <kbd>&lt;</kbd> et leurs comptes, l’insertion et le changement en bloc, un registre qui distingue les blocs. Tout est vérifié contre Vim dans `tests/vim.test.ts`.
- **Solveur** : avec l’option `visuel`, une sélection et son opération comptent pour un seul changement. La borne de l’A* tient compte de ce qu’un seul retournement de casse corrige toutes les lettres d’un coup.
- **Clavier** : <kbd>Ctrl</kbd><kbd>v</kbd> et <kbd>Ctrl</kbd><kbd>q</kbd> sont interceptés et donnent le Visuel bloc. Le clavier virtuel a une touche <kbd>Ctrl</kbd>, qu’on arme avant <kbd>v</kbd>, et les touches <kbd>&lt;</kbd> et <kbd>&gt;</kbd>.
- **Dessins et son** : les sprites d’Inverti, du Décaleur, de Colonne et du Golem, les enseignes, le pan, les fourmis animées et la sélection ; un thème en fa lydien, et la couche de boss pour le Golem.

### Questions ouvertes

- **Prouver l’objectif du Golem**, ou simplifier son texte jusqu’à ce que la preuve tienne dans les tests.
- **Un cadre pour chaque genre** : le serpentin de <kbd>v</kbd> sur plusieurs rangées et le cadre de rangées de <kbd>Maj</kbd><kbd>v</kbd> ne sont pas construits. Avec des rangées qui vont d’un mur d’enceinte à l’autre, un serpentin traverserait toute la carte : il faudrait des rangées plus courtes, bornées par des murs.
- **<kbd>Maj</kbd><kbd>v</kbd><kbd>d</kbd> doit-il effondrer une rangée**, la carte remontant d’une ligne comme dans Vim ? C’est spectaculaire, mais lourd pour le rendu.
- **<kbd>g</kbd><kbd>v</kbd> dans la ville** (rallumer la dernière sélection) n’existe pas encore. Ping s’y prête : « du loot gratuit, encore ».
- **Le Grand Écran** n’est dessiné que par le logo de la Famiglia au-dessus de la place.


## Les Coffres des Registres, la zone 5

> **En conception.** Rien de cette zone n’est encore dans le jeu : cette section fixe la règle, la carte, le déroulé et les combats avant d’écrire le moindre code. Les textes et les objectifs des combats sont indicatifs ; ils seront figés en jouant chaque route dans Vim 9, comme pour le Golem.

Sous le Grand Écran, les chambres fortes de la Famiglia. Don Puntatore y a rangé « tout ce que les gens copient » dans **une seule étagère** : chaque nouvelle copie écrase la précédente, et plus personne ne retrouve rien. Les Coffres, eux, sont des casiers en métal portant chacun une lettre, `a`, `b`, `c`… Ils appartiennent à celui qui les nomme, et rien ne les écrase.

Au Marché, un seul registre, et un piège : un <kbd>d</kbd> de trop effaçait la copie. Ici, la parade.

### La règle de la zone

> **Une copie qu’on nomme ne s’écrase plus.**

<kbd>"</kbd> suivi d’une lettre, avant une commande, choisit le coffre. Le HUD affiche les coffres remplis (`"a PONT`, `"b RAIL`…), et la touche en attente passe de « d… » à « "a… ».

| Touches | Dans la ville |
|---|---|
| <kbd>"</kbd><kbd>a</kbd><kbd>y</kbd> + mouvement | copier dans le coffre `a` : rien d’autre ne l’écrase |
| <kbd>"</kbd><kbd>a</kbd><kbd>d</kbd> / <kbd>"</kbd><kbd>a</kbd><kbd>c</kbd> + mouvement | couper dans le coffre `a`. Comme dans Vim, la coupe reste aussi dans le registre sans nom |
| <kbd>"</kbd><kbd>a</kbd><kbd>p</kbd> / <kbd>"</kbd><kbd>a</kbd><kbd>Maj</kbd><kbd>p</kbd> | poser le contenu du coffre `a`, à l’est / à l’ouest de Cursy |
| <kbd>"</kbd><kbd>0</kbd><kbd>p</kbd> | poser **la dernière copie**, que <kbd>d</kbd> et <kbd>c</kbd> n’écrasent jamais. C’est la parade directe au piège du « PONT », sans avoir rien nommé |
| <kbd>"</kbd><kbd>_</kbd><kbd>d</kbd> / <kbd>"</kbd><kbd>_</kbd><kbd>c</kbd> + mouvement | couper dans **le trou noir** : le texte disparaît et aucun registre n’est touché, ni le sans nom, ni `"0`, ni un coffre. Rien à poser ensuite |
| <kbd>p</kbd> sans nom | inchangé : pose le registre sans nom, donc la dernière copie **ou** la dernière coupe |

Dans Vim, `"0` ne reçoit que les copies (<kbd>y</kbd>) ; les coupes (<kbd>d</kbd>, <kbd>c</kbd>) n’y touchent pas. Le jeu suit Vim à la lettre, et c’est la preuve par les tests contre Vim 9 qui fera foi.

On démarre avec toutes les routines des quatre premières zones. **Une routine gagnée dans la zone N ne marche pas dans les zones précédentes** : <kbd>"</kbd> n’existe ni au Marché ni au Quartier Visuel, même en rejouant ces zones depuis le menu. C’est le drapeau `RegleZone.registres` qui l’allume, et `lancerZone` qui le remet à zéro. Les macros (<kbd>q</kbd><kbd>a</kbd>…<kbd>@</kbd><kbd>a</kbd>) et les marques (<kbd>m</kbd><kbd>a</kbd>) viendront dans un chapitre à part : cette zone ne parle que de registres.

### Le plan

```
 LE HALL DES COFFRES                 │ faille 1 │            L’AILE EST
                                     │          │
 Ascenseur ── hall : Ping, coffre a ════════════ galerie : Fantôme, coffre b (RAIL)
    │              │                 │          │                 │
 casiers piégés ── salle d’écrasement             │            faille 2 ══ Écrasé
 (d écrase tout)   (terminal, "0)    │          │                 │
    │                                │          │            Archives : l’Archiviste, sas (sortie)
 Doublon : l’échange de lignes ──────────────────────────────────────┘
```

Deux failles, deux tronçons différents : « PONT » pour la première, « RAIL » pour la seconde. Une rangée de **casiers piégés** barre le hall : il faut la défaire avec <kbd>d</kbd>, qui écraserait la copie du tronçon. Le joueur doit donc **copier les deux tronçons dans deux coffres avant d’y toucher**, puis les poser chacun à sa faille.

### Déroulé

1. **Sortir de l’ascenseur** et retrouver Ping, qui a fait le déplacement avec son sac : il y range « plein de trucs », chacun dans sa poche. Il installe <kbd>"</kbd> : « Donne un nom à ta copie, et elle t’attendra. »
2. **Copier le tronçon « PONT »** dans le coffre `a`, avec <kbd>"</kbd><kbd>a</kbd><kbd>y</kbd> et le mouvement que la carte impose (<kbd>$</kbd>, <kbd>y</kbd><kbd>y</kbd>…).
3. **Défaire les casiers piégés** avec <kbd>d</kbd> : le registre sans nom est écrasé, le coffre `a` tient bon.
4. **Déboguer le Fantôme**, dans la galerie : il demande de replacer un mot sans l’avoir perdu.
5. **Copier le tronçon « RAIL »** dans le coffre `b`.
6. **Lire le terminal de la salle d’écrasement**, qui explique <kbd>"</kbd><kbd>0</kbd> : « Ta dernière copie est toujours là, même après une coupe. »
7. **Poser « PONT »** sur la première faille : <kbd>"</kbd><kbd>a</kbd><kbd>p</kbd>.
8. **Déboguer l’Écrasé**, sur l’aile est : récupérer la dernière copie par <kbd>"</kbd><kbd>0</kbd><kbd>p</kbd> après une coupe.
9. **Poser « RAIL »** sur la seconde faille : <kbd>"</kbd><kbd>b</kbd><kbd>p</kbd>.
10. **Déboguer le Doublon**, que Ping garde dans la salle de l’échange : deux lignes à intervertir par deux coffres.
11. **Déboguer l’Archiviste**, dans les Archives, puis **prendre le sas**. Fin du chapitre 5 ; rendez-vous à la Spire de Commande.

La route de référence et l’étoile d’or seront fixées une fois la carte construite.

### Les glitchs

Les objectifs ne sont **pas prouvés minimaux** : le solveur ne connaît pas les registres nommés. Chaque route est vérifiée dans Vim 9 et rejouée par les tests, comme celle du Golem. Les textes ci-dessous sont des exemples ; l’objectif en frappes sera chiffré en jouant la route.

| Glitch | Texte corrompu → texte sain (indicatif) | Une route de référence |
|---|---|---|
| Fantôme | *le pont bug* → *le pont pont* | <kbd>w</kbd><kbd>y</kbd><kbd>i</kbd><kbd>w</kbd><kbd>w</kbd><kbd>d</kbd><kbd>i</kbd><kbd>w</kbd><kbd>"</kbd><kbd>0</kbd><kbd>p</kbd> |
| Écrasé | un mot copié, puis une coupe qui l’aurait écrasé | <kbd>"</kbd><kbd>a</kbd><kbd>y</kbd>…<kbd>d</kbd>…<kbd>"</kbd><kbd>a</kbd><kbd>p</kbd> |
| Doublon | deux lignes échangées | <kbd>"</kbd><kbd>a</kbd><kbd>d</kbd><kbd>d</kbd>, <kbd>"</kbd><kbd>b</kbd><kbd>d</kbd><kbd>d</kbd>, puis <kbd>"</kbd><kbd>a</kbd><kbd>p</kbd> et <kbd>"</kbd><kbd>b</kbd><kbd>p</kbd> |
| **L’Archiviste** (boss) | plusieurs lignes à reconstituer depuis plusieurs coffres | à fixer, sur plusieurs lignes |

**L’Archiviste**, le boss. Son texte est son fichier : chaque ligne rangée au bon endroit remet un tiroir en ordre. Le combat demandera deux coffres au moins, et un <kbd>"</kbd><kbd>0</kbd> pour rattraper une coupe malheureuse.

### Direction graphique

![Maquette graphique des Coffres des Registres](maquettes/zone5-design.svg)

La maquette est dessinée à la main en SVG (`docs/maquettes/zone5-design.svg`) à partir des jetons de couleur. Comme celle des zones 3 et 4, c’est une maquette de travail : le jeu dessinera lui-même les cases. Sa carte (26 × 15) n’est pas la carte finale, seulement une façon de voir les masses, les failles et les tuiles.

**Ambiance.** Des chambres fortes, froides et rangées : nuit profonde, murs en bleus de structure, rangées de casiers alignées au cordeau, presque pas de décor. Rien ne bouge sans raison, ce qui détache les coffres et les glitchs. Le contraste avec le Quartier Visuel est voulu : là-bas des aplats et des fourmis qui bougent, ici de l’ordre.

**Une couleur, un seul sens** (voir [la direction artistique](06-direction-artistique.md)) :

| Couleur | Dans la zone |
|---|---|
| Rouge | la Famiglia : un coffre **vide**, les casiers piégés |
| Cyan | ce qu’on contrôle : un coffre **plein**, avec sa lueur ; la copie en attente dans le HUD |
| Ambre | le canal et ce qui se pose : les terminaux, les tronçons « PONT » et « RAIL » en pointillés, comme au Marché ; `"0`, la copie récente que rien n’a écrasée |
| Magenta | la corruption : les glitchs et le bord des failles |
| Violet | l’allié : Ping |
| Lime | la sortie : le sas |
| Glace | la lettre du coffre et le trou noir |

Un coffre qui passe de vide à plein passe du rouge au cyan : le joueur *reprend* le casier à la Famiglia. C’est le seul changement de couleur de la zone, et le seul qui compte.

**Les cases nouvelles** (planche de la maquette) :

- **Coffre** : un casier carré, bord épais, fenêtre sombre au centre et la lettre en grand, en police de code. Plein, il s’allume en cyan et le HUD répète son contenu. Il ne se marche pas ; on y accède comme à un terminal.
- **Casier piégé** : même gabarit en rouge, barré de trois chevrons qui pointent vers le bas : « ça écrase ». Il retient Cursy comme une caisse du Marché. Le défaire avec <kbd>d</kbd> libère la rue.
- **Tronçon** : une dalle en pointillés ambre portant son mot, avec la taille d’une case par lettre, comme « PONT » au Marché.
- **Faille** : le vide de la nuit, hachuré en bleu de structure, bordé de deux filets magenta.
- **Trou noir** : un disque noir cerclé de glace, avec un anneau pointillé à l’intérieur. Il ne figure pas sur la carte : il n’apparaît que dans le HUD, quand on tape <kbd>"</kbd><kbd>_</kbd>.

**Les glitchs.** Comme tous les autres, ils sont des grilles de pixels magenta (`MOTIFS_GLITCHS`), avec un fantôme sombre décalé et deux yeux de glace dans deux cases éteintes. Voici les grilles proposées, avec la ligne et les colonnes des yeux, et la taille sur la carte en cases :

| Id | Glitch | Grille (1 = allumé) | Yeux | Taille |
|---|---|---|---|---|
| `r1` | Fantôme, un drap qui flotte, bas dentelé | `0011100` `0111110` `1101011` `1111111` `1111111` `1010101` | ligne 2, colonnes 2 et 4 | 1,0 |
| `r2` | Écrasé, une bête aplatie sous une presse | `011111110` `000010000` `110111011` `111111111` | ligne 2, colonnes 2 et 6 | 1,1 |
| `r3` | Doublon, deux têtes jumelles collées par une couture | `1110111` `1010101` `1110111` `1111111` `0110110` | ligne 1, colonnes 1 et 5 | 1,1 |
| `archiviste` | le boss, un classeur à trois tiroirs | `111111111` `110111011` `111111111` `111000111` `111111111` `111000111` `111111111` `011000110` `011000110` | ligne 1, colonnes 2 et 6 | 1,7 |

Les grilles sont dessinées dans la maquette. Chaque glitch se lit à sa silhouette seule : un drap (haut arrondi, bas dentelé), un « T » écrasé (une presse sur un corps plat), deux masses jumelles (couture au milieu), un bloc haut à tiroirs. L’Archiviste partage la taille du Golem (1,7) : on voit que c’est un boss à sa masse.

**Dans le combat**, le glitch garde sa grille, agrandie. La ligne de mode dit `-- NORMAL --` en cyan, et la barre des registres, juste en dessous du flux, répète les capuchons de la ville : le registre sans nom (`"` suivi du contenu), `"0` en ambre, chaque coffre rempli en cyan. C’est ce qui permet de **voir** ce que `d` vient d’écraser : le capuchon sans nom change, `"0` et les coffres ne bougent pas. Quand `"` est tapé, le capuchon « `"a…` » s’allume à droite de la ligne de mode, comme la touche en attente en ville.

**Mouvements** (tous figés avec `prefers-reduced-motion`) :

| Élément | Mouvement |
|---|---|
| Coffre plein | la lueur cyan respire (lente, 3 s) |
| Coffre qu’on remplit | un éclat cyan de la case de Cursy au coffre : on voit la copie partir |
| Casier piégé | les chevrons pulsent d’un cran, du haut vers le bas |
| Casier défait par `d` | les trois chevrons s’effondrent et la case redevient rue |
| Trou noir | l’anneau pointillé tourne ; le texte coupé y est aspiré, en un trait |
| Fantôme | le bas du drap ondule, d’une case sur deux |
| Écrasé | la presse monte et descend, la bête se gonfle puis s’aplatit |
| Doublon | la seconde tête suit la première avec un temps de retard |
| Archiviste | un tiroir s’ouvre à chaque phase du combat |

**Le thème sonore** de la chambre forte : plus sec et plus lent que le Quartier Visuel (120 bpm, fa lydien). Proposition : 96 bpm, mineur, basse en noires, arpège espacé et écho court, pour un lieu où rien ne se précipite. Un petit « tchak » de coffre qui se ferme quand un registre est rempli, un « fwip » bref pour le trou noir. Le son ne porte jamais seul l’information : chaque bruit a son équivalent visuel (l’éclat, la lueur).

**Le HUD des coffres.** Une rangée de capuchons dans la barre du haut : un par coffre rempli (`"a PONT`, `"b RAIL`), en cyan ; `"0` en ambre ; le trou noir `"_` en glace, avec la mention « vide ». Dès que `"` est tapé, un capuchon « `"a…` attente » s’allume, comme « d… » au Marché. Les coffres vides n’apparaissent pas : le HUD ne montre que ce qui est utile.

**Accessibilité et mouvement.**
- La couleur n’est jamais seule : la lettre du coffre est toujours écrite, un coffre plein montre son contenu, et le casier piégé se reconnaît à ses chevrons, pas à sa couleur seule.
- Les chevrons des casiers pulsent doucement et la lueur des coffres respire. Avec `prefers-reduced-motion`, tout est figé, avec les bords gardés.
- Le texte du HUD reste à 4,5:1 sur la nuit.

**À dessiner.** Quatre sprites (Fantôme, Écrasé, Doublon, Archiviste) dans `assets/ville/glitchs.ts` (`MOTIFS_GLITCHS`, `YEUX_GLITCHS`, `TAILLE_GLITCHS`), trois nouvelles lettres de carte dans `assets/ville/tuiles.ts` (coffre, casier piégé, et la faille déjà dessinée) et un module `rendu/registres.ts` branché dans `rendu/ville.ts`, comme `dessinerVisuel`. Le thème sonore reste à écrire : une tonalité de plus, plus sèche et plus lente, pour la chambre forte (voir [la bande-son](10-bande-son.md)).

### Dans le moteur

Rien n’est encore écrit. Voici ce que la zone demandera, d’après la zone 4. Le trou noir `"_` est le registre le plus simple : l’opérateur jette le texte au lieu de l’écrire.

- **Combats** (`logique/vim/Vim.ts`, `analyse.ts`) : le registre unique (`reg`, `regLignes`, `regBloc`, `largeurBloc`) devient une table de registres nommés, avec le registre `0`. `analyse.ts` rejette aujourd’hui <kbd>"</kbd> (`'bad'`). Tout est à vérifier contre Vim 9 : cas à ajouter à `tests/aide/reference-vim.mjs` et `tests/vim-reference.json`.
- **Ville** (`logique/ville/touches.ts`, `operateurs.ts`, `types.ts`) : un état d’attente pour <kbd>"</kbd> (comme `JEU.pend` pour les comptes), une table `JEU.regs`, un drapeau `RegleZone.registres`, et une remise à zéro dans `lancerZone`.
- **Affichage** : le HUD (`Hud.tsx`) et `rendu/bulles.ts` ne lisent aujourd’hui que `JEU.reg` ; les cases de coffres (`assets/ville/tuiles.ts`) ; une touche <kbd>"</kbd> au clavier virtuel ; le grimoire ; un thème (`audio/partitions/themes.ts`) et la couche de boss de l’Archiviste (`audio/chef.ts`).
- **Enregistrement** : `zones/index.ts`, puis `zones/liste.ts` (`seuil`, `plancher`, `jouable: true`), les textes FR et EN, `tests/parcours-registres.test.ts` et ses instantanés, `tests/etoiles.test.ts`, `vitest.config.ts` (`EN_AUSSI`).
- **Solveur** (`tests/aide/solveur-changements.ts`) : il copie l’état du registre unique. Il ne gérera pas les registres nommés : les objectifs de cette zone passent par des solutions de référence (`tests/aide/langue.ts`), pas par une preuve.

### Décisions

- **Ping installe <kbd>"</kbd>**, en référence à son sac. Le dialogue du Marché sur Néko-chan (« les Coffres en cachent d’autres ») reste vrai : elle ne fait qu’en parler.
- **Les coffres en Visuel** : <kbd>v</kbd>…<kbd>"</kbd><kbd>a</kbd><kbd>y</kbd> marche dans la zone 5, qui a les deux routines. Il ne marche pas dans la zone 4, où <kbd>"</kbd> n’existe pas encore.

### Questions ouvertes

- **<kbd>"</kbd><kbd>Maj</kbd><kbd>a</kbd> (ajouter à un coffre)** : reporté. Le coffre grossirait morceau par morceau, ce qui demande un affichage dédié et le mélange copie par lignes et par mots, à vérifier dans Vim 9.
- **Les objectifs** : à chiffrer en jouant chaque route dans Vim 9. Un jour, étendre le solveur aux registres nommés pour les prouver.
