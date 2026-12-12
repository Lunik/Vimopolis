/* Les objectifs des combats du District Insertion sont le minimum de frappes possible (IDA*).
   Les cibles ne demandent que des ajouts : chaque frappe réduit la distance d’édition d’au plus 1,
   ce qui fait de cette distance une borne admissible. On exclut donc les suppressions,
   et une lettre tapée en Insertion doit rapprocher le texte de la cible. */
import { expect, test } from 'vitest';
import './aide/langue';
import * as X from '../src/jeu/logique';

const { Vim, COMBATS } = X;
const dist = X.distanceEdition;
function cloner(v: InstanceType<typeof Vim>) {
  const w = new Vim(v.L);
  Object.assign(w, { r: v.r, c: v.c, want: v.want, mode: v.mode, t: v.t.slice() });
  return w;
}
function resoudre(id: string): { cout: number; chemin: string[] } {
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
  const borne = (v: InstanceType<typeof Vim>) => dist(v.L.join('\n'), tgt) + (v.mode === 'insert' ? 1 : 0);
  let chemin: string[] = [];
  function cherche(
    v: InstanceType<typeof Vim>,
    cout: number,
    limite: number,
    vus: Map<string, number>
  ): number | true {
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
      if (r < min) min = r as number;
    }
    return min;
  }
  const v0 = new Vim(src.split('\n'));
  for (let limite = borne(v0); limite < 40; limite++) {
    chemin = [];
    if (cherche(v0, 0, limite, new Map()) === true) return { cout: limite, chemin };
  }
}
/* La solution trouvée s’affiche avec ␣ pour les espaces : la Boucle en tape plusieurs. */
const lisible = (chemin: string[]) => chemin.map(k => (k === ' ' ? '␣' : k)).join(' ');

for (const id of ['i1', 'i2', 'boucle'])
  test(`l’objectif de ${id} est le minimum de frappes`, () => {
    const s = resoudre(id);
    expect(s, `${id} sans solution sous 40 frappes`).toBeDefined();
    expect(s.cout, `${id} : minimum ${s.cout}, par ${lisible(s.chemin)}`).toBe(COMBATS[id].par);
  });
