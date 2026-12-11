/* Katia, sur le quai : elle installe {i} et {a}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';

export function parlerAKatia(p: Pnj) {
  if (!JEU.cap.has('ia'))
    return dire(
      p.nom,
      [
        'Davaï, Cursy ! Tu as vu ce quartier ? La moitié des rues a été effacée. Il ne reste que des lignes vides.',
        'Ici, on ne répare pas avec un marteau : on écrit. Je t’installe le module d’insertion.',
        '{i} écrit juste avant le curseur, vers l’ouest. {a} écrit juste après, vers l’est. Chaque lettre tapée pose une dalle.',
        'Et quand tu as fini : {Échap}. Sinon tu restes en Insertion, et tout ce que tu tapes devient du texte. Même {h}, {j}, {k} et {l}.',
        'Va au bout du quai, à l’est, et tape {a}. Trois lettres, {Échap}, et tu passes.'
      ],
      () => {
        JEU.cap.add('ia');
        annoncer('Nouvelles routines : {i} et {a}, puis {Échap} pour revenir en Normal', 'ok');
      }
    );
  return dire(
    p.nom,
    repliqueSuivante('kea2', [
      [
        'En Insertion, tu deviens une barre, comme le curseur de Vim. Une barre, ça n’avance pas : ça écrit.',
        'Tant que la ligne du bas dit « -- INSERTION -- », {Échap} d’abord.'
      ],
      [
        'Une lettre de trop ? {Effacer} la retire, tant que tu es en Insertion. Chez nous, on ne jette rien, mais on ne gaspille pas non plus.'
      ],
      [
        'Ma grand-mère disait : « On ne laisse jamais un chantier ouvert. » En Vim, le chantier, c’est le mode Insertion. On le ferme avec {Échap}.'
      ],
      [
        'Puntatore a effacé ces rues pour vendre des passerelles en kit. Quatre-vingt-dix-neuf crédits la passerelle.',
        'Nous, on les écrit en trois lettres. Gratuitement, camarade.'
      ]
    ])
  );
}
