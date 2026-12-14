# 5. Zones

Chaque quartier enseigne une famille de commandes et la transforme en routine. L’ordre suit celui dans lequel on apprend Vim, et chaque routine rouvre des zones déjà visitées, comme dans un metroidvania.

| # | Quartier | Notions de Vim | Routine dans la ville | Boss | État |
|---|---|---|---|---|---|
| 1 | **Petit-Octet** | <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd>, comptes, <kbd>x</kbd>, <kbd>f</kbd>, <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd>, <kbd>d</kbd><kbd>w</kbd>, <kbd>r</kbd> | se déplacer, désintégrer, bondir par-dessus le flux | le glitch écho | jouable |
| 2 | **District Insertion** | <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd>, <kbd>Échap</kbd> | écrire des passerelles dans les lignes vides, ouvrir des lignes | la Boucle infinie, qui n’échappe jamais | jouable |
| 3 | **Marché des Opérateurs** | <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + mouvements, objets de texte, <kbd>.</kbd> | découper, copier, recâbler, rejouer un geste | le Répétiteur | jouable |
| 4 | **Quartier Visuel** | <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>~</kbd>, <kbd>&gt;</kbd> <kbd>&lt;</kbd>, insertion en bloc | choisir avant d’agir, réaligner des rangées, déplacer des pans entiers d’immeubles | le Bloc-Golem | en conception |
| 5 | Coffres des Registres | <kbd>"</kbd><kbd>a</kbd>, macros <kbd>q</kbd><kbd>a</kbd>…<kbd>@</kbd><kbd>a</kbd>, marques <kbd>m</kbd><kbd>a</kbd> | mémoires nommées, drone qui rejoue vos gestes | l’Archiviste | à venir |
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

Le quartier des galeries et des écrans géants. La Famiglia y a ouvert son **Studio Glisser-Déposer** : tout a été déplacé à la souris, et tout est retombé de travers. Une rangée d’immeubles a glissé de deux cases, des pans de façade ont été arrachés puis lâchés n’importe où, les enseignes se sont rallumées à l’envers, et des **cadres de sélection en pointillés**, les « fourmis » de la souris, verrouillent des cours entières. Don Puntatore l’avait annoncé : « Tou vois même pas ce que tou coupes. Au Quartier Visuel, on verra si tou sais choisir. »

Au Marché, on disait l’opérateur, puis le mouvement. Ici, on fait l’inverse : on choisit d’abord, on voit ce qu’on a choisi, et on agit ensuite.

### La règle de la zone

> **On choisit d’abord, on agit ensuite. Ce qui est allumé sera touché, et rien d’autre.**

<kbd>v</kbd> pose une ancre sous Cursy. Ses mouvements allument ensuite la zone choisie, en **aplat cyan**, en inverse vidéo comme Cursy lui-même, et la ligne de mode affiche `-- VISUEL --`, `-- VISUEL LIGNE --` ou `-- VISUEL BLOC --`. La touche suivante agit sur toute la zone allumée.

En Visuel, Cursy reste au sol : c’est la **tête de sélection** qui se déplace, et elle survole les toits, les enseignes et les lignes vides. Sans cela, on ne pourrait jamais sélectionner une rangée d’immeubles, puisque Cursy ne marche pas dessus. <kbd>Échap</kbd>, ou l’opérateur, la ramène.

