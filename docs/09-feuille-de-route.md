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
- Étoile d’or calculée par solveur ; le menu des zones propose la zone suivante après une victoire.

## Fait : la bande-son

- Musique synthwave synthétisée, un thème par zone, des états par mode (ville, Insertion, combat, boss, victoire, défaite), les signatures des personnages et les bruitages ; voir [la bande-son](10-bande-son.md).

## Ensuite

1. **Faire tester le chapitre 1 à cinq débutants** et mesurer où ils bloquent : quelle quête, quel combat, combien de frappes au-dessus de l’objectif.
2. **Embarquer un vrai Vim** (Neovim ou vim.wasm) pour les combats, afin d’être fidèle à 100 %.
3. **Ajouter au District Insertion son simulateur, le Réacteur**, puis écrire le Marché des Opérateurs (<kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + mouvements, <kbd>.</kbd>).
4. **Écrire les thèmes des quatre zones à venir** et affiner le mixage à l’oreille.
5. Ajouter au registre les glitchs Swap, Usurpateur, Inverti et Botnet, au fil des quartiers.

## Questions ouvertes

- Faut-il un mode « vrai clavier » qui refuse le clavier virtuel, pour les joueurs qui veulent la mémoire musculaire ?
- Comment montrer un minimum de frappes calculé quand un quartier devient trop grand pour le solveur ?
