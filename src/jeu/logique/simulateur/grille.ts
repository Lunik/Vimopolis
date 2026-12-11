/* Les mouvements de mot de Vim ({w} {b} {e}) appliqués à une grille de plateformes :
   chaque plateforme est un « mot », les deux couleurs sont les deux classes de mots. */

export function creerGrille(rows, kind) {
  return {
    n: rows.length,
    len: r => rows[r].length,
    k: (r, c) => (c >= 0 && c < rows[r].length ? kind(rows[r][c]) : 0)
  };
}

export const derniereCase = (g, r) => Math.max(0, g.len(r) - 1);

export function caseSuivante(g, r, c) {
  if (c + 1 < g.len(r)) return [r, c + 1];
  if (r + 1 < g.n) return [r + 1, 0];
  return null;
}

export function casePrecedente(g, r, c) {
  if (c > 0) return [r, c - 1];
  if (r > 0) return [r - 1, derniereCase(g, r - 1)];
  return null;
}

export function plateformeSuivante(g, r, c) {
  const k = g.k(r, c);
  if (k) while (c < g.len(r) && g.k(r, c) === k) c++;
  for (;;) {
    if (c >= g.len(r)) {
      if (r >= g.n - 1) return [r, derniereCase(g, r)];
      r++;
      c = 0;
      if (g.len(r) === 0) return [r, 0];
      continue;
    }

    if (g.k(r, c) === 0) c++;
    else return [r, c];
  }
}

export function boutDePlateforme(g, r, c) {
  let p = caseSuivante(g, r, c);
  if (!p) return [r, c];
  [r, c] = p;
  while (g.k(r, c) === 0) {
    p = caseSuivante(g, r, c);
    if (!p) return [r, c];
    [r, c] = p;
  }

  const k = g.k(r, c);
  while (c + 1 < g.len(r) && g.k(r, c + 1) === k) c++;
  return [r, c];
}

export function plateformePrecedente(g, r, c) {
  let p = casePrecedente(g, r, c);
  if (!p) return [r, c];
  [r, c] = p;
  while (g.len(r) > 0 && g.k(r, c) === 0) {
    p = casePrecedente(g, r, c);
    if (!p) return [r, c];
    [r, c] = p;
  }

  const k = g.k(r, c);
  if (k) while (c > 0 && g.k(r, c - 1) === k) c--;
  return [r, c];
}

export function mouvementDansGrille(g, r, c, want, key, n) {
  n = n || 1;
  const rep = f => {
    let p = [r, c];
    for (let i = 0; i < n; i++) p = f(g, p[0], p[1]);
    return p;
  };

  switch (key) {
    case 'h': {
      const nc = Math.max(0, c - n);
      return nc === c ? null : { r, c: nc, want: nc };
    }
    case 'l': {
      const nc = Math.min(derniereCase(g, r), c + n);
      return nc === c ? null : { r, c: nc, want: nc };
    }
    case 'j':
    case 'k': {
      const nr = key === 'j' ? Math.min(g.n - 1, r + n) : Math.max(0, r - n);
      if (nr === r) return null;
      return { r: nr, c: Math.min(want, derniereCase(g, nr)), want };
    }
    case 'w': {
      const p = rep(plateformeSuivante);
      return { r: p[0], c: p[1], want: p[1] };
    }
    case 'e': {
      const p = rep(boutDePlateforme);
      return { r: p[0], c: p[1], want: p[1] };
    }
    case 'b': {
      const p = rep(plateformePrecedente);
      return { r: p[0], c: p[1], want: p[1] };
    }
  }

  return null;
}
