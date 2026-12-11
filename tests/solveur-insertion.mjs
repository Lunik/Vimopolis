// Solveur : nombre minimal de frappes pour finir le District Insertion (Dijkstra sur l’état du moteur).
// Les combats se jouent avec leur solution minimale, prouvée par combats-insertion.js.
import * as X from '../src/jeu/logique/index.ts';

const { JEU } = X;
const COMBATS_OPT = {
  i1: ['w', 'i', 'r', '<Esc>', 'w', 'w', 'a', 'i', '<Esc>'],
  i2: ['I', 'r', '<Esc>', 'A', 'n', '<Esc>'],
  boucle: ['A', ' ', ':', '<Esc>', 'j', 'I', ' ', ' ', '<Esc>', 'o', ...'sortir', '<Esc>']
};
const passe = () => {
  let i = 0;
  while (JEU.mode === 'dialogue' && i++ < 60) X.jouerTouche('j');
};
/* Un jeton est une suite de touches ; s’il déclenche une rencontre en cours de route, il est invalide,
   sauf s’il s’arrête là (A, I, un pas ou un bond qui tombe sur un glitch).
   Une insertion n’est gardée que si sa passerelle atteint la rive : une passerelle laissée à moitié
   obligerait à revenir l’achever, ce qui coûte au moins une frappe d’entrée de plus. */
function joue(tok) {
  tok.forEach((k, i) => {
    if (i > 0 && JEU.mode !== 'monde') throw 'rencontre au milieu du jeton';
    if (k === '<Esc>' && JEU.ins && X.estBloquee(JEU.r, JEU.c + JEU.ins.sens)) throw 'passerelle inachevée';
    X.jouerTouche(k);
  });
  if (JEU.mode === 'monde' && JEU.ins) throw 'insertion non refermée';
  passe();
  for (let g = 0; g < 4 && JEU.mode === 'combat'; g++) {
    const id = JEU.combat.id;
    for (const k of COMBATS_OPT[id]) X.jouerTouche(k);
    if (JEU.combat.fini !== 'victoire') throw 'combat ' + id;
    X.jouerTouche('<CR>');
    passe();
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
    JEU.vivants.i1,
    JEU.vivants.i2,
    JEU.vivants.boucle,
    JEU.M.map(l => l.join('')).join(''),
    JEU.fin,
    JEU.entree,
    JEU.vus.has('ping2')
  ].join('|');
const TOKS = [];
for (const d of 'hjkl') for (let n = 1; n <= 24; n++) TOKS.push([...(n > 1 ? String(n) : ''), d]);
for (const d of 'wb') for (let n = 1; n <= 2; n++) TOKS.push([...(n > 1 ? String(n) : ''), d]);
TOKS.push(['x'], ['K'], ['A'], ['I']);
for (const k of 'iaAIoO') for (let n = 1; n <= 8; n++) TOKS.push([k, ...'z'.repeat(n), '<Esc>']);
/* Tas binaire sur le nombre de frappes. */
const tas = [],
  pousse = e => {
    tas.push(e);
    let i = tas.length - 1;
    while (i) {
      const p = (i - 1) >> 1;
      if (tas[p].f <= tas[i].f) break;
      [tas[p], tas[i]] = [tas[i], tas[p]];
      i = p;
    }
  };
const tire = () => {
  const t = tas[0],
    d = tas.pop();
  if (tas.length) {
    tas[0] = d;
    let i = 0;
    for (;;) {
      const a = 2 * i + 1,
        b = a + 1;
      let m = i;
      if (a < tas.length && tas[a].f < tas[m].f) m = a;
      if (b < tas.length && tas[b].f < tas[m].f) m = b;
      if (m === i) break;
      [tas[m], tas[i]] = [tas[i], tas[m]];
      i = m;
    }
  }
  return t;
};
X.lancerZone('insertion');
passe();
JEU.frappes = 0;
const vu = new Map([[cle(), 0]]);
pousse({ f: 0, s: snap(), path: [] });
let fin = null,
  n = 0;
while (tas.length) {
  const { f, s, path } = tire();
  if (fin && f >= fin.f) break;
  if (vu.get(s.cle) < f) continue;
  n++;
  for (const t of TOKS) {
    charge(s);
    try {
      joue(t);
    } catch (e) {
      continue;
    }
    if (JEU.fin) {
      if (!fin || JEU.frappes < fin.f) fin = { f: JEU.frappes, path: [...path, t] };
      continue;
    }
    const k = cle();
    if (vu.has(k) && vu.get(k) <= JEU.frappes) continue;
    vu.set(k, JEU.frappes);
    const sn = snap();
    sn.cle = k;
    pousse({ f: JEU.frappes, s: sn, path: [...path, t] });
  }
}
const lisible = t =>
  t
    .map(k => (k === '<Esc>' ? '⎋' : k))
    .join('')
    .replace(/z+/g, z => `+${z.length}`);
console.log('états explorés', n);
console.log('MIN', fin.f, 'route', fin.path.map(lisible).join(' '));
X.lancerZone('insertion');
passe();
for (const t of fin.path) joue(t);
console.log('rejoué', JEU.frappes, JEU.fin, JEU.resultat);
const z = X.ZONES.find(z => z.id === 'insertion');
if (JEU.frappes !== fin.f || !JEU.fin) {
  console.log('ÉCHEC : la route ne se rejoue pas');
  process.exit(1);
}
if (z.min !== fin.f) {
  console.log(`ÉCHEC : ZONES indique un minimum de ${z.min}, le solveur trouve ${fin.f}`);
  process.exit(1);
}
