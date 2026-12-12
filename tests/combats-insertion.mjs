// Solveur des combats du District Insertion : nombre minimal de frappes (IDA*).
// Les cibles ne demandent que des ajouts : chaque frappe réduit la distance d’édition d’au plus 1,
// ce qui fait de cette distance une borne admissible. On exclut donc les suppressions,
// et une lettre tapée en Insertion doit rapprocher le texte de la cible.
import './langue.mjs';
import * as X from '../src/jeu/logique/index.ts';

const { Vim, COMBATS } = X;
const dist = X.distanceEdition;
function cloner(v) {
  const w = new Vim(v.L);
  Object.assign(w, { r: v.r, c: v.c, want: v.want, mode: v.mode, t: v.t.slice() });
  return w;
}
function resoudre(id) {
  const { src, tgt } = COMBATS[id];
  const reste = [...tgt];
  for (const ch of src) {
    const i = reste.indexOf(ch);
    if (i >= 0) reste.splice(i, 1);
  }
  const manquants = [...new Set(reste)].filter(ch => ch !== '\n'),
    presents = [...new Set([...src])].filter(ch => ch !== '\n');
  const NORMAL = [
    'h',
    'l',
    'j',
    'k',
    'w',
    'b',
    'e',
    '0',
    '^',
    '$',
    'i',
    'a',
    'I',
    'A',
    'o',
    'O',
    ...presents.map(ch => 'f' + ch),
    ...presents.map(ch => 'F' + ch)
  ];
  const INSERT = [...manquants, '<Esc>'];
  const borne = v => dist(v.L.join('\n'), tgt) + (v.mode === 'insert' ? 1 : 0);
  let chemin = [];
  function cherche(v, cout, limite, vus) {
    const f = cout + borne(v);
    if (f > limite) return f;
    if (v.mode === 'normal' && v.L.join('\n') === tgt) return true;
    let min = Infinity;
    for (const k of v.mode === 'insert' ? INSERT : NORMAL) {
      const w = cloner(v);
      for (const ch of k === '<Esc>' ? [k] : [...k]) w.key(ch);
      if (v.mode === 'insert' && k !== '<Esc>' && dist(w.L.join('\n'), tgt) >= dist(v.L.join('\n'), tgt))
        continue;
      const cle = w.L.join('\n') + '|' + w.r + ',' + w.c + w.mode;
      if (vus.get(cle) <= cout + k.length && k !== '<Esc>') continue;
      vus.set(cle, cout + (k === '<Esc>' ? 1 : k.length));
      chemin.push(k);
      const r = cherche(w, cout + (k === '<Esc>' ? 1 : k.length), limite, vus);
      if (r === true) return true;
      chemin.pop();
      if (r < min) min = r;
    }
    return min;
  }
  const v0 = new Vim(src.split('\n'));
  for (let limite = borne(v0); limite < 40; limite++) {
    chemin = [];
    if (cherche(v0, 0, limite, new Map()) === true) return { cout: limite, chemin };
  }
}
let ok = true;
for (const id of ['i1', 'i2', 'boucle']) {
  const s = resoudre(id),
    par = COMBATS[id].par;
  console.log(id, 'minimum', s.cout, 'objectif', par, s.chemin.map(k => (k === ' ' ? '␣' : k)).join(' '));
  if (s.cout !== par) ok = false;
}
if (!ok) {
  console.log('ÉCHEC : un objectif ne correspond pas au minimum');
  process.exit(1);
}