| Touche | Dans la ville |
|---|---|
| <kbd>v</kbd> + mouvements | allumer des cases dans l’ordre de lecture : sur plusieurs rangées, la fin de la première, les rangées du milieu en entier, le début de la dernière ; c’est la forme d’une sélection de Vim, et on l’apprend en la voyant |
| <kbd>Maj</kbd><kbd>v</kbd> | allumer des rangées entières |
| <kbd>Ctrl</kbd><kbd>v</kbd> | allumer un rectangle : un pan d’immeuble |
| <kbd>o</kbd> | sauter à l’autre bout de la sélection, pour la corriger sans tout recommencer |
| <kbd>d</kbd> <kbd>y</kbd> <kbd>c</kbd> | agir sur la sélection, avec le registre unique du Marché |
| <kbd>p</kbd> sur une sélection | échanger : la sélection part au registre, le registre prend sa place |
| <kbd>~</kbd> | retourner les enseignes allumées dans la sélection |
| <kbd>&gt;</kbd> / <kbd>&lt;</kbd> | pousser les rangées sélectionnées de deux cases vers l’est / l’ouest, avec un compte et <kbd>.</kbd> |
| <kbd>Ctrl</kbd><kbd>v</kbd> puis <kbd>Maj</kbd><kbd>i</kbd> / <kbd>Maj</kbd><kbd>a</kbd> | écrire les mêmes dalles sur toutes les lignes vides du bloc, d’un seul geste |
| <kbd>Échap</kbd> | éteindre la sélection sans rien toucher |

Les **cadres de la Famiglia** sont la mécanique centrale. Un cadre en **pointillés magenta**, avec ses poignées aux coins, verrouille une zone. On le brise en sélectionnant **exactement** la même forme, puis en appliquant l’opérateur. Une sélection trop large abîme ce qui l’entoure. Une sélection trop étroite laisse des fourmis. Pour le moteur, il suffit de comparer deux ensembles de cases. Chaque mode a son cadre : un serpentin pour <kbd>v</kbd>, des rangées pour <kbd>Maj</kbd><kbd>v</kbd>, un rectangle pour <kbd>Ctrl</kbd><kbd>v</kbd>.

Les **enseignes inversées** sont des cases nouvelles. En MAJUSCULES, allumées, elles barrent le passage. En minuscules, éteintes, on marche dessus. Comme une caisse du Marché, la première retient Cursy, et <kbd>~</kbd> sur la sélection les retourne toutes.

On démarre avec toutes les routines des trois premières zones, au niveau 7.

### Le plan

```
 LES GALERIES (v, ~)              LES AVENUES (V, < >)             LE CHANTIER (Ctrl-v)
 cour au cadre serpentin ─── avenue du nord ─── échelle en bloc ── belvédère (implant)
    │                               │                │
 rue des Galeries : Inverti ─ avenue : Ping ─────── cour : terminal de Root, Colonne
    │ enseignes GALERIE             │ rangée décalée          │ pan d’immeuble
 Monte-charge ── Katia          avenue du sud : Décaleur ══ faille ══ Grand Écran : le Bloc-Golem, sas (sortie)
```

![Carte du Quartier Visuel](maquettes/zone4-carte.png)

C’est une maquette de travail. Les tuiles, les personnages et les sprites viennent du rendu du jeu ; les sélections, les cadres, les enseignes, le Grand Écran et les sprites des nouveaux glitchs y sont peints par-dessus. Elle suit le déroulé ci-dessous. En parcourant sa grille, on vérifie que le sas reste hors d’atteinte tant que les enseignes ne sont pas éteintes et la rangée réalignée, et que le pan ne peut pas servir de raccourci :

- **La faille ne se borde qu’à l’ouest**, par le bout de l’avenue du sud. Comme au Marché, <kbd>p</kbd> pose à l’est de Cursy : le pan découpé au Chantier ne sert donc qu’une fois la rangée réalignée, et il ne permet pas d’éviter Ping ni le Décaleur.
- **L’échelle ne s’écrit que par ses deux bouts**, depuis la cour ou depuis le belvédère. Le bout de l’avenue du nord est fermé, sinon on pourrait l’écrire ligne par ligne, par le côté.
- **Les deux cases vides** laissées par la rangée décalée ne touchent aucune case où l’on marche : un immeuble les sépare de la place de départ.

### Déroulé

