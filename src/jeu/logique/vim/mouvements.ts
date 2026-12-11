/* Les mouvements de Vim sur un texte de plusieurs lignes : h j k l, w b e, 0 ^ $, gg G, f t F T,
   et les objets de texte (iw, aw, i", a"). */

import { classeCaractere, derniereColonne, premierNonBlanc } from './caracteres';

export function caractereSuivant(L, r, c) {
  if (c + 1 < L[r].length) return [r, c + 1];
  if (r + 1 < L.length) return [r + 1, 0];
  return null;
}

export function caracterePrecedent(L, r, c) {
  if (c > 0) return [r, c - 1];
  if (r > 0) return [r - 1, derniereColonne(L, r - 1)];
  return null;
}

export function motSuivant(L, r, c) {
  let line = L[r];
  const k = classeCaractere(line[c]);
  if (k) while (c < line.length && classeCaractere(line[c]) === k) c++;
  for (;;) {
    if (c >= line.length) {
      if (r >= L.length - 1) return [r, derniereColonne(L, r), true];
      r++;
      line = L[r];
      c = 0;
      if (line.length === 0) return [r, 0];
      continue;
    }

    if (classeCaractere(line[c]) === 0) c++;
    else return [r, c];
  }
}

export function finDeMot(L, r, c) {
  let p = caractereSuivant(L, r, c);
  if (!p) return [r, c];
  [r, c] = p;
  while (classeCaractere(L[r][c]) === 0) {
    p = caractereSuivant(L, r, c);
    if (!p) return [r, c];
    [r, c] = p;
  }

  const k = classeCaractere(L[r][c]);
  while (c + 1 < L[r].length && classeCaractere(L[r][c + 1]) === k) c++;
  return [r, c];
}

export function motPrecedent(L, r, c) {
  let p = caracterePrecedent(L, r, c);
  if (!p) return [r, c];
  [r, c] = p;
  while (L[r].length > 0 && classeCaractere(L[r][c]) === 0) {
    p = caracterePrecedent(L, r, c);
    if (!p) return [r, c];
    [r, c] = p;
  }

  const k = classeCaractere(L[r][c]);
  if (k) while (c > 0 && classeCaractere(L[r][c - 1]) === k) c--;
  return [r, c];
}

export function mouvement(L, r, c, want, m, n, op) {
  const has = n > 0;
  n = n || 1;
  switch (m.key) {
    case 'h': {
      const nc = Math.max(0, c - n);
      return nc === c && !op ? null : { r, c: nc, want: nc };
    }
    case 'l': {
      const lim = op ? L[r].length : derniereColonne(L, r);
      const nc = Math.min(lim, c + n);
      return nc === c ? null : { r, c: nc, want: nc };
    }
    case 'j':
    case 'k': {
      const nr = m.key === 'j' ? Math.min(L.length - 1, r + n) : Math.max(0, r - n);
      if (nr === r) return null;
      return { r: nr, c: Math.min(want, derniereColonne(L, nr)), want, line: true };
    }
    case '0':
      return { r, c: 0, want: 0 };
    case '^': {
      const f = premierNonBlanc(L[r]);
      return { r, c: f, want: f };
    }
    case '$': {
      const nr = Math.min(L.length - 1, r + n - 1);
      return { r: nr, c: derniereColonne(L, nr), want: Infinity, incl: true };
    }
    case 'w': {
      let p = [r, c];
      for (let i = 0; i < n; i++) p = motSuivant(L, p[0], p[1]);
      return { r: p[0], c: p[1], want: p[1], stuck: !!p[2] };
    }
    case 'e': {
      let p = [r, c];
      for (let i = 0; i < n; i++) p = finDeMot(L, p[0], p[1]);
      return { r: p[0], c: p[1], want: p[1], incl: true };
    }
    case 'b': {
      let p = [r, c];
      for (let i = 0; i < n; i++) p = motPrecedent(L, p[0], p[1]);
      return { r: p[0], c: p[1], want: p[1] };
    }
    case 'G':
    case 'gg': {
      const nr = has ? Math.min(L.length, n) - 1 : m.key === 'G' ? L.length - 1 : 0;
      const f = premierNonBlanc(L[nr]);
      return { r: nr, c: f, want: f, line: true };
    }
    case 'f':
    case 't': {
      let cc = c;
      for (let i = 0; i < n; i++) {
        const idx = L[r].indexOf(m.arg, cc + 1);
        if (idx < 0) return null;
        cc = idx;
      }

      const nc = m.key === 't' ? cc - 1 : cc;
      return { r, c: nc, want: nc, incl: true };
    }
    case 'F':
    case 'T': {
      let cc = c;
      for (let i = 0; i < n; i++) {
        if (cc - 1 < 0) return null;
        const idx = L[r].lastIndexOf(m.arg, cc - 1);
        if (idx < 0) return null;
        cc = idx;
      }

      const nc = m.key === 'T' ? cc + 1 : cc;
      return { r, c: nc, want: nc };
    }
  }

  return null;
}

export function objetTexte(L, r, c, kind, ch) {
  const line = L[r];
  if (ch === 'w') {
    if (!line.length) return null;
    const k = classeCaractere(line[c]);
    let s = c,
      e = c;
    while (s > 0 && classeCaractere(line[s - 1]) === k) s--;
    while (e + 1 < line.length && classeCaractere(line[e + 1]) === k) e++;
    if (kind === 'a') {
      if (k !== 0) {
        let e2 = e;
        while (e2 + 1 < line.length && classeCaractere(line[e2 + 1]) === 0) e2++;
        if (e2 > e) e = e2;
        else while (s > 0 && classeCaractere(line[s - 1]) === 0) s--;
      } else if (e + 1 < line.length) {
        const k2 = classeCaractere(line[e + 1]);
        e++;
        while (e + 1 < line.length && classeCaractere(line[e + 1]) === k2) e++;
      }
    }

    return { s, e };
  }

  if (ch === '"' || ch === "'") {
    const q = [];
    for (let i = 0; i < line.length; i++) if (line[i] === ch) q.push(i);
    let pair = null;
    for (let i = 0; i + 1 < q.length; i += 2) {
      if (q[i] <= c && c <= q[i + 1]) {
        pair = [q[i], q[i + 1]];
        break;
      }

      if (q[i] > c) {
        pair = [q[i], q[i + 1]];
        break;
      }
    }

    if (!pair) return null;
    return kind === 'i' ? { s: pair[0] + 1, e: pair[1] - 1 } : { s: pair[0], e: pair[1] };
  }

  return null;
}
