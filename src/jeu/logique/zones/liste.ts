/* Les zones de Vimopolis, dans l’ordre du jeu.
   Finir une zone donne l’étoile d’argent ; la finir avec le minimum de frappes donne l’étoile d’or.
   Ces minimums sont vérifiés par les solveurs des tests, qui jouent toutes les routes possibles. */

export const ZONES = [
  {
    id: 'bas-tampon',
    nom: 'Petit-Octet',
    notions: '{h}{j}{k}{l}, comptes, {x}, {f}, {w} {b} {e}, {d}{w}, {r}',
    min: 48,
    jouable: true
  },
  {
    id: 'insertion',
    nom: 'District Insertion',
    notions: '{i} {a}, {A} {I}, {o}, {Échap}',
    min: 78,
    jouable: true
  },
  { id: 'operateurs', nom: 'Marché des Opérateurs', notions: '{d} {c} {y} + mouvements, {.}' },
  { id: 'visuel', nom: 'Quartier Visuel', notions: '{v} {V}, {p}, {>}' },
  { id: 'registres', nom: 'Coffres des Registres', notions: '{"}{a}, {q}{a}…{@}{a}, {m}{a}' },
  { id: 'spire', nom: 'Spire de Commande', notions: '{/}, {:}{s}, {:}{g}' }
];
