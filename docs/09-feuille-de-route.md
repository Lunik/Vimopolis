# 9. Feuille de route

## Fait : le chapitre 1

- Petit-Octet jouable de bout en bout : huit quêtes, deux combats, le Simulateur de bond.
- Comptes de frappes, étoiles d’argent et d’or, menu des zones, « Copier mon score ».
- Clavier virtuel pour le mobile.
- Planche de personnages, versions holo, portraits dans les dialogues.
- Design système et dossier de conception.

## Fait : le chapitre 2

- Le District Insertion jouable de bout en bout : les lignes vides s’écrivent en mode Insertion (<kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd>, <kbd>Effacer</kbd>, <kbd>Échap</kbd>).
- Trois combats, dont la Boucle infinie sur plusieurs lignes ; leurs objectifs sont prouvés minimaux.
- Étoile d’or ; le menu des zones propose la zone suivante après une victoire.

## Fait : la bande-son

- Musique synthwave synthétisée, un thème par zone, des états par mode (ville, Insertion, combat, boss, victoire, défaite), les signatures des personnages et les bruitages ; voir [la bande-son](10-bande-son.md).

## Fait : le chapitre 3

- Le Marché des Opérateurs jouable de bout en bout : <kbd>d</kbd>, <kbd>c</kbd> et <kbd>y</kbd> suivis d’un mouvement, <kbd>p</kbd> et <kbd>Maj</kbd><kbd>p</kbd>, <kbd>.</kbd>, <kbd>0</kbd> et <kbd>$</kbd> en ville, et un registre unique, avec son piège.
- Une faille coupe le marché en deux rives : on ne l’écrit pas, on y pose une dalle déjà écrite.
- Quatre combats, dont le Répétiteur sur plusieurs lignes ; leurs objectifs sont prouvés minimaux.
- L’étoile d’or passe à un seuil (une route de référence plus 10 %), pour les trois zones : plus besoin de prouver le minimum de frappes d’un quartier entier.

## Fait : le chapitre 4

- Le Quartier Visuel jouable de bout en bout : <kbd>v</kbd>, <kbd>Maj</kbd><kbd>v</kbd> et <kbd>Ctrl</kbd><kbd>v</kbd> en ville, avec une tête de sélection qui survole les toits, <kbd>~</kbd>, <kbd>&lt;</kbd> et <kbd>&gt;</kbd>, l’insertion en bloc et un pan d’immeuble qu’on découpe puis qu’on pose sur la faille.
- Le mode Visuel dans le Vim des combats, vérifié contre Vim 9 sur près de 150 cas.
- Quatre combats ; les objectifs de l’Inverti, du Décaleur et de Colonne sont prouvés minimaux. Celui du Golem (15 frappes) est vérifié dans Vim, pas encore prouvé.
- Un thème en fa lydien, et une touche <kbd>Ctrl</kbd> sur le clavier virtuel.

## Fait : le chapitre 5

- Les [Coffres des Registres](05-zones.md#les-coffres-des-registres-la-zone-5) jouables de bout en bout : <kbd>"</kbd> + lettre, <kbd>"</kbd><kbd>0</kbd> et <kbd>"</kbd><kbd>_</kbd>, en ville comme en combat, deux failles à combler et des casiers piégés qui écrasent le registre sans nom.
- Les registres nommés dans le Vim des combats, vérifiés contre Vim 9 sur 104 cas.
- Quatre combats, dont l’Archiviste ; leurs objectifs ne sont pas encore prouvés minimaux dans les tests.
- Un thème en ré dorien, et les coffres remplis dans le HUD.

## Ensuite

1. **Faire tester le chapitre 1 à cinq débutants** et mesurer où ils bloquent : quelle quête, quel combat, combien de frappes au-dessus de l’objectif.
2. **Embarquer un vrai Vim** (Neovim ou vim.wasm) pour les combats, afin d’être fidèle à 100 %.
3. **Ajouter au District Insertion son simulateur, le Réacteur**, et au Marché son simulateur, la Serre hydroponique.
4. **Écrire le thème de la Spire de Commande** et affiner le mixage à l’oreille.
5. **Prouver l’objectif du Golem** : calculer à part le plus court chemin vers chaque sélection, pour que la recherche tienne dans les tests.
6. Ajouter au registre les glitchs Swap, Usurpateur, Inverti et Botnet, au fil des quartiers.
7. **Prouver les objectifs des Coffres des Registres**, en apprenant les registres nommés au solveur.
8. **Écrire la Spire de Commande**, puis un chapitre à part pour les macros et les marques.

## Questions ouvertes

- Faut-il un mode « vrai clavier » qui refuse le clavier virtuel, pour les joueurs qui veulent la mémoire musculaire ?