1. **Sortir du monte-charge** et retrouver la camarade Katia. Elle installe <kbd>v</kbd> et <kbd>~</kbd> : « Avant de scier, tovarich, on trace au marqueur. »
2. **Éteindre les enseignes GALERIE** qui barrent la rue : monter sur la première, puis <kbd>v</kbd><kbd>6</kbd><kbd>l</kbd><kbd>~</kbd>.
3. **Déboguer le glitch Inverti**, rue des Galeries : *le nÉON bRILLE* → *le néon brille*.
4. **Retrouver Ping** sur l’avenue. Il installe <kbd>Maj</kbd><kbd>v</kbd>, <kbd>&gt;</kbd> et <kbd>&lt;</kbd> : « Une rangée entière d’un coup, c’est du loot de raid. »
5. **Réaligner la rangée décalée** : elle a glissé de deux cases vers l’est, et la rue transversale tombe dans un mur. Depuis le cul-de-sac, <kbd>Maj</kbd><kbd>v</kbd><kbd>j</kbd><kbd>&lt;</kbd>.
6. **Déboguer le Décaleur**, avenue du sud : un bloc de code dont l’indentation est tombée.
7. **Lire le terminal de Root**, dans la cour du Chantier. Il installe <kbd>Ctrl</kbd><kbd>v</kbd> ; Néko-chan ajoute l’insertion en bloc.
8. **Briser le cadre rectangle** et déboguer le glitch **Colonne**, qu’il retenait.
9. **Déplacer le pan d’immeuble** : <kbd>Ctrl</kbd><kbd>v</kbd> sur le pan, <kbd>d</kbd>, puis <kbd>p</kbd> depuis le bout de l’avenue du sud, au bord ouest de la faille. Comme au Marché, seul ce qui est déjà construit tient au-dessus de la faille.
10. **Déboguer le Bloc-Golem**, sous le Grand Écran (voir plus bas).
11. **Prendre le sas**. Fin du chapitre 4 ; Don Puntatore donne rendez-vous aux Coffres des Registres.

Deux passages sont facultatifs :
- **La cour des Galeries** est fermée par un cadre en serpentin, la première vraie leçon de <kbd>v</kbd> sur plusieurs rangées. Elle garde le panneau d’affichage du quartier.
- **L’échelle du Chantier** est faite de quatre lignes vides empilées. <kbd>Ctrl</kbd><kbd>v</kbd><kbd>3</kbd><kbd>k</kbd><kbd>Maj</kbd><kbd>i</kbd>, une lettre, puis <kbd>Échap</kbd> l’écrivent d’un coup. On peut aussi la monter ligne par ligne avec <kbd>Maj</kbd><kbd>o</kbd>, une lettre et <kbd>Échap</kbd> à chaque ligne : c’est possible, mais plus long. Le compte exact dépend de la façon dont la sélection en bloc traitera la case de départ, qui n’est pas une ligne vide ; c’est à fixer avec le moteur. En haut, le belvédère garde l’implant `cursorcolumn`, qui éclaire la colonne de Cursy et aide à viser les blocs.

### Les glitchs

Ces solutions sont vérifiées dans un vrai Vim, avec `shiftwidth=2`, mais aucune n’est encore prouvée minimale.

| Glitch | Texte corrompu → texte sain | Une solution |
|---|---|---|
| Inverti | *le nÉON bRILLE* → *le néon brille* | <kbd>w</kbd><kbd>l</kbd><kbd>3</kbd><kbd>~</kbd><kbd>w</kbd><kbd>l</kbd><kbd>5</kbd><kbd>~</kbd>, 8 frappes |
| Décaleur | *pour rue: / allumer() / éteindre()* → les deux dernières lignes indentées | <kbd>j</kbd><kbd>Maj</kbd><kbd>v</kbd><kbd>j</kbd><kbd>&gt;</kbd>, 4 frappes ; <kbd>j</kbd><kbd>&gt;</kbd><kbd>j</kbd> en fait 3 |
| Colonne | *#rue / #pont / #toit* → *rue / pont / toit* | <kbd>Ctrl</kbd><kbd>v</kbd><kbd>2</kbd><kbd>j</kbd><kbd>d</kbd>, 4 frappes |

**Le Bloc-Golem**, le boss. Son texte est son corps : chaque réparation remet un membre en place, et vaincu, il s’effondre en dalles alignées.

```
golem:                    golem:
#reveiller()                reveiller()
#PORTER(PAN)                porter(pan)
#marcher()                  marcher()
SOURIS SOURIS
```

