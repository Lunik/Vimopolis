import { solutionTapee } from './langue.mjs';
import * as X from '../src/jeu/logique/index.ts';

const { JEU } = X;
const T = s => {
  for (const k of s.split(' ')) {
    if (k.startsWith('<')) X.jouerTouche(k);
    else for (const ch of k) X.jouerTouche(ch);
  }
};
const passe = () => {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 30) X.jouerTouche('j');
};
const etat = l =>
  console.log(
    l.padEnd(14),
    '|',
    JEU.mode,
    `(${JEU.r},${JEU.c})`,
    'niv',
    JEU.niv,
    'xp',
    JEU.xp,
    'pv',
    JEU.pv,
    'cap',
    [...JEU.cap].join(','),
    '|',
    X.quete(),
    '|',
    JEU.msg
  );
X.lancerZone();
passe();
T('j h h K');
passe();
etat('doyenne');
T('6l K');
passe();
etat('forge');
T('4h 3k k');
etat('sur bloc');
T('l');
etat('retenu');
T('x');
passe();
etat('rocher');
T('k k k');
etat('vers c1');
passe();
etat('c1 intro');
if (JEU.combat) console.log('cible', JEU.combat.cible || { ...JEU.combat, def: { ...JEU.combat.def } });
T(solutionTapee('c1'));
etat('c1 combat');
T('<CR>');
passe();
etat('c1 fin');
// sanctuaire S (2,10): se placer en (3,10) face k
console.log(
  X.ALLIES_PETIT_OCTET.map(p => p.id + '@' + p.r + ',' + p.c).join(' '),
  X.GLITCHS_PETIT_OCTET.map(p => p.id + '@' + p.r + ',' + p.c).join(' ')
);
T('2k 4l k');
etat('vers S');
T('K');
passe();
etat('sanctuaire');
// BFS
const P = X.SIMULATEUR_CLES,
  D = X.SIMULATEUR_SORTIE;
const st0 = { r: 0, c: 0, want: 0, p: 0, path: [] };
const seen = new Set();
let q = [st0],
  sol = null;
while (q.length && !sol) {
  const n = [];
  for (const s of q) {
    for (const k of 'hjklwbe')
      for (const c of [1, 2, 3]) {
        const t = X.mouvementDansGrille(X.SIMULATEUR_GRILLE, s.r, s.c, s.want, k, c);
        if (!t || X.estDansLeVide(t.r, t.c)) continue;
        let p = s.p;
        P.forEach(([a, b], i) => {
          if (a === t.r && b === t.c) p |= 1 << i;
        });
        const tok = (c > 1 ? c : '') + k;
        const ns = { r: t.r, c: t.c, want: t.want, p, path: [...s.path, tok] };
        if (t.r === D[0] && t.c === D[1] && p === 3) {
          sol = ns;
          break;
        }
        const key = [t.r, t.c, t.want, p].join();
        if (!seen.has(key)) {
          seen.add(key);
          n.push(ns);
        }
      }
    if (sol) break;
  }
  q = n;
}
console.log('solution', sol && sol.path);
for (const tok of sol.path) for (const ch of tok) X.jouerTouche(ch);
console.log(JEU.enig && JEU.enig.msg);
T('<CR>');
passe();
etat('après énigme');
// passeur/gué: aller en (7,13) face l
T('3l 5j');
etat('gué');
T('w');
etat('w1');
T('w');
etat('w2');
T('2k l l l');
etat('chemin');
T('k');
passe();
etat('c2 combat?');
if (JEU.combat) console.log(JEU.combat.def.src, '->', JEU.combat.def.tgt);
T(solutionTapee('c2'));
console.log(JEU.combat && JEU.combat.msg, JEU.combat && JEU.combat.vim.L);
T('<CR>');
passe();
etat('c2 fin');
T('k k');
etat('sur sas');
T('K');
passe();
etat('fin');
console.log('FIN =', JEU.fin);
