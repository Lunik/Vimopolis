# 5. Zones

Chaque quartier enseigne une famille de commandes et la transforme en routine. L’ordre suit celui dans lequel on apprend Vim, et chaque routine rouvre des zones déjà visitées, comme dans un metroidvania.

| # | Quartier | Notions de Vim | Routine dans la ville | Boss | État |
|---|---|---|---|---|---|
| 1 | **Petit-Octet** | <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd>, comptes, <kbd>x</kbd>, <kbd>f</kbd>, <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd>, <kbd>d</kbd><kbd>w</kbd>, <kbd>r</kbd> | se déplacer, désintégrer, bondir par-dessus le flux | le glitch écho | jouable |
| 2 | **District Insertion** | <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd>, <kbd>Échap</kbd> | écrire des passerelles dans les lignes vides, ouvrir des lignes | la Boucle infinie, qui n’échappe jamais | jouable |
| 3 | Marché des Opérateurs | <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + mouvements, objets de texte, <kbd>.</kbd> | découper, recâbler, rejouer un geste | le Répétiteur | à venir |
| 4 | Quartier Visuel | <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>p</kbd>, <kbd>&gt;</kbd> | déplacer des pans entiers d’immeubles | le Bloc-Golem | à venir |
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

### L’étoile d’or : 48 frappes

Le minimum est calculé par un solveur (recherche du plus court chemin sur les états du moteur) et vérifié en rejouant la route. Une route optimale :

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

### L’étoile d’or : 78 frappes

Calculé comme pour Petit-Octet, par un solveur qui rejoue le moteur. Les trois combats se jouent avec leur solution minimale, elle-même prouvée par une recherche IDA\* (`tests/combats-insertion.js`). Une route optimale (« +3 » : trois lettres quelconques, « ⎋ » : <kbd>Échap</kbd>) :

```
2l K | w a+3⎋ | w (lacune) | w 3k K | A+3⎋ | l 3k x 2k | b (tronqueur) | I+4⎋ | b j K | w j o+3⎋ | w (Boucle) | 4l K
```

Les combats se déclenchent sur les <kbd>w</kbd> et <kbd>b</kbd> marqués, et se jouent en 9, 6 et 17 frappes. Comme à Petit-Octet, <kbd>w</kbd> et <kbd>b</kbd> filent jusqu’au bout de la rue quand il n’y a pas de flux à franchir. Parler à Ping coûte une frappe et en rend deux : <kbd>Maj</kbd><kbd>a</kbd> remplace <kbd>w</kbd> <kbd>a</kbd>, <kbd>Maj</kbd><kbd>i</kbd> remplace <kbd>b</kbd> <kbd>i</kbd>. Pour la dernière ligne, il faut se placer au bord sud-est de la place : chaque case plus à l’ouest coûte une lettre de plus.
