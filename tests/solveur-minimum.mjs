// Solveur : nombre minimal de frappes pour finir Bas-Tampon (Dijkstra sur l’état du moteur).
import { SOLUTION } from './langue.mjs';
import * as X from '../src/jeu/logique/index.ts';

const { JEU } = X;
// 1. simulateur : minimum en frappes
function simMin() {
  const P = X.SIMULATEUR_CLES,
    D = X.SIMULATEUR_SORTIE;
  const cle = s => [s.r, s.c, s.want, s.p].join();
  const dist = new Map([[cle({ r: 0, c: 0, want: 0, p: 0 }), 0]]);
  let front = [{ r: 0, c: 0, want: 0, p: 0, cost: 0, path: [] }];
  let best = null;
  while (front.length) {
    front.sort((a, b) => a.cost - b.cost);
    const s = front.shift();
    if (best && s.cost >= best.cost) break;
    for (const k of 'hjklwbe')
      for (let n = 1; n <= 9; n++) {
        const t = X.mouvementDansGrille(X.SIMULATEUR_GRILLE, s.r, s.c, s.want, k, n);
        if (!t || X.estDansLeVide(t.r, t.c)) continue;
        let p = s.p;
        P.forEach(([a, b], i) => {
          if (a === t.r && b === t.c) p |= 1 << i;
        });
        const tok = (n > 1 ? n : '') + k;
        const ns = { r: t.r, c: t.c, want: t.want, p, cost: s.cost + tok.length, path: [...s.path, tok] };
        if (t.r === D[0] && t.c === D[1] && p === (1 << P.length) - 1) {
          if (!best || ns.cost < best.cost) best = ns;
          continue;
        }
        const kk = cle(ns);
        if (dist.has(kk) && dist.get(kk) <= ns.cost) continue;
        dist.set(kk, ns.cost);
        front.push(ns);
      }
  }
  return best;
}
const SIM = simMin();
const COMBATS_OPT = { c1: SOLUTION.c1.join(''), c2: SOLUTION.c2.join('') };
const passe = () => {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 60) X.jouerTouche('j');
};
function joue(tok) {
  for (const ch of tok) X.jouerTouche(ch);
  passe();
  for (let g = 0; g < 4; g++) {
    if (JEU.mode === 'combat') {
      const id = JEU.combat.id;
      for (const ch of COMBATS_OPT[id]) X.jouerTouche(ch);
      if (JEU.combat.fini !== 'victoire') throw 'combat ' + id;
      X.jouerTouche('<CR>');
      passe();
    }
    if (JEU.mode === 'enigme') {
      for (const t of SIM.path) for (const ch of t) X.jouerTouche(ch);
      if (!JEU.enig.fini) throw 'sim';
      X.jouerTouche('<CR>');
      passe();
    }
  }
}
const snap = () => {
  const { dlg, combat, enig, ...r } = JEU;
  return structuredClone(r);
};
const charge = s => {
  Object.assign(JEU, structuredClone(s), { dlg: null, combat: null, enig: null });
};
const cle = () =>
  [
    JEU.r,
    JEU.c,
    [...JEU.cap].sort(),
    JEU.vivants.c1,
    JEU.vivants.c2,
    JEU.M[8][6],
    JEU.fin,
    JEU.entree,
    [...JEU.vus].sort()
  ].join('|');
X.lancerZone();
passe();
JEU.frappes = 0;
const TOKS = [];
for (const d of 'hjkl') for (let n = 1; n <= 24; n++) TOKS.push((n > 1 ? n : '') + d);
for (const d of 'wb') for (let n = 1; n <= 3; n++) TOKS.push((n > 1 ? n : '') + d);
TOKS.push('x', 'K');
let file = [{ s: snap(), path: [] }];
const vu = new Map([[cle(), 0]]);
let fin = null;
while (file.length) {
  file.sort((a, b) => a.s.frappes - b.s.frappes);
  const { s, path } = file.shift();
  if (fin && s.frappes >= fin.s.frappes) break;
  for (const t of TOKS) {
    charge(s);
    try {
      joue(t);
    } catch (e) {
      continue;
    }
    if (JEU.fin) {
      if (!fin || JEU.frappes < fin.s.frappes) fin = { s: snap(), path: [...path, t] };
      continue;
    }
    const k = cle();
    if (vu.has(k) && vu.get(k) <= JEU.frappes) continue;
    vu.set(k, JEU.frappes);
    file.push({ s: snap(), path: [...path, t] });
  }
}
console.log('simulateur', SIM.cost, SIM.path.join(' '));
console.log('MIN', fin.s.frappes, 'route', fin.path.join(' '));
// vérification : rejouer la route depuis zéro
X.lancerZone();
passe();
for (const t of fin.path) joue(t);
console.log('rejoué', JEU.frappes, JEU.fin, JEU.resultat);
