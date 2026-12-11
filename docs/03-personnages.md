# 3. Personnages

La planche illustrée est sur le site : [personnages](https://lunik.github.io/Vimopolis/personnages/). Chaque personnage a un portrait de dialogue et un sprite de carte qui sortent **du même dessin**, une **forme primaire** reconnaissable en aplat à 44 px, une **couleur de rôle** et un **visage en ASCII**.

## Cursy, le héros

- **Rôle** : un curseur que la Famiglia n’a pas réussi à effacer.
- **Forme** : rectangle plein, le seul personnage en inverse vidéo (corps cyan, visage sombre).
- **Signes** : il pâlit une fois toutes les trois secondes, comme un vrai curseur ; un trait « _ » à ses pieds ; sur le portrait, une traînée de ses positions passées et ses quatre touches qui flottent, chacune à son rythme : <kbd>k</kbd> en haut, <kbd>j</kbd> en bas, <kbd>h</kbd> à gauche, <kbd>l</kbd> à droite.
- **Voix** : il ne parle pas. *« \*clignote\* Pas de flèches ? Pas grave. J’ai h j k l. »*

## Root, le mentor

- **Rôle** : ingénieur légendaire, chef de la résistance de Petit-Octet.
- **Forme** : cercle, la plus large de la troupe, coiffé d’un gros casque.
- **Signes** : lunettes rondes, sans écran (ses yeux ASCII sont dans les verres) ; bol de nouilles avec baguettes plantées dedans et vapeur qui ondule ; barbe de trois jours, tache de café.
- **Essence** : gros, lent à se lever, imbattable au clavier. Il vit de nouilles et de café froid.
- **Voix** : vieux geek bienveillant. *« Conseil de vieux briscard : un nombre devant une commande la répète. 6l, et tu es chez elle. »*
- **Ce qu’il apprend** : les comptes. Avant de lui parler, les chiffres ne font rien.

## Néko-chan, l’IA holographique

- **Rôle** : l’intelligence holographique de Root, la seule qui puisse lui dire d’aller dormir.
- **Forme** : triangle, robe triangulaire et couettes qui tombent droit.
- **Signes** : translucide, lignes de balayage, oreilles de chat, faisceau et socle de projecteur. Elle flotte à côté de Root, sur le portrait comme sur la carte, et prend les mêmes expressions que lui.
- **Voix** : douce, inquiète pour Root. *« Ganbatte, Cursy ! Root-senpai compte sur toi <3 »*

## La camarade Katia, la bricoleuse

- **Rôle** : bricoleuse de l’atelier de patchs.
- **Forme** : trapèze, un corps qui s’évase vers le bas, coiffé d’une chapka à rabats.
- **Signes** : lunettes de soudeuse autour des yeux ASCII ; une vraie clé à molette, tenue en diagonale ; salopette, ceinture à outils, bottes, étincelles.
- **Essence** : elle répare tout avec un marteau et du ruban adhésif. Directe, chaleureuse, n’a peur de rien.
- **Voix** : vocabulaire de camarade, jamais d’accent caricatural (« davaï », « tovarich », « nu »). *« Davaï, Cursy, entre ! Ici, on répare tout avec un marteau et du ruban adhésif. »*
- **Ce qu’elle apprend** : <kbd>x</kbd>, le module de désintégration.

## Ping, le farmeur

- **Rôle** : farmeur de paquets, campé près du flux.
- **Forme** : ovale, une tête ronde sur un corps arrondi, adossé à un sac à dos de randonnée.
- **Signes** : casque de téléopérateur bas de gamme d’un seul tenant, micro-perche et câble qui pend ; antenne à diode vissée sur l’arceau ; « +1 loot » qui monte au-dessus de lui.
- **Essence** : joueur de MMO reconverti, il farme vingt heures par jour et connaît chaque relais du flux. Il calcule tout en loot.
- **Voix** : jargon de MMO et quelques mots de mandarin (« nǐ hǎo »), sans caricature d’accent. *« Nǐ hǎo, Cursy ! Moi, je farme des paquets dans le flux, vingt heures par jour. Le loot est bon ce soir. »*
- **Ce qu’il apprend** : où franchir le flux, et comment optimiser ses frappes.

## Don Puntatore, l’antagoniste

- **Rôle** : parrain de la Famiglia Puntatore, le pointeur de souris devenu parrain.
- **Forme** : flèche, le pointeur classique, plus massif que les alliés.
- **Signes** : fedora en feutre enfoncé sur la pointe, ruban rouge ; air suffisant par défaut (<code>-u-</code>) ; cravate rouge inclinée dans l’axe du pointeur, qui se balance ; ombre au sol en forme de flèche ; deux sbires-flèches dans son dos.
- **Essence** : il a confisqué les flèches du clavier et vend des clics. Poli, menaçant, très content de lui.
- **Voix** : parrain de film de gangsters, avec un accent italien (« capisce ? », « piccolo », « tou »). *« Les flèches du clavier, elles sont à moi. Vous voulez bouger ? Vous cliquez. Capisce ? »*
- **Mode de présence** : il intervient souvent **en hologramme**, au milieu du dialogue d’un autre.

## Les glitchs, les ennemis

- **Rôle** : des fautes de frappe qui ont pris confiance en elles.
- **Forme** : grilles de pixels, dédoublées en magenta sombre (jamais en cyan, la couleur du joueur), yeux glacés.
- **Espèces** : voir [Gameplay](04-gameplay.md#les-glitchs). Dans la démo, le **parasite** (une tique à pattes) et l’**écho** (une onde sonore en losange).

## Les voix sans visage

Le Système, les bornes holo, le Simulateur de bond, le butin et le sas de la tour parlent par un **moniteur flottant**, avec un signe sur l’écran : `>_`, `i`, `[w]`, `+1`, `#`.

## Expressions

Toute la troupe partage la même grille de visage (26 × 16) et cinq expressions :

| Expression | ASCII |
|---|---|
| Neutre | `o _ o` |
| Joie | `^ _ ^` |
| Colère | `\o n o/` |
| Surprise | `O o O` |
| Suffisant | `- u -` |
| Clignement | `- _ -` |

Dans le jeu, l’expression de chaque réplique est déduite de son texte : une exclamation rend joyeux, « Alerte » surprend, parler de la Famiglia fâche les alliés, et Don Puntatore ne quitte son air suffisant que quand on abîme ses glitchs.
