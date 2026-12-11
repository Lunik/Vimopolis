// Parcours complet du District Insertion, frappe par frappe, avec les cas d’erreur de l’insertion.
import * as X from '../src/jeu/logique/index.ts';

const { JEU } = X;
const echec = t => {
  console.log('ÉCHEC :', t);
  process.exit(1);
};
if (!X.CARTE_DISTRICT_INSERTION.every(l => l.length === 26) || X.CARTE_DISTRICT_INSERTION.length !== 15)
  echec('la carte du District Insertion doit faire 26 × 15');
const T = s => {
  for (const k of s.split(' ')) {
    if (k.startsWith('<')) X.jouerTouche(k);
    else for (const ch of k) X.jouerTouche(ch);
  }
};
const passe = () => {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 40) X.jouerTouche('j');
};
const etat = l =>
  console.log(
    l.padEnd(16),
    '|',
    JEU.mode,
    `(${JEU.r},${JEU.c})`,
    JEU.ins ? 'INS' : '   ',
    'frappes',
    String(JEU.frappes).padStart(3),
    '|',
    X.quete(),
    '|',
    JEU.msg
  );
const combat = cle => {
  passe();
  if (JEU.mode !== 'combat') echec('pas de combat ' + cle);
  T(cle);
  if (JEU.combat.fini !== 'victoire') echec('combat ' + JEU.combat.id + ' ' + JEU.combat.vim.L.join('/'));
  T('<CR>');
  passe();
};
X.lancerZone('insertion');
passe();
etat('départ');
T('a');
etat('a sans module');
if (JEU.ins) echec('a sans module');
T('2l K');
passe();
etat('Katia');
T('l');
T('l');
etat('au bord');
T('a');
etat('a');
if (!JEU.ins) echec('a doit passer en Insertion');
T('v i <BS>');
etat('effacer');
T('d e <Esc>');
etat('passerelle');
if (JEU.M[12][9] !== 'L' || JEU.ins) echec('passerelle du quai');
T('3l');
combat('w i r <Esc> w w a i <Esc>');
etat('lacune');
T('3l 3k');
etat('sur Ping');
T('K');
passe();
etat('Ping');
T('A');
etat('A');
T('k j l <Esc>');
etat('passerelle 2');
if (JEU.M[9][23] !== 'L') echec('passerelle de Ping');
T('l 3k');
etat('bloc');
T('x 2k');
etat('rue Haute');
T('b');
combat('A n <Esc> 0 i r <Esc>');
etat('tronqueur');
T('I');
etat('I');
T('o u e s <Esc>');
etat('place');
if (JEU.M[4][6] !== 'L') echec('passerelle de la place');
T('o');
etat('o sans routine');
T('h j 4h K');
passe();
etat('terminal');
T('j 4l o');
etat('o');
if (JEU.r !== 7) echec('o doit ouvrir une ligne');
T('b a s <Esc>');
etat('ligne ouverte');
if (JEU.M[7][8] !== 'L') echec('ligne vers la tanière');
T('l 4l');
passe();
if (JEU.mode !== 'combat') echec('pas de combat contre la Boucle');
for (const k of ['A', ' ', ':', '<Esc>', 'j', 'I', ' ', ' ', '<Esc>', 'o', ...'sortir', '<Esc>'])
  X.jouerTouche(k);
if (JEU.combat.fini !== 'victoire') echec('Boucle : ' + JSON.stringify(JEU.combat.vim.L));
X.jouerTouche('<CR>');
passe();
etat('Boucle');
T('4l');
etat('ascenseur');
T('K');
passe();
etat('fin');
console.log('FIN =', JEU.fin, JEU.resultat);
if (!JEU.fin || JEU.resultat.zone !== 'insertion') echec('la zone doit se terminer');