Le combat a trois phases : la colonne de `#` en bloc, la casse retournée, puis la ligne en trop. Deux routes de 15 frappes, vérifiées dans Vim :

```
j Ctrl-v 2j c␣␣⎋ | j g~~ | G dd
j Ctrl-v 2j d | >2j | j g~~ | G dd
```

### Le Visuel ne gagne pas toujours

Les objectifs des combats suivent le minimum prouvé. Or le Visuel coûte souvent une frappe de plus que la forme opérateur + mouvement : <kbd>&gt;</kbd><kbd>j</kbd> bat <kbd>Maj</kbd><kbd>v</kbd><kbd>j</kbd><kbd>&gt;</kbd>, et <kbd>3</kbd><kbd>~</kbd> bat <kbd>v</kbd><kbd>2</kbd><kbd>l</kbd><kbd>~</kbd>. C’est vrai dans Vim, et le jeu ne doit pas le cacher. Il y a deux conséquences :

- **En ville**, le Visuel reste indispensable : les cadres demandent une forme exacte, et la tête de sélection est la seule à survoler les toits.
- **En combat**, seul <kbd>Ctrl</kbd><kbd>v</kbd> gagne nettement, sur les colonnes et l’insertion en bloc. Les combats de <kbd>v</kbd> et de <kbd>Maj</kbd><kbd>v</kbd> acceptent qu’une forme opérateur fasse mieux. Quand c’est le cas, le journal la montre, comme le veut l’écriture du jeu : il ne gronde pas, il montre la commande plus courte.

### Ce que ça demande au moteur

- **Ville** : un mode Visuel dans l’état du jeu (son type, l’ancre, la tête de sélection), qu’on éteint à la sauvegarde plutôt que de le mettre dans le code de progression. Il faut aussi trois cases nouvelles (enseigne, cadre, pan mobile), le déplacement d’une rangée par <kbd>&gt;</kbd> et <kbd>&lt;</kbd>, et l’insertion en bloc sur les lignes vides.
- **Combats** : <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>o</kbd>, <kbd>~</kbd> et <kbd>g</kbd><kbd>~</kbd>, <kbd>&gt;</kbd> <kbd>&lt;</kbd> et leurs comptes, l’insertion et le changement en bloc, et un registre qui distingue aussi les blocs. Tout est à vérifier contre Vim dans `tests/vim.test.ts`.
- **Solveurs** : le Visuel agrandit beaucoup l’espace des états. On peut traiter « sélection puis opérateur » comme un seul changement, et calculer à part le plus court chemin pour construire chaque sélection.
- **Clavier** : dans un navigateur, <kbd>Ctrl</kbd><kbd>v</kbd> veut dire « coller ». Il faut l’intercepter partout, y compris dans la PWA et sur Safari, et accepter <kbd>Ctrl</kbd><kbd>q</kbd> comme dans Vim sous Windows. Le clavier virtuel gagne une touche <kbd>Ctrl</kbd>.
- **Dessins et son** : les sprites d’Inverti, du Décaleur, de Colonne et du Golem, l’aplat de sélection, les fourmis animées, le Grand Écran, le thème du quartier et un état musical Visuel.

### Questions ouvertes

- **<kbd>Maj</kbd><kbd>v</kbd><kbd>d</kbd> doit-il effondrer une rangée**, la carte remontant d’une ligne comme dans Vim ? C’est spectaculaire, mais lourd pour le rendu. On peut le réserver à un moment scénarisé.
- **La cour des Galeries est facultative**, alors qu’elle porte la leçon de <kbd>v</kbd> sur plusieurs rangées. Faut-il la rendre obligatoire, ou la compter pour l’étoile d’or ?
- **Qui installe <kbd>g</kbd><kbd>v</kbd>** (rallumer la dernière sélection) ? Ping s’y prête : « du loot gratuit, encore ».
- **L’étoile d’or** : comme ailleurs, une route de référence plus 10 %, à fixer quand la carte sera jouable.
