/* Un solveur de combats par changements, pour les combats où l’on retire, copie et rejoue.

   Une partie de Vim alterne des mouvements, qui ne touchent pas au texte, et des changements.
   Le solveur cherche donc de changement en changement (Dijkstra sur le nombre de frappes) :
   entre deux changements, il calcule exactement le plus court chemin du curseur vers chaque position,
   avec tous les mouvements de l’émulateur et leurs comptes ; puis il essaie chaque commande depuis
   chaque position. Les copies (y) comptent comme des changements : elles ne touchent que le registre.

   Quatre règles bornent la recherche, et la preuve est relative à elles :
   1. Chaque changement rapproche le texte de la cible (distance d’édition strictement plus petite),
      une fois sa saisie en Insertion terminée.
   2. En Insertion, chaque lettre tapée rapproche le texte de la cible ; ni Effacer, ni u.
   3. Une copie prend un morceau de la cible : des lignes entières de la cible, ou un morceau de ligne
      qu’on retrouve tel quel dans la cible.
   4. Ce qu’on tape d’une traite en Insertion est, de même, un morceau d’une ligne de la cible.
   Les commandes essayées sont toutes celles de l’émulateur, avec des comptes. Avec l’option visuel
   (Quartier Visuel), s’y ajoutent les décalages ({>}{>}, {>} + mouvement…), {g}{~}, et le mode Visuel :
   une sélection ({v}, {V} ou {Ctrl}{v} suivi d’un mouvement) puis son opération comptent pour un seul
   changement. {g}{v} n’est pas essayé. */

import { Vim } from '../../src/jeu/logique/vim/Vim';
import { distanceEdition } from '../../src/jeu/logique/vim/distance';

export interface Solution {
  cout: number;
  chemin: string[];
  noeuds: number;
}

/* Un état entre deux commandes : en mode Normal, toujours. */
interface Etat {
  L: string[];
  r: number;
  c: number;
  want: number;
  reg: string;
  regLignes: boolean;
  last: string[] | null;
  /* Le registre en bloc, et la dernière opération en Visuel, que {.} rejoue. */
  regBloc: boolean;
  largeurBloc: number;
  dernierVisuel: Vim['dernierVisuel'];
  /* Une copie attend d’être collée : l’écraser avant serait l’avoir faite pour rien. */
  attente: boolean;
}

/* Ce que donne une commande depuis une position : le texte, le curseur, le registre, le dernier changement. */
interface Issue {
  k: string;
  L: string[];
  r: number;
  c: number;
  want: number;
  reg: string;
  regLignes: boolean;
  last: string[] | null;
  regBloc: boolean;
  largeurBloc: number;
  dernierVisuel: Vim['dernierVisuel'];
}

/* Le texte d’un tableau de lignes, calculé une fois par tableau : les états partagent les leurs. */
const textes = new WeakMap<string[], string>();
const joindre = (L: string[]) => {
  let t = textes.get(L);
  if (t === undefined) textes.set(L, (t = L.join('\n')));
  return t;
};
const want = (w: number) => (w === Infinity ? '$' : String(w));

function vim(e: Etat) {
  const v = new Vim(e.L);
  v.r = e.r;
  v.c = e.c;
  v.want = e.want;
  v.reg = e.reg;
  v.regLignes = e.regLignes;
  v.regBloc = e.regBloc;
  v.largeurBloc = e.largeurBloc;
  v.last = e.last;
  v.dernierVisuel = e.dernierVisuel;
  return v;
}

/* Une copie de l’éditeur au milieu d’une saisie : texte, curseur, registre, insertion en bloc en cours. */
function copier(v: Vim) {
  const w = new Vim(v.L);
  Object.assign(w, {
    r: v.r,
    c: v.c,
    want: v.want,
    mode: v.mode,
    reg: v.reg,
    regLignes: v.regLignes,
    regBloc: v.regBloc,
    largeurBloc: v.largeurBloc,
    dernierVisuel: v.dernierVisuel,
    bloc: v.bloc ? { ...v.bloc } : null
  });
  w.rec = v.rec ? v.rec.slice() : null;
  w.last = v.last;
  return w;
}

