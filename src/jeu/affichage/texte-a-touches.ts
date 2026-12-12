/* Les textes du jeu marquent les touches entre accolades : « tapez {x} », « {Maj}{k} ».
   Chaque touche devient une boîte <kbd> ; une majuscule s’écrit Maj puis la lettre. */
/* Les touches nommées : leur nom reste français dans le balisage, l’affichage traduit le libellé (interface.touches). */
export const NOMMEES = new Set(['Entrée', 'Échap', 'Espace', 'Maj', 'Ctrl', 'Tab', 'Effacer']);
type Segment = { x: string; k?: undefined } | { k: string; x?: undefined };

export function segments(t: string): Segment[] {
  const out: Segment[] = [],
    re = /\{([^{}]*)\}/g;
  let i = 0,
    m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (m.index > i) out.push({ x: t.slice(i, m.index) });
    if (NOMMEES.has(m[1])) out.push({ k: m[1] });
    else
      for (const ch of m[1]) {
        if (/[A-Z]/.test(ch)) out.push({ k: 'Maj' }, { k: ch.toLowerCase() });
        else out.push({ k: ch === ' ' ? 'Espace' : ch });
      }
    i = re.lastIndex;
  }

  if (i < t.length) out.push({ x: t.slice(i) });
  return out;
}

/* Le nombre de caractères affichés, une touche comptant pour un. */
export const longueurVisible = (t: string) => segments(t).reduce((n, s) => n + (s.k ? 1 : s.x!.length), 0);
