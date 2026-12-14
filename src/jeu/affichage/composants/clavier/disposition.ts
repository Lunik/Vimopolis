/* La disposition du clavier virtuel : un AZERTY réduit aux touches utiles.
   Chaque touche : [libellé, touche envoyée au jeu, classes CSS]. */
export const RANGEES: [string, string, string?][][] = [
  [
    ['Échap', '<Esc>', 'spe large'],
    [':', ':'],
    ['!', '!'],
    ['~', '~'],
    ['.', '.'],
    ['$', '$'],
    ['"', '"'],
    ['<', '<'],
    ['>', '>'],
    ['⌫', '<BS>', 'spe large']
  ],
  [...'1234567890'].map(c => [c, c]),
  [...'azertyuiop'].map(c => [c, c]),
  [...'qsdfghjklm'].map(c => [c, c]),
  [['⇧', '<Maj>', 'spe large'], ...[...'wxcvbn'].map(c => [c, c] as [string, string])],
  [
    ['Ctrl', '<Ctrl>', 'spe large'],
    ['espace', ' ', 'espace spe'],
    ['Entrée', '<CR>', 'spe large']
  ]
];

/* Les libellés écrits en toutes lettres, traduits à l’affichage (interface.touches). */
export const LIBELLES_TRADUITS = new Set(['Échap', 'espace', 'Entrée', 'Ctrl']);

/* Les noms lus par les lecteurs d’écran, quand le libellé ne suffit pas (clés de interface.touches). */
export const NOMS_ACCESSIBLES: Record<string, string> = {
  '<Esc>': 'Échap',
  '<BS>': 'Effacer',
  '<CR>': 'Entrée',
  ' ': 'Espace',
  '<Maj>': 'majusculeAide',
  '<Ctrl>': 'ctrlAide'
};
