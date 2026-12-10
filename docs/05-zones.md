# 5. Zones

Chaque quartier enseigne une famille de commandes et la transforme en routine. L’ordre suit celui dans lequel on apprend Vim, et chaque routine rouvre des zones déjà visitées, comme dans un metroidvania.

| # | Quartier | Notions de Vim | Routine dans la ville | Boss | État |
|---|---|---|---|---|---|
| 1 | **Petit-Octet** | <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd>, comptes, <kbd>x</kbd>, <kbd>f</kbd>, <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd>, <kbd>d</kbd><kbd>w</kbd>, <kbd>r</kbd> | se déplacer, désintégrer, bondir par-dessus le flux | le glitch écho | jouable |
| 2 | District Insertion | <kbd>i</kbd> <kbd>a</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd>, <kbd>Échap</kbd> | écrire sur les façades, coder des passerelles | la Boucle infinie, qui n’échappe jamais | à venir |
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
