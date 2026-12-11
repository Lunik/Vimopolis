/* Les rencontres avec les glitchs de Petit-Octet, et ce qui suit une victoire ou une défaite. */

import { lancerCombat } from '../../combat/combat';
import { COMBATS, JEU, annoncer, dire } from '../../etat';

export function rencontrePetitOctet(id: string) {
  const def = COMBATS[id];
  if (id === 'c1')
    return dire(
      def.nom,
      [
        'Alerte : glitch parasite détecté !',
        'Il a corrompu un mot. Réparez-le avec les commandes de Vim pour le déboguer.'
      ],
      () => lancerCombat(id)
    );
  dire(
    'Don Puntatore · holo',
    [
      'Eh, eh, eh… Le petit Cursy arrive jusqu’à ma porte. Bravo, piccolo.',
      'Je te présente l’Écho, mon meilleur homme de main. Il répète tout, il oublie rien. Capisce ?'
    ],
    () =>
      dire(
        def.nom,
        [
          'Le glitch écho se dresse devant la tour !',
          'Il répète et déforme tout ce qu’il touche. Restez proche de l’objectif de frappes, sinon il ronge votre intégrité.'
        ],
        () => lancerCombat(id)
      )
  );
}

export function victoirePetitOctet(id: string) {
  if (id === 'c1')
    return dire(
      'Butin',
      [
        'Le glitch laisse tomber un implant relatif.',
        'Implant installé : set relativenumber. La marge de gauche affiche désormais la distance de chaque ligne.',
        'Repérez une ligne, tapez ce nombre puis {j} ou {k} : vous y êtes en une commande.'
      ],
      () => {
        JEU.cap.add('rel');
        annoncer('Implant : numéros relatifs', 'ok');
        dire('Don Puntatore · holo', [
          'Tou as cassé un de mes petits glitchs, Cursy. C’est pas grave, j’en ai mille.',
          'Ma toi, tou n’as qu’une seule intégrité. Réfléchis bien avant de continuer, piccolo.'
        ]);
      }
    );
  annoncer('Glitch écho débogué ! Le sas de la tour est déverrouillé.', 'ok');
}

export function defaitePetitOctet() {
  dire(
    'Don Puntatore · holo',
    [
      'Ah, ah, ah ! Tou vois, piccolo ? Le clavier, c’est trop compliqué pour toi.',
      'Prends une souris. C’est plus simple. Et c’est seulement neuf crédits par mois.'
    ],
    () =>
      dire('Root', [
        'On t’a récupéré de justesse. J’ai recompilé ton intégrité entre deux bouchées de nouilles.',
        'N’écoute pas ce vendeur de tapis de souris. Corrige avec le moins de frappes possible : {f} puis une lettre t’y emmène directement.'
      ])
  );
}