/* Les touches d’une commande : « ⎋ » est Échap, « ␖ » est Ctrl-v, tout le reste se tape caractère par caractère. */
function jouer(v: Vim, k: string) {
  for (const ch of k) v.key(ch === '⎋' ? '<Esc>' : ch === '␖' ? '<C-v>' : ch);
}

const issue = (k: string, v: Vim): Issue => ({
  k,
  L: v.L,
  r: v.r,
  c: v.c,
  want: v.want,
  reg: v.reg,
  regLignes: v.regLignes,
  last: v.last,
  regBloc: v.regBloc,
  largeurBloc: v.largeurBloc,
  dernierVisuel: v.dernierVisuel
});

/* Par lignes : chaque changement doit terminer une ligne de la cible, ou retirer une ligne en trop. */
export interface Options {
  parLignes?: boolean;
  /* Essayer aussi le mode Visuel, les décalages et {g}{~}. */
  visuel?: boolean;
}

export function resoudreParChangements(
  src: string,
  tgt: string,
  limite: number,
  options: Options = {}
): Solution | null {
  const lignesCible = tgt.split('\n');
  const caracteres = [...new Set([...src, ...tgt])].filter(ch => ch !== '\n');
  const aTaper = [...new Set([...tgt])].filter(ch => ch !== '\n');
  const nLignes = Math.max(src.split('\n').length, lignesCible.length);
  const comptes = ['2', '3', '4', '5', '6', '7', '8', '9'];

  /* Les mouvements, avec leurs comptes. */
  const MOUVEMENTS = [
    ...['h', 'j', 'k', 'l', 'w', 'b', 'e'].flatMap(m => [m, ...comptes.map(n => n + m)]),
    '0',
    '^',
    '$',
    'gg',
    'G',
    ...Array.from({ length: nLignes }, (_, i) => i + 1 + 'G'),
    ...caracteres.flatMap(ch => ['f' + ch, 't' + ch, 'F' + ch, 'T' + ch])
  ];

  /* Le mouvement le plus court d’abord : vers chaque position, on garde le moins cher. */
  const MOUVEMENTS_COURTS = [...MOUVEMENTS].sort((a, b) => a.length - b.length);

  /* Ce qu’un opérateur peut viser. */
  const CIBLES = [
    ...['w', 'e', 'b', 'j', 'k'].flatMap(m => [m, '2' + m, '3' + m]),
    '$',
    '0',
    '^',
    'gg',
    'G',
    'iw',
    'aw',
    'i"',
    'a"',
    ...caracteres.flatMap(ch => ['f' + ch, 't' + ch, 'F' + ch, 'T' + ch])
  ];
  const COPIES = ['yy', '2yy', '3yy', 'Y', ...CIBLES.map(m => 'y' + m)];
  /* Les changements qui ne dépendent pas du registre ni du dernier changement. */
  const CHANGEMENTS = [
    'x',
    '2x',
    '3x',
    'X',
    '2X',
    '~',
    'D',
    'C',
    's',
    '2s',
    '3s',
    'i',
    'a',
    'I',
    'A',
    'o',
    'O',
    'dd',
    '2dd',
    '3dd',
    'cc',
    '2cc',
    ...aTaper.map(ch => 'r' + ch),
    ...['d', 'c'].flatMap(o => CIBLES.map(m => o + m))
  ];
  /* Au Quartier Visuel : les décalages, {g}{~}, les comptes de {~}, et chaque sélection suivie de son opération. */
  if (options.visuel) {
    const lignes = ['j', 'k', '2j', '2k', '3j', '3k', 'G', 'gg'];
    CHANGEMENTS.push(
      ...comptes.map(n => n + '~'),
      ...['>', '<'].flatMap(o => [o + o, ...comptes.map(n => n + o + o), ...lignes.map(m => o + m)]),
      'g~~',
      ...CIBLES.map(m => 'g~' + m)
    );
    const SELECTIONS = [
      '',
      ...['h', 'l', 'j', 'k', 'w', 'b', 'e'].flatMap(m => [m, ...comptes.map(n => n + m)]),
      '0',
      '^',
      '$',
      'G',
      'gg',
      ...caracteres.flatMap(ch => ['f' + ch, 't' + ch, 'F' + ch, 'T' + ch])
    ];
    const OPERATIONS = ['d', 'c', '~', 'u', 'U', '>', '<', ...aTaper.map(ch => 'r' + ch)];
    for (const g of ['v', 'V', '␖'])
      for (const m of SELECTIONS) {
        for (const o of [...OPERATIONS, ...(g === '␖' ? ['I', 'A'] : [])]) CHANGEMENTS.push(g + m + o);
        COPIES.push(g + m + 'y');
      }
  }

  /* Ceux qui en dépendent, essayés pour chaque état. */
  const REJOUER = ['p', '2p', '3p', 'P', '2P', '3P', '.'];

  const distances = new Map<string, number>();
  const distance = (t: string) => {
    let d = distances.get(t);
    if (d === undefined) distances.set(t, (d = distanceEdition(t, tgt)));
    return d;
  };

  /* Règle 4 : ce qu’on tape d’une traite est un morceau d’une ligne de la cible. */
  const morceaux = new Set<string>();
  for (const l of lignesCible)
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j <= l.length; j++) morceaux.add(l.slice(i, j));

  /* Combien de lignes du texte sont des lignes de la cible (sans regarder l’ordre). */
  const lignesFaites = (L: string[]) => {
    const reste = [...lignesCible];
    let n = 0;
    for (const l of L) {
      const i = reste.indexOf(l);
      if (i >= 0) {
        reste.splice(i, 1);
        n++;
      }
    }
    return n;
  };
  const avance = (avant: string[], apres: string[]) => {
    if (!options.parLignes) return true;
    const a = lignesFaites(avant),
      b = lignesFaites(apres);
    if (b > a) return true;
    return b === a && apres.length < avant.length && apres.length >= lignesCible.length;
  };

  /* Règle 3 : une copie utile. */
  const copieUtile = (reg: string, lignes: boolean) =>
    reg.length > 0 &&
    (lignes
      ? reg.split('\n').every(l => lignesCible.includes(l))
      : !options.parLignes && !reg.includes('\n') && tgt.includes(reg));

  /* Après une commande qui ouvre l’Insertion : toutes les saisies qui rapprochent de la cible. */
  function saisies(v: Vim, budget: number, tape: string, k: string, sortie: Issue[]) {
    if (budget >= 1) {
      const fin = copier(v);
      jouer(fin, '⎋');
      sortie.push(issue(k + tape + '⎋', fin));
    }

    if (budget < 2) return;
    const d = distance(joindre(v.L));
    for (const ch of aTaper) {
      if (!morceaux.has(tape + ch)) continue;
      const w = copier(v);
      jouer(w, ch);
      if (distance(joindre(w.L)) < d) saisies(w, budget - 1, tape + ch, k, sortie);
    }
  }

  /* Une commande depuis un état : ses issues, saisie comprise. */
  function appliquer(e: Etat, k: string, budget: number): Issue[] {
    const v = vim(e);
    jouer(v, k);
    if (v.mode !== 'insert') return [issue(k, v)];
    const sortie: Issue[] = [];
    if (options.parLignes) terminerLigne(v, budget - k.length, k, sortie);
    else saisies(v, budget - k.length, '', k, sortie);
    return sortie;
  }

  /* Par lignes, une saisie termine sa ligne : on tape exactement ce qui manque entre le début
     et la fin de la ligne pour en faire une ligne de la cible. */
  function terminerLigne(v: Vim, budget: number, k: string, sortie: Issue[]) {
    const ligne = v.L[v.r],
      avant = ligne.slice(0, v.c),
      apres = ligne.slice(v.c);
    for (const g of new Set(lignesCible)) {
      if (g.length < ligne.length || !g.startsWith(avant) || !g.endsWith(apres)) continue;
      const tape = g.slice(avant.length, g.length - apres.length);
      if (tape.length + 1 > budget) continue;
      const w = copier(v);
      jouer(w, tape + '⎋');
      sortie.push(issue(k + tape + '⎋', w));
    }
  }

  /* Pour un texte, le graphe des mouvements entre positions, construit à la demande. */
  const graphes = new Map<string, Map<string, [string, string, number, number, number][]>>();
  function voisins(L: string[], r: number, c: number, w: number) {
    const t = joindre(L);
    let g = graphes.get(t);
    if (!g) graphes.set(t, (g = new Map()));
    const ici = r + ',' + c + ',' + want(w);
    let vs = g.get(ici);
    if (!vs) {
      vs = [];
      const vus = new Set<string>([ici]);
      for (const m of MOUVEMENTS_COURTS) {
        const v = new Vim(L);
        v.r = r;
        v.c = c;
        v.want = w;
        jouer(v, m);
        const la = v.r + ',' + v.c + ',' + want(v.want);
        if (vus.has(la)) continue;
        vus.add(la);
        vs.push([m, la, v.r, v.c, v.want]);
      }
      g.set(ici, vs);
    }

    return vs;
  }

  /* Le plus court chemin du curseur vers chaque position, texte figé (mémorisé par texte et départ). */
  const memoPositions = new Map<
    string,
    { r: number; c: number; want: number; cout: number; chemin: string }[]
  >();
  function positions(e: Etat, budget: number) {
    const cle = joindre(e.L) + '|' + e.r + ',' + e.c + ',' + want(e.want);
    let toutes = memoPositions.get(cle);
    if (!toutes) memoPositions.set(cle, (toutes = toutesPositions(e, limite)));
    return toutes.filter(p => p.cout <= budget);
  }

  function toutesPositions(e: Etat, budget: number) {
    const depart = e.r + ',' + e.c + ',' + want(e.want);
    const vues = new Map<string, { r: number; c: number; want: number; cout: number; chemin: string }>();
    vues.set(depart, { r: e.r, c: e.c, want: e.want, cout: 0, chemin: '' });
    const files: string[][] = [[depart]];
    for (let c = 0; c <= budget; c++)
      for (const ici of files[c] || []) {
        const p = vues.get(ici)!;
        if (p.cout < c) continue;
        for (const [m, la, r, cc, w] of voisins(e.L, p.r, p.c, p.want)) {
          const c2 = c + m.length;
          if (c2 > budget) continue;
          const deja = vues.get(la);
          if (deja && deja.cout <= c2) continue;
          vues.set(la, { r, c: cc, want: w, cout: c2, chemin: p.chemin + m });
          (files[c2] ||= []).push(la);
        }
      }

    return [...vues.values()];
  }

  /* Les issues des changements et des copies, qui ne dépendent que du texte et de la position
     (et, hors du mode par lignes, des frappes qui restent pour la saisie). */
  const memo = new Map<string, { changements: Issue[]; copies: Issue[] }>();
  function issuesFixes(L: string[], r: number, c: number, w: number, reste: number) {
    const budget = options.parLignes ? limite : reste;
    const cle = joindre(L) + '|' + r + ',' + c + ',' + want(w) + '|' + budget;
    const deja = memo.get(cle);
    if (deja) return deja;
    const e: Etat = {
      L,
      r,
      c,
      want: w,
      reg: '',
      regLignes: false,
      last: null,
      regBloc: false,
      largeurBloc: 0,
      dernierVisuel: null,
      attente: false
    };
    const d0 = distance(joindre(L));
    const changements: Issue[] = [];
    for (const k of CHANGEMENTS)
      for (const x of appliquer(e, k, budget))
        if (avance(L, x.L) && distance(joindre(x.L)) < d0) changements.push(x);
    const copies: Issue[] = [];
    for (const k of COPIES) {
      const v = vim(e);
      jouer(v, k);
      if (copieUtile(v.reg, v.regLignes)) copies.push(issue(k, v));
    }

    const res = { changements, copies };
    memo.set(cle, res);
    return res;
  }

  /* Coller et rejouer, qui dépendent du registre et du dernier changement (mémorisé aussi). */
  const memoRejouer = new Map<string, Issue[]>();
  function rejouer(e0: Etat, p: { r: number; c: number; want: number }, d0: number) {
    const cle =
      joindre(e0.L) +
      '|' +
      p.r +
      ',' +
      p.c +
      ',' +
      want(p.want) +
      '|' +
      (e0.regBloc ? 'b' + e0.largeurBloc : e0.regLignes ? 'V' : 'v') +
      e0.reg +
      '|' +
      (e0.last || []).join('\u0001') +
      JSON.stringify(e0.dernierVisuel);
    let res = memoRejouer.get(cle);
    if (!res) {
      res = [];
      const e: Etat = { ...e0, r: p.r, c: p.c, want: p.want };
      for (const k of REJOUER)
        for (const x of appliquer(e, k, limite))
          if (avance(e0.L, x.L) && distance(joindre(x.L)) < d0) res.push(x);
      memoRejouer.set(cle, res);
    }

    return res;
  }

  const cleEtat = (e: Etat | Issue) =>
    joindre(e.L) +
    '|' +
    e.r +
    ',' +
    e.c +
    ',' +
    want(e.want) +
    '|' +
    (e.regBloc ? 'b' + e.largeurBloc : e.regLignes ? 'V' : 'v') +
    e.reg +
    '|' +
    (e.last || []).join('\u0001') +
    JSON.stringify(e.dernierVisuel) +
    ('attente' in e && e.attente ? '|y' : '');

  /* Une borne inférieure des frappes qui restent. Chaque sorte de caractère qui manque au texte doit
     être créée au moins une fois : tapée (avec l’entrée en Insertion et Échap), remplacée (r, deux
     frappes) ou retournée (~, une frappe). Les exemplaires suivants peuvent venir d’un seul p ou d’un
     seul . : une frappe de plus. Si le registre ou le dernier changement contient déjà un caractère
     qui manque, un seul p ou un seul . peut suffire. Au Quartier Visuel, un seul retournement suffit
     pour toutes les sortes qu’on peut retourner. */
  const compteCible = new Map<string, number>();
  for (const ch of tgt) if (ch !== '\n') compteCible.set(ch, (compteCible.get(ch) || 0) + 1);
  const bornes = new Map<string, number>();
  function borne(e: Etat) {
    const t = joindre(e.L);
    const sources = e.reg + (e.last || []).join('');
    const cle = t + '|' + sources;
    const deja = bornes.get(cle);
    if (deja !== undefined) return deja;
    const compte = new Map<string, number>();
    for (const ch of t) compte.set(ch, (compte.get(ch) || 0) + 1);
    let manque = 0,
      sortes = 0,
      copiable = false,
      retournable = false,
      /* Au Quartier Visuel, un seul {g}{~} ou {v}…{~} retourne toutes les sortes à la fois :
         seules celles qu’on ne peut pas retourner coûtent chacune. Et un {r} en Visuel crée
         d’un coup tous les exemplaires d’une sorte : pas de frappe de plus pour eux. */
      sortesFixes = 0;
    for (const [ch, n] of compteCible) {
      const m = n - (compte.get(ch) || 0);
      if (m <= 0) continue;
      manque += m;
      sortes++;
      if (sources.includes(ch)) copiable = true;
      const autre = ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase();
      const r = autre !== ch && compte.has(autre);
      if (r) retournable = true;
      else sortesFixes++;
    }

    let h: number;
    if (!manque) h = 0;
    else if (copiable) h = 1;
    else if (options.visuel)
      h = (retournable ? 1 : 0) + (sortesFixes ? Math.min(sortesFixes + 2, 2 * sortesFixes) : 0);
    else h = (retournable ? sortes : Math.min(sortes + 2, 2 * sortes)) + (manque > sortes ? 1 : 0);
    bornes.set(cle, h);
    return h;
  }

  /* A* : les états attendent rangés par frappes faites plus borne ; on rouvre un état quand on
     trouve moins cher. La borne ne surestime jamais, donc la première cible sortie est minimale. */
  const meilleurs = new Map<string, number>();
  const files: { e: Etat; cout: number; chemin: string[] }[][] = [];
  const depart: Etat = {
    L: src.split('\n'),
    r: 0,
    c: 0,
    want: 0,
    reg: '',
    regLignes: false,
    last: null,
    regBloc: false,
    largeurBloc: 0,
    dernierVisuel: null,
    attente: false
  };
  meilleurs.set(cleEtat(depart), 0);
  files[borne(depart)] = [{ e: depart, cout: 0, chemin: [] }];
  let noeuds = 0;

  for (let f = 0; f <= limite; f++)
    for (const n of files[f] || []) {
      const cout = n.cout;
      if (meilleurs.get(cleEtat(n.e))! < cout) continue;
      noeuds++;
      if (joindre(n.e.L) === tgt) return { cout, chemin: n.chemin, noeuds };
      const d0 = distance(joindre(n.e.L));
      for (const p of positions(n.e, limite - cout - 1)) {
        const ajouter = (x: Issue, copie: boolean) => {
          const ecrit = x.reg !== n.e.reg || x.regLignes !== n.e.regLignes || x.regBloc !== n.e.regBloc;
          /* Une copie garde le texte : elle n’a d’intérêt que si le registre change,
             et pas juste après une autre copie, qu’elle écraserait. */
          if (copie && (!ecrit || n.e.attente)) return;
          /* Coller (ou rejouer un collage) utilise la copie ; écrire le registre avant l’aurait perdue. */
          const colle =
            /^[0-9]*[pP]$/.test(x.k) || (x.k === '.' && /^[0-9]*[pP]$/.test((n.e.last || []).join('')));
          if (!copie && !colle && n.e.attente && ecrit) return;
          const c2 = cout + p.cout + x.k.length;
          const e: Etat = {
            L: x.L,
            r: x.r,
            c: x.c,
            want: x.want,
            reg: x.reg,
            regLignes: x.regLignes,
            last: x.last,
            regBloc: x.regBloc,
            largeurBloc: x.largeurBloc,
            dernierVisuel: x.dernierVisuel,
            attente: copie || (!colle && n.e.attente)
          };
          /* Pathmax : un état ne passe jamais avant son parent, sinon il tomberait dans une file déjà vidée. */
          const f2 = Math.max(f, c2 + borne(e));
          if (f2 > limite) return;
          const k = cleEtat(e);
          const deja = meilleurs.get(k);
          if (deja !== undefined && deja <= c2) return;
          meilleurs.set(k, c2);
          (files[f2] ||= []).push({
            e,
            cout: c2,
            chemin: [...n.chemin, ...(p.chemin ? [p.chemin] : []), x.k]
          });
        };

        const fixes = issuesFixes(n.e.L, p.r, p.c, p.want, limite - cout - p.cout);
        for (const x of fixes.changements) {
          /* Calculées avec un registre vide : une commande qui n’écrit pas le registre garde celui de l’état. */
          const garde = x.reg === '' && !x.regLignes && !x.regBloc;
          ajouter(
            garde
              ? {
                  ...x,
                  reg: n.e.reg,
                  regLignes: n.e.regLignes,
                  regBloc: n.e.regBloc,
                  largeurBloc: n.e.largeurBloc
                }
              : x,
            false
          );
        }

        for (const x of fixes.copies)
          ajouter({ ...x, last: n.e.last, dernierVisuel: n.e.dernierVisuel }, true);
        for (const x of rejouer(n.e, p, d0)) ajouter(x, false);
      }
    }

  return null;
}
