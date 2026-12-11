/* Ce que fait {K} à Petit-Octet sur les bornes, le Simulateur, le sas de la tour et les portes. */

import { JEU, annoncer, dire } from '../../etat';
import { ouvrirSimulateur } from '../../simulateur/simulateur';
import { terminerZone } from '../../ville/interactions';

/* Accès de Petit-Octet : bornes, simulateur, sas de la tour, portes. */
export const ACCES_PETIT_OCTET = {
  P: () =>
    JEU.r === 12
      ? dire('Borne holo', [
          '« Un nombre devant une commande la répète. {4k} : quatre cases vers le nord, en un seul ordre. »',
          'En dessous, une pub de la Famiglia : « Pourquoi taper quand on peut cliquer ? » Quelqu’un a tagué par-dessus : « {hjkl} ou rien. »'
        ])
      : dire('Borne holo', [
          '« Flux de données. Un seul relais permet de le franchir, sur la 8ᵉ ligne. »',
          '« Le Simulateur, au nord-ouest, installe la routine de bond. »'
        ]),
  S: () =>
    dire(
      'Simulateur de bond',
      JEU.cap.has('w')
        ? ['Le simulateur ronronne encore. Relancez l’épreuve pour viser l’objectif de bonds.']
        : [
            'Une voix synthétique : « Prouvez que vous savez bondir de mot en mot. »',
            'Épreuve : récupérez deux clés, puis atteignez la sortie. Ici, {w}, {b} et {e} sont permis.'
          ],
      () => ouvrirSimulateur()
    ),
  E: () => {
    if (JEU.vivants.c2)
      return dire('Sas de la tour', [
        'Le sas est verrouillé. L’interphone grésille : « Personne entre chez Don Puntatore sans rendez-vous. »',
        'Le glitch écho, sur la rue, garde la clé.'
      ]);
    dire(
      'Don Puntatore',
      [
        'Mamma mia… Guarda chi c’è. Le petit Cursy sait marcher, désintégrer et bondir.',
        'Tou as abîmé mon Écho. Ça, c’est pas très respectueux envers la Famiglia, capisce ?',
        'Ma les étages de ma tour, ils s’ouvrent qu’en mode Insertion. Et toi, piccolo, tou sais même pas écrire.',
        'On se reverra au District Insertion. Arrivederci… — Fin du chapitre 1.'
      ],
      terminerZone
    );
  },
  D: () =>
    annoncer(
      JEU.c === 3
        ? 'La planque de Root. Ça sent les nouilles et le café froid. La porte ne s’ouvre que sur mot de passe.'
        : 'L’atelier de Katia. Une pancarte : « Ici, on répare. On ne vend pas. »'
    )
};
