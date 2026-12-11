/* Ping, le farmeur, près du flux : il montre le relais et le glitch écho. */

import type { Pnj } from '../../types';
import { JEU, dire, repliqueSuivante } from '../../etat';

export function parlerAPing(p: Pnj, deja: boolean) {
  if (!JEU.cap.has('w') && !deja)
    return dire(p.nom, [
      'Nǐ hǎo, Cursy ! Moi, je farme des paquets dans le flux, vingt heures par jour. Le loot est bon ce soir.',
      'Mais toi, tu passes pas : le flux est trop large, un pas de travers et tu te fais effacer.',
      'Va au Simulateur, au nord, installer la routine de bond. Après, reviens : je te montre mon spot.'
    ]);
  if (!JEU.cap.has('w'))
    return dire(
      p.nom,
      repliqueSuivante('ping0', [
        [
          'Toujours pas la routine de bond ? Le Simulateur est au nord, sur le chemin du haut. Moi, j’attends : je suis payé au paquet, pas à l’heure.'
        ],
        [
          'Tu vois ce flux ? Des millions de paquets par seconde. La Famiglia trouve ça sale.',
          'Moi, je trouve ça rentable.'
        ]
      ])
    );
  if (!JEU.vus.has('passeur2')) {
    JEU.vus.add('passeur2');
    return dire(p.nom, [
      'Bien joué, tu as la routine de bond ! Mon spot secret, c’est le relais, ligne 8. Place-toi au bord, puis {w}, et encore {w}.',
      'Avec l’implant relatif, la marge te dit combien de lignes descendre. Pas de frais pour toi, cette fois.',
      'De l’autre côté, le glitch écho bégaie : {dw} efface un mot entier, {r} puis une lettre remplace un caractère.',
      'Débarrasse-moi de lui : il fait fuir les clients. Xièxie !'
    ]);
  }

  if (!JEU.vivants.c2 && !JEU.vus.has('ping-echo')) {
    JEU.vus.add('ping-echo');
    return dire(p.nom, [
      'Tu as débogué l’Écho ! Mes clients reviennent, mon rendement remonte de quarante pour cent.',
      'Je te dois une faveur. Un jour, je te montrerai les macros de Root. Le vrai farm, c’est là.'
    ]);
  }

  return dire(
    p.nom,
    repliqueSuivante('ping', [
      [
        'Règle numéro un du farmeur : jamais un pas de trop. Douze pas à pied, ou deux bonds avec {w} ? Fais le calcul.',
        'C’est pour ça que j’aime Vim. Vim, c’est du farm optimisé.'
      ],
      [
        'Avant, je farmais pour la Famiglia. Vingt heures par jour, et Puntatore gardait quatre-vingt-dix pour cent du loot.',
        'Un jour, Root m’a montré les macros. Maintenant, je farme pour moi. Et pour la résistance.'
      ],
      ['Ma latence ? Trois cents millisecondes. Mais quand je réponds, je réponds juste.'],
      [
        'Katia m’a réparé mon antenne avec un trombone. Elle n’a rien voulu en échange.',
        'Dans ce métier, c’est la première fois qu’on me fait un prix pareil.'
      ]
    ])
  );
}
