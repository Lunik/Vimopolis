/* La camarade Katia, à l’atelier de patchs : elle installe {x}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('x'))
    return dire(
      p.nom,
      [
        'Davaï, Cursy, entre ! Bloc corrompu sur la rue du Nord ? Nu, pas de problème. Ici, on répare tout avec un marteau et du ruban adhésif.',
        'Je t’installe le module {x}. Matériel de l’ancien temps : moche, lourd, indestructible. Comme moi.',
        'Monte sur le bloc et tape {x}. Bam ! Il se désintègre sous toi.',
        'Dans un texte, {x} efface le caractère sous le curseur. Contre les glitchs, ça marche aussi, tovarich.'
      ],
      () => {
        JEU.cap.add('x');
        annoncer('Nouvelle routine : {x}', 'ok');
        dire(
          'Don Puntatore · holo',
          [
            'Eh, camarade Katia… Toujours à bricoler dans ton petit atelier ?',
            'Tou installes des modules sans licence de la Famiglia. Ça, c’est très mauvais pour la santé de ton atelier, capisce ?'
          ],
          () =>
            dire(p.nom, [
              'Nu, va cliquer ailleurs, Puntatore ! Mon atelier a survécu à des coupures de courant plus terribles que toi.',
              'Toi, Cursy, file. Et désintègre-moi ce bloc.'
            ])
        );
      }
    );
  return dire(
    p.nom,
    repliqueSuivante('kea', [
      [
        'Le module {x}, c’est ta lame, camarade. Vise d’abord le caractère fautif avec {f}, puis frappe.',
        'Une frappe, un glitch. Pas de gaspillage. Chez nous, on ne jette rien, on répare.'
      ],
      [
        'Tu t’es trompé de touche ? {u}, et on annule. Même moi, je rate un coup de marteau, parfois.',
        'On ne pleure pas, on recommence. C’est ça, le travail.'
      ],
      [
        'Puntatore vend des souris à crédit. Moi, je répare les claviers gratuitement.',
        'Devine qui les gens viennent voir à trois heures du matin.'
      ],
      [
        'Ma grand-mère avait un terminal de l’ancien temps. Quarante ans, jamais une panne. Elle disait : « Ce qui est simple ne casse pas. »',
        'Vim, c’est pareil, camarade. Simple. Et ça ne casse pas.'
      ],
      [
        'Root ? Il mange des nouilles sur mon établi et il laisse des miettes dans mes condensateurs.',
        'Mais quand le réseau tombe, c’est lui qui le relève. Alors je le laisse faire. On est une équipe.'
      ]
    ])
  );
}
