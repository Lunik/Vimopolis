# 4. Gameplay

## La boucle

1. **Explorer** : la ville se parcourt uniquement avec les touches de Vim. Une rue bloquée signale une routine qu’il reste à installer.
2. **Installer** : un allié apprend une commande en une scène courte. Elle devient aussitôt une routine dans la ville : <kbd>x</kbd> désintègre les blocs corrompus, <kbd>w</kbd> fait bondir par-dessus le flux.
3. **Déboguer** : les glitchs barrent la route. On les bat en réparant leur mot.
4. **Hacker** : les simulateurs proposent des énigmes en mini-jeu qui installent des routines, des implants ou des raccourcis.

## Se déplacer

| Touches | Effet dans la ville |
|---|---|
| <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd> | une case à gauche, en bas, en haut, à droite. Les flèches sont « confisquées par la Famiglia ». |
| <kbd>4</kbd><kbd>j</kbd>, <kbd>6</kbd><kbd>l</kbd>… | un compte répète la commande. Les chiffres ne marchent qu’après avoir parlé à Root : « routine de comptes non installée ». |
| <kbd>w</kbd> / <kbd>b</kbd> | bondir vers l’est / l’ouest par-dessus le flux, de relais en relais. |
| <kbd>x</kbd> | désintégrer le bloc corrompu sur lequel on se tient. |
| <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd>, puis <kbd>Échap</kbd> | depuis le District Insertion : écrire une passerelle dans une ligne vide, une dalle par lettre (voir [Zones](05-zones.md#le-district-insertion-la-zone-2)). |
| <kbd>0</kbd> <kbd>$</kbd>, <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + mouvement, <kbd>p</kbd> <kbd>Maj</kbd><kbd>p</kbd>, <kbd>.</kbd> | depuis le Marché des Opérateurs : filer au bout de la rue, désintégrer des files de caisses, copier et poser des dalles, rejouer un geste (voir [Zones](05-zones.md#le-marché-des-opérateurs-la-zone-3)). |
| <kbd>v</kbd> <kbd>Maj</kbd><kbd>v</kbd> <kbd>Ctrl</kbd><kbd>v</kbd>, puis <kbd>~</kbd> <kbd>&gt;</kbd> <kbd>&lt;</kbd> <kbd>d</kbd> <kbd>y</kbd> | au Quartier Visuel : allumer une sélection, que Néko-chan porte au-dessus des toits, puis agir sur tout ce qui est allumé (voir [Zones](05-zones.md#le-quartier-visuel-la-zone-4)). |
| <kbd>"</kbd> + lettre, <kbd>"</kbd><kbd>0</kbd>, <kbd>"</kbd><kbd>_</kbd>, puis <kbd>y</kbd> <kbd>d</kbd> <kbd>c</kbd> <kbd>p</kbd> | aux Coffres des Registres : copier, couper ou poser dans un coffre nommé, reposer la dernière copie, jeter sans rien écraser (voir [Zones](05-zones.md#les-coffres-des-registres-la-zone-5)). |
| <kbd>Maj</kbd><kbd>k</kbd> ou <kbd>Entrée</kbd> | ouvrir le canal : parler, lire une borne, entrer. |
| <kbd>j</kbd> ou <kbd>Entrée</kbd> | faire défiler un dialogue. |

**On agit sur sa case.** On parle à un personnage, on lit une borne ou on désintègre un bloc en se tenant dessus, pas en lui faisant face : <kbd>x</kbd> et <kbd>Maj</kbd><kbd>k</kbd> visent toujours ce qui est sous le curseur, comme dans Vim. Un bloc corrompu retient Cursy jusqu’à ce qu’il le désintègre, et on n’en ressort que par où on est entré. Marcher (ou bondir) sur un glitch déclenche le combat.

## Les combats

Un combat est une petite émulation de Vim, sur une ligne ou sur plusieurs pour les boss. L’écran montre le **code source sain** et le **flux corrompu** ; chaque caractère réparé fait baisser la **corruption** du glitch.

- **Objectif de frappes** : chaque combat a un nombre minimal de frappes, affiché « 4 frappes sur 6 ». Tant qu’on reste proche de l’objectif, le glitch attend. Au-delà, le **délai** expire et il ronge l’**intégrité** de Cursy.
- **Débogage parfait** : vaincre en atteignant l’objectif, ou en dessous, rapporte de l’expérience en bonus. On comprend vite que <kbd>d</kbd><kbd>w</kbd> vaut mieux que cinq <kbd>x</kbd>.
- **Se déconnecter** : <kbd>:</kbd><kbd>q</kbd><kbd>!</kbd> quitte le combat à tout moment. Un crash renvoie à la planque, sans autre pénalité.
- **Commandes émulées** : <kbd>h</kbd> <kbd>l</kbd> <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd> <kbd>0</kbd> <kbd>^</kbd> <kbd>$</kbd> <kbd>f</kbd> <kbd>t</kbd> <kbd>x</kbd> <kbd>r</kbd> <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> avec un mouvement ou un objet de texte (<kbd>d</kbd><kbd>w</kbd>, <kbd>c</kbd><kbd>i</kbd><kbd>"</kbd>, <kbd>y</kbd><kbd>j</kbd>…), <kbd>d</kbd><kbd>d</kbd> <kbd>c</kbd><kbd>c</kbd> <kbd>y</kbd><kbd>y</kbd> <kbd>Maj</kbd><kbd>y</kbd>, <kbd>p</kbd> <kbd>Maj</kbd><kbd>p</kbd>, <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd><kbd>i</kbd> <kbd>Maj</kbd><kbd>a</kbd> <kbd>o</kbd> <kbd>Maj</kbd><kbd>o</kbd> <kbd>u</kbd> <kbd>.</kbd> et les comptes ; le mode Visuel (<kbd>v</kbd>, <kbd>Maj</kbd><kbd>v</kbd>, <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>o</kbd>), <kbd>~</kbd> et <kbd>g</kbd><kbd>~</kbd>, <kbd>&gt;</kbd> et <kbd>&lt;</kbd>, l’insertion et le changement en bloc ; les registres nommés (<kbd>"</kbd> + une minuscule, <kbd>"</kbd><kbd>0</kbd>, <kbd>"</kbd><kbd>_</kbd>). Leur comportement (texte, curseur, registre) est vérifié contre un vrai Vim dans `tests/vim.test.ts` et `tests/vim-registres.test.ts`. Un glitch n’est débogué qu’une fois revenu en mode Normal.

### Les glitchs

| Espèce | Faute | Exemple | Commande idéale | Où, objectif |
|---|---|---|---|---|
| Parasite | un caractère en trop | chqat → chat | <kbd>f</kbd> + lettre, <kbd>x</kbd> | Petit-Octet, 6 frappes |
| Écho (boss) | un mot répété | le pont pont → le pont | <kbd>d</kbd><kbd>w</kbd>, <kbd>r</kbd> | Petit-Octet, 7 frappes |
| Lacune | des lettres mangées | la ue est vde → la rue est vide | <kbd>i</kbd>, <kbd>a</kbd>, <kbd>Échap</kbd> | District Insertion, 9 frappes |
| Tronqueur | un mot coupé aux deux bouts | ue sans fi → rue sans fin | <kbd>Maj</kbd><kbd>i</kbd>, <kbd>Maj</kbd><kbd>a</kbd> | District Insertion, 6 frappes |
| La Boucle infinie (boss) | une boucle sans condition ni sortie | tant que vrai → … sortir | <kbd>Maj</kbd><kbd>a</kbd>, <kbd>Maj</kbd><kbd>i</kbd>, <kbd>o</kbd> | District Insertion, 17 frappes |
| Swap | deux caractères échangés | tarvail → travail | <kbd>x</kbd><kbd>p</kbd> | Marché des Opérateurs, 4 frappes |
| Usurpateur | un mot remplacé | le mulot gagne → le clavier gagne | <kbd>c</kbd><kbd>w</kbd>, <kbd>c</kbd><kbd>i</kbd><kbd>w</kbd> | Marché des Opérateurs, 11 frappes |
| Botnet | la même faute sur plusieurs lignes | clic ouvrir, clic lire… → ouvrir, lire… | <kbd>.</kbd>, plus tard <kbd>q</kbd><kbd>a</kbd>…<kbd>@</kbd><kbd>a</kbd> | Marché des Opérateurs, 8 frappes |
| Le Répétiteur (boss) | des annonces répétées | etal("souris") ×4 → etal("clavier") ×3 | <kbd>c</kbd><kbd>i</kbd><kbd>"</kbd>, <kbd>.</kbd>, <kbd>d</kbd><kbd>d</kbd> ou <kbd>c</kbd><kbd>j</kbd> | Marché des Opérateurs, 27 frappes |
| Inverti | la casse changée | le nÉON bRILLE → le Néon Brille | <kbd>v</kbd> + mouvement <kbd>~</kbd>, ou <kbd>g</kbd><kbd>~</kbd> | Quartier Visuel, 4 frappes |
| Décaleur | l’indentation tombée | allumer() → ␣␣allumer() | <kbd>&gt;</kbd><kbd>j</kbd>, ou <kbd>Maj</kbd><kbd>v</kbd> <kbd>&gt;</kbd> | Quartier Visuel, 3 frappes |
| Colonne | un « # » au début de chaque ligne | #rue / #pont / #toit → rue / pont / toit | <kbd>Ctrl</kbd><kbd>v</kbd> <kbd>G</kbd> <kbd>d</kbd> | Quartier Visuel, 3 frappes |
| Le Golem (boss) | une colonne de « # », une ligne en capitales, une ligne en trop | #PORTER(PAN) → ␣␣porter(pan) | <kbd>Ctrl</kbd><kbd>v</kbd>, <kbd>g</kbd><kbd>~</kbd><kbd>~</kbd>, <kbd>d</kbd><kbd>d</kbd> | Quartier Visuel, 15 frappes (pas encore prouvé minimal) |
| Doublon | deux lignes échangées | pont / rue / rail → rail / rue / pont | <kbd>2</kbd><kbd>d</kbd><kbd>d</kbd>, <kbd>p</kbd>, <kbd>"</kbd><kbd>a</kbd> | Coffres des Registres, 7 frappes |
| Fantôme | une ligne de trop qui se fait passer pour une autre | pont / rail / bug → pont / rail / pont / rail | <kbd>2</kbd><kbd>y</kbd><kbd>y</kbd>, <kbd>P</kbd>, <kbd>d</kbd><kbd>d</kbd> | Coffres des Registres, 7 frappes |
| Écrasé | une copie aplatie par une coupe | pont / bug / rail → pont / rail / pont | <kbd>y</kbd><kbd>y</kbd>, <kbd>d</kbd><kbd>d</kbd>, <kbd>"</kbd><kbd>0</kbd><kbd>p</kbd> | Coffres des Registres, 8 frappes |
| L’Archiviste (boss) | des lignes rangées dans le désordre | pont / rail / bug / toit → toit / pont / rail / toit | <kbd>d</kbd><kbd>d</kbd>, <kbd>y</kbd><kbd>y</kbd>, <kbd>P</kbd>, <kbd>"</kbd><kbd>0</kbd> | Coffres des Registres, 9 frappes |

## Les simulateurs

Des mini-jeux cachés dans la ville. Chacun isole une notion de Vim dans une règle simple, avec un objectif de coups. Ils rapportent des routines, des implants ou des raccourcis.

| Simulateur | Notions | Principe |
|---|---|---|
| Simulateur de bond (démo) | <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd> | des plateformes-mots au-dessus du vide : récupérer deux clés et atteindre la sortie ; <kbd>:</kbd><kbd>q</kbd> pour sortir |
| Le Réacteur | <kbd>i</kbd> <kbd>v</kbd> <kbd>y</kbd> <kbd>p</kbd> | bâtir en Insertion, découper en Visuel, coller une passerelle |
| La Serre hydroponique | <kbd>d</kbd> + mouvement, <kbd>d</kbd><kbd>i</kbd><kbd>w</kbd>, <kbd>.</kbd> | tailler les bonnes rangées sans toucher aux jeunes pousses |
| Le Studio du Contrefacteur | golf de frappes | rendre un fichier identique au modèle, battre le fantôme du maître |
| Le Club Métronome | réflexes | atteindre chaque cible en une commande avant le temps suivant |
| Les Archives miroir | <kbd>/</kbd> <kbd>n</kbd> <kbd>*</kbd> <kbd>%</kbd> | retrouver un fichier dans des rayonnages infinis, sans marcher |

## Progression

- **Expérience et niveaux** : l’expérience fait monter de niveau et augmente l’intégrité, donc la marge d’erreur en combat.
- **Implants** : ils s’installent comme des options de `.vimrc`. L’implant relatif (`set relativenumber`), lâché par le glitch parasite, affiche les distances dans la marge.
- **Registre des glitchs** : chaque espèce rencontrée, avec la commande qui la bat le mieux.

## Les frappes et les étoiles

- Le HUD affiche le compteur de **frappes** de la zone. Comptent les touches en ville, en combat et en simulation ; lire un dialogue et l’écran de fin sont gratuits.
- **Étoile d’argent** : zone terminée. **Étoile d’or** : terminée sous le seuil de frappes de la zone (53 pour Petit-Octet, 86 pour le District Insertion, 148 pour le Marché des Opérateurs, 101 pour le Quartier Visuel, 92 pour les Coffres des Registres). Le seuil n’est pas le minimum possible : c’est une bonne route de référence plus 10 % de marge, et le record reste à battre.
- Le menu **☰ Zones** (<kbd>j</kbd> <kbd>k</kbd> <kbd>Entrée</kbd> <kbd>Échap</kbd>) permet de rejouer une zone terminée et garde le record de chaque zone dans le navigateur.
- L’écran de fin résume la partie et propose « Copier mon score ».

## Le clavier virtuel

Sur mobile, un bouton ouvre un clavier aux couleurs de l’écran. Les touches s’allument au fur et à mesure qu’on les apprend ; une touche tout juste gagnée pulse en lime et le bandeau l’annonce. Il n’y a pas de touche <kbd>K</kbd> majuscule : on fait <kbd>Maj</kbd> puis <kbd>k</kbd>, comme sur un vrai clavier. De même, la touche <kbd>Ctrl</kbd> s’arme avant <kbd>v</kbd> pour le Visuel bloc, et le clavier a ses touches <kbd>&lt;</kbd> et <kbd>&gt;</kbd>.

Un bouton **plein écran** fait tenir l’écran du jeu et le clavier virtuel ensemble ; quand la fenêtre est plus large que haute, le clavier se place à côté de l’écran.
