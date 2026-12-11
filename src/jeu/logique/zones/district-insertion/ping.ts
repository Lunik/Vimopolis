/* Ping, au nord : il installe {A} et {I}. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';

export function parlerAPing(p: Pnj) {
  if (!JEU.cap.has('AI'))
    return dire(
      p.nom,
      [
        'Nǐ hǎo, Cursy ! Bienvenue sur mon nouveau spot. Ici, le loot, c’est des lettres.',
        'Regarde : la rue s’arrête à l’est. Toi, tu filerais avec {w}, puis {a}. Deux frappes avant même d’écrire.',
        'Moi, je fais {A}. Une seule frappe : {A} t’envoie au bout de la ligne et passe en Insertion. {I} fait pareil, au début de la ligne.',
        'Je te les installe. Farm optimisé, zéro pas perdu. Xièxie !'
      ],
      () => {
        JEU.cap.add('AI');
        annoncer('Nouvelles routines : {A} et {I}, au bout et au début de la ligne', 'ok');
      }
    );
  if (!JEU.vivants.boucle && !JEU.vus.has('ping-boucle')) {
    JEU.vus.add('ping-boucle');
    return dire(p.nom, [
      'La Boucle s’est arrêtée ? Mes serveurs ont refroidi de dix degrés. Je farme deux fois plus vite.',
      'Je te dois encore une faveur. Je les note, tu sais. Dans un tableur.'
    ]);
  }

  return dire(
    p.nom,
    repliqueSuivante('ping2', [
      ['{A} pour la fin de la ligne, {I} pour le début. Le milieu, c’est pour les touristes.'],
      ['Le bloc corrompu, sur la route du nord ? Tu as toujours {x}. Une frappe, et il n’existe plus.'],
      [
        'La Boucle infinie tourne au fond du quartier depuis 1987. Personne ne lui a jamais appris à sortir.',
        'Quand tu la croiseras, pense qu’il lui manque une ligne.'
      ],
      ['Root dit qu’à la Spire, on se téléporte en tapant un mot. En attendant, je farme des lettres.']
    ])
  );
}
