/* Ce que fait {K} au District Insertion : la borne du quai, le terminal de Root, l’ascenseur. */

import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { terminerZone } from '../../ville/interactions';

export const ACCES_DISTRICT_INSERTION = {
  P: () => {
    if (JEU.r === 12)
      return dire('Borne holo', [
        '« District Insertion. Les lignes vides, marquées « ~ », ne se traversent pas : elles s’écrivent. »',
        'En dessous, une pub de la Famiglia : « Passerelle en kit, 99 crédits. Livraison en six semaines. » Quelqu’un a tagué par-dessus : « {a} + 3 lettres. »'
      ]);
    if (JEU.cap.has('o'))
      return dire(
        'Root · holo',
        repliqueSuivante('root-z2', [
          [
            '*slurp* La Boucle, c’est juste en dessous de la place. Mets-toi au bord, {o}, quelques lettres, {Échap}.'
          ],
          [
            'Tu sais ce que fait une boucle sans sortie ? Elle chauffe. Néko-chan a dû refroidir le serveur avec un ventilateur de bureau.'
          ],
          [
            'En Vim, on passe plus de temps en Normal qu’en Insertion. On entre, on écrit, on ressort. Comme un bon raid.'
          ]
        ])
      );
    return dire(
      'Terminal de Root',
      ['Le terminal s’allume. Une odeur de nouilles sort du ventilateur.'],
      () =>
        dire(
          'Root · holo',
          [
            '*slurp* Cursy ! Tu es arrivé jusqu’à la place. Néko-chan surveille les caméras du district, elle t’a vu passer.',
            'La Boucle infinie s’est terrée en contrebas, sur une ligne que la Famiglia a coupée du reste. Aucune rue n’y descend.',
            'Alors tu vas en ouvrir une. {o} ouvre une nouvelle ligne sous tes pieds et passe en Insertion : ensuite, tu écris vers l’est.',
            'Place-toi au bord sud-est de la place : moins tu écris, moins tu tapes.'
          ],
          () => {
            JEU.cap.add('o');
            annoncer('Nouvelle routine : {o}, ouvrir une ligne en dessous', 'ok');
            dire('Néko-chan · holo', [
              'Et {O} ouvre une ligne au-dessus ! Root-senpai oublie toujours de le dire ♡'
            ]);
          }
        )
    );
  },
  E: () => {
    if (JEU.vivants.boucle)
      return dire('Ascenseur de la Famiglia', [
        'Les portes restent closes. Un écran clignote : « tant que vrai… tant que vrai… »',
        'La Boucle infinie bloque le mécanisme.'
      ]);
    return dire('Ascenseur de la Famiglia', ['Les portes s’ouvrent sur un « ding » très poli.'], () =>
      dire(
        'Don Puntatore · holo',
        [
          'Tou écris, maintenant. Insérer, ajouter, ouvrir des lignes… Pas mal, pour un petit curseur.',
          'Ma au Marché des Opérateurs, il faudra couper, copier, recoller. Et là, piccolo, mes gars t’attendent avec des ciseaux.',
          'Arrivederci… — Fin du chapitre 2.'
        ],
        terminerZone
      )
    );
  }
};
