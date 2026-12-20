/* Les opérateurs dans la ville, au Marché des Opérateurs : un opérateur agit sur tout ce que son mouvement
   aurait traversé.
   {d} désintègre, {c} arrache puis passe en Insertion, {y} copie ; le mouvement dit jusqu’où :
   {w} et {b} une file (un « mot »), {$} et {0} jusqu’au bout ou au début de la rue, {l} et {h} une case,
   et l’opérateur doublé ({d}{d}) toute la rue. Une file, ce sont des cases pareilles qui se touchent :
   des caisses, des dalles CLIC ou des dalles écrites. Le sol les sépare, comme les espaces séparent les mots.
   Un mouvement d’opérateur s’arrête au mur, au vide, à un glitch et aux jeunes pousses de la Serre (« F »).
   Ce qui est pris part au registre, que {p} et {P} posent sur une ligne vide ; {.} rejoue le dernier changement. */

import type { CaseCopiee } from '../types';
import { FX, JEU, annoncer, enTouches } from '../etat';
import { LARGEUR_CARTE, SOLIDES, estFaille, glitchEn, retient } from './carte';
import { changementFini, rejouer } from './changements';
import { estVide, filerAuBout, poserDalle } from './insertion';
import { indice, rencontre } from './interactions';
import { texte } from '../i18n';
import { collerBloc } from './visuel';

/* Ce que portent les cases : une caisse, une dalle CLIC, une dalle écrite. */
const OBJETS = '=CLX';

/* Ce que {d} et {c} peuvent retirer : les dalles écrites tiennent, elles. */
const RETIRABLES = '=CX';

/* Qui installe chaque routine du Marché (jeu.ville.operateurs.quiEnseigne). */
const pasEncore = (k: string, routine: string) =>
  annoncer(
    texte('jeu.ville.operateurs.pasAppris', {
      enTouches: enTouches(k),
      qui: texte('jeu.ville.operateurs.quiEnseigne.' + routine)
    }),
    'ko'
  );

/* Les noms de coffre : a à z, {0} (la dernière copie) et {_} (le trou noir). */
const NOMS_DE_COFFRE = /^[a-z0_]$/;

/* {"} : le nom du coffre est la touche suivante. */
export function demanderRegistre() {
  if (!JEU.cap.has('"')) return pasEncore('"', '"');
  JEU.nomReg = '?';
  annoncer(texte('jeu.ville.registres.attente'));
}

export function choisirRegistre(k: string) {
  if (!NOMS_DE_COFFRE.test(k)) {
    JEU.nomReg = null;
    return annoncer(texte('jeu.ville.registres.inconnu', { enTouches: enTouches(k) }), 'ko');
  }

  if ((k === '0' || k === '_') && !JEU.cap.has('"' + k)) {
    JEU.nomReg = null;
    return pasEncore('"' + k, '"' + k);
  }

  JEU.nomReg = k;
  annoncer(
    texte('jeu.ville.registres.' + (k === '_' ? 'troNoir' : k === '0' ? 'zero' : 'choisi'), { nom: k })
  );
}

/* Le coffre demandé pour la commande qui s'achève ; il est oublié aussitôt. */
function prendreNomReg(): string | null {
  const nom = JEU.nomReg && JEU.nomReg !== '?' ? JEU.nomReg : null;
  JEU.nomReg = null;
  return nom;
}

/* Le registre tel que le HUD l’écrit : une caisse est un carré, une dalle sa lettre, un pan d’immeuble une trame. */
export const texteRegistre = (cases: CaseCopiee[]) =>
  cases.map(x => (x.t === '=' || x.t === 'X' ? '▪' : x.t === 'Q' ? '▦' : x.ch)).join('');

/* Une suite de touches telle qu’on l’écrit dans un message : {Échap} devient ⎋. */
const enClair = (touches: string[]) => touches.map(k => (k === '<Esc>' ? '⎋' : k)).join('');

const genre = (r: number, c: number) => (OBJETS.includes(JEU.M[r][c]) ? JEU.M[r][c] : 'sol');

/* La case arrête-t-elle un mouvement d’opérateur ? */
const arrete = (r: number, c: number) =>
  c < 0 || c >= LARGEUR_CARTE || SOLIDES.includes(JEU.M[r][c]) || JEU.M[r][c] === 'F' || !!glitchEn(r, c);

/* Les colonnes que traverse le mouvement k (avec son compte n), dans la rue de Cursy, d’ouest en est.
   Comme dans Vim, {$}, {l} et {w} prennent la case du curseur ; {0}, {h} et {b} s’arrêtent juste avant. */
export function colonnesDuMouvement(k: string, n: number): number[] {
  const r = JEU.r,
    c = JEU.c,
    libre = (cc: number) => !arrete(r, cc);
  let debut = c,
    fin = c + 1;
  while (libre(debut - 1)) debut--;
  while (libre(fin)) fin++;
  const de = (a: number, b: number) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
  switch (k) {
    case 'l':
      return de(c, Math.min(fin, c + n));
    case 'h':
      return de(Math.max(debut, c - n), c);
    case '$':
      return de(c, fin);
    case '0':
      return de(debut, c);
    case 'w': {
      /* Jusqu’au début du n-ième mot suivant, ou jusqu’au bout de la rue. */
      let p = c;
      for (let i = 0; i < n && p < fin; i++) {
        const g = genre(r, p);
        if (g !== 'sol') while (p < fin && genre(r, p) === g) p++;
        while (p < fin && genre(r, p) === 'sol') p++;
      }
      return de(c, Math.min(p, fin));
    }
    case 'b': {
      let p = c;
      for (let i = 0; i < n && p > debut; i++) {
        p--;
        while (p > debut && genre(r, p) === 'sol') p--;
        const g = genre(r, p);
        if (g !== 'sol') while (p > debut && genre(r, p - 1) === g) p--;
      }
      return de(p, c);
    }
    default:
      /* L’opérateur doublé : toute la rue, d’un bout à l’autre. */
      return de(debut, fin);
  }
}

/* {d}, {c} ou {y} sur les colonnes données ; sens : où écrire ensuite, pour {c}. */
export function operer(op: string, colonnes: number[], sens: number, txt: string, nom = prendreNomReg()) {
  const r = JEU.r,
    prises = colonnes.filter(cc => (op === 'y' ? OBJETS : RETIRABLES).includes(JEU.M[r][cc])),
    cases = prises.map(cc => ({ t: JEU.M[r][cc], ch: JEU.lettres[r + ',' + cc] || '' }));
  if (!cases.length)
    return annoncer(texte('jeu.ville.operateurs.rien.' + op, { enTouches: enTouches(txt) }), 'ko');

  /* Le trou noir ne garde rien : ni le registre sans nom, ni le 0. Sinon le sans nom suit la dernière écriture,
     un coffre nommé la reçoit aussi, et seule une copie sans nom remplit le 0. */
  if (nom !== '_') {
    JEU.reg = cases;
    JEU.regBloc = null;
    if (nom) JEU.regs![nom] = cases;
    else if (op === 'y') JEU.regs!['0'] = cases;
  }

  if (op === 'y' && nom === '_')
    return annoncer(texte('jeu.ville.registres.troNoirRienACopier', { enTouches: enTouches(txt) }), 'ko');
  if (op === 'y') {
    JEU.copie = cases;
    FX.label(txt, JEU.r, JEU.c);
    return annoncer(
      texte(nom ? 'jeu.ville.registres.copie' : 'jeu.ville.operateurs.copie', {
        enTouches: enTouches(txt),
        registre: texteRegistre(cases),
        nom
      }),
      'ok'
    );
  }

  /* Les caisses laissent la rue nue ; les dalles CLIC tombent, et laissent le vide qu’elles cachaient. */
  let clics = 0;
  for (const cc of prises) {
    if (JEU.M[r][cc] === 'C') {
      JEU.M[r][cc] = ' ';
      delete JEU.lettres[r + ',' + cc];
      clics++;
    } else JEU.M[r][cc] = ',';
    FX.eclat(r, cc);
  }

  /* Le sol s’est dérobé sous Cursy : il revient par où il était entré. */
  if (JEU.M[r][JEU.c] === ' ')
    [JEU.r, JEU.c] = JEU.entree ? [JEU.entree[0], JEU.entree[1]] : [r - JEU.dir[0], JEU.c - JEU.dir[1]];
  if (!retient(JEU.r, JEU.c)) JEU.entree = null;
  FX.label(txt, JEU.r, JEU.c);
  const bilan = texte(nom === '_' ? 'jeu.ville.registres.retireTroNoir' : 'jeu.ville.operateurs.retire', {
    enTouches: enTouches(txt),
    count: cases.length
  });
  const vide = clics ? ' ' + texte('jeu.ville.operateurs.videDessous') : '';
  if (op === 'c') {
    JEU.ins = { sens, pile: [], txt: '' };
    JEU.dir = [0, sens];
    return annoncer(bilan + ' ' + texte('jeu.ville.operateurs.insertion'), 'ins');
  }

  changementFini();
  annoncer(bilan + vide, 'ok');
}

/* {d}, {c} ou {y} : l’opérateur attend son mouvement. pend : le compte tapé avant lui. */
export function commencerOperateur(k: string, pend: string) {
  if (!JEU.cap.has(k)) return pasEncore(k, k);
  JEU.op = { k, n: pend };
  annoncer(texte('jeu.ville.operateurs.attente', { enTouches: enTouches(k) }));
}

/* Le mouvement qui suit l’opérateur ; un compte peut se glisser entre les deux ({d}{3}{w}). */
export function finirOperateur(k: string) {
  const op = JEU.op!;
  JEU.op = null;
  const nom = prendreNomReg();
  const n = (op.n ? +op.n : 1) * (JEU.pend ? +JEU.pend : 1),
    txt = op.n + op.k + JEU.pend + k;
  JEU.pend = '';
  if (k !== op.k && !'wb$0hl'.includes(k))
    return annoncer(
      texte('jeu.ville.operateurs.mouvementInconnu', { enTouches: enTouches(txt), op: enTouches(op.k) }),
      'ko'
    );
  return operer(op.k, colonnesDuMouvement(k, n), 'b0h'.includes(k) ? -1 : 1, txt, nom);
}

/* {x} sur une caisse ou une dalle CLIC : {d}{l}, une seule case. */
export const retirerSousCursy = (n: number, txt: string) => operer('d', colonnesDuMouvement('l', n), 1, txt);

/* {p} pose le registre sur la ligne vide à l’est de Cursy, {P} à l’ouest ; Cursy finit sur la dernière case
   posée, comme le curseur de Vim. Posé à plat, ce qui était une caisse se traverse ; une dalle CLIC reste un piège. */
export function coller(k: string, n: number, txt: string) {
  const nom = prendreNomReg();
  if (!JEU.cap.has(k === 'p' ? 'y' : 'P')) return pasEncore(k, k === 'p' ? 'y' : 'P');
  if (retient(JEU.r, JEU.c)) return annoncer(indice(), 'ko');
  /* Le registre à poser : un coffre nommé, ou celui sans nom. */
  const registre = nom ? (nom === '_' ? [] : (JEU.regs![nom] ?? [])) : JEU.reg;
  if (!registre.length)
    return annoncer(
      texte(nom ? 'jeu.ville.registres.coffreVide' : 'jeu.ville.operateurs.registreVide', { nom }),
      'ko'
    );
  if (!nom && JEU.regBloc) return collerBloc(k, txt);
  const sens = k === 'p' ? 1 : -1,
    r = JEU.r,
    c = JEU.c,
    cases = Array.from({ length: n }, () => registre).flat();
  let libres = 0;
  const libre = (cc: number) => estVide(r, cc) || estFaille(r, cc);
  while (libres < cases.length && libre(c + sens * (libres + 1))) libres++;
  if (!libres)
    return annoncer(
      texte('jeu.ville.operateurs.pasDeVide.' + (sens > 0 ? 'est' : 'ouest'), { enTouches: enTouches(txt) }),
      'ko'
    );

  const posees = sens > 0 ? cases.slice(0, libres) : cases.slice(cases.length - libres),
    c0 = sens > 0 ? c + 1 : c - libres;
  let tombees = 0;
  posees.forEach((x, i) => {
    FX.eclat(r, c0 + i);
    if (estFaille(r, c0 + i) && x.t !== 'L') tombees++;
    else if (x.t === 'C') {
      JEU.M[r][c0 + i] = 'C';
      JEU.lettres[r + ',' + (c0 + i)] = x.ch;
    } else poserDalle(r, c0 + i, x.t === '=' || x.t === 'X' ? '▪' : x.ch);
  });
  JEU.dir = [0, sens];
  /* Cursy avance sur ce qui a été posé, jusqu’à la première case qui ne le porte pas. */
  const porte = (cc: number) => JEU.M[r][cc] === 'L';
  let arrivee = c;
  while (arrivee !== (sens > 0 ? c + libres : c - libres) && porte(arrivee + sens)) arrivee += sens;
  if (sens < 0 && arrivee !== c) arrivee = c - 1;
  JEU.c = arrivee;
  FX.label(txt, JEU.r, JEU.c);
  changementFini();

  const pose = texteRegistre(posees);
  let t = texte('jeu.ville.operateurs.pose', { enTouches: enTouches(txt), registre: pose });
  if (tombees) t += ' ' + texte('jeu.ville.operateurs.tombent', { count: tombees });
  else if (libres < cases.length)
    t += ' ' + texte('jeu.ville.operateurs.tropLong', { count: cases.length - libres });
  else if (libre(c0 + (sens > 0 ? libres : -1))) t += ' ' + texte('jeu.ville.operateurs.tropCourt');
  /* Le piège du registre : un {d} a écrasé ce qu’on venait de copier. */
  /* Poser un coffre nommé n'est jamais ce piège-là : c'est ce qu'on aurait dû faire. */
  if (!nom && JEU.copie && texteRegistre(JEU.copie) !== texteRegistre(JEU.reg)) {
    t = texte('jeu.ville.operateurs.ecrase', {
      enTouches: enTouches(txt),
      registre: pose,
      copie: texteRegistre(JEU.copie)
    });
    JEU.copie = null;
  }

  annoncer(t, tombees || posees.some(x => x.t === 'C') ? 'ko' : 'ok');
}

/* {.} rejoue le dernier changement depuis la case de Cursy ; un compte remplace le sien. */
export function repeter(pend: string, jouer: (k: string) => void) {
  if (!JEU.cap.has('.')) return pasEncore('.', '.');
  if (!JEU.dernier) return annoncer(texte('jeu.ville.operateurs.rienARejouer'), 'ko');
  let touches = JEU.dernier;
  if (pend) {
    let i = 0;
    while (/[0-9]/.test(touches[i])) i++;
    touches = [...pend, ...touches.slice(i)];
  }

  rejouer(touches, jouer);
  if (JEU.mode === 'monde' && JEU.ins) rejouer(['<Esc>'], jouer);
  if (JEU.mode === 'monde' && JEU.ton !== 'ko')
    annoncer(
      texte('jeu.ville.operateurs.rejoue', {
        enTouches: enTouches(pend + '.'),
        touches: enTouches(enClair(touches))
      }),
      'ok'
    );
}

/* {$} et {0} : filer au bout ou au début de la rue, sans passer en Insertion. */
export function filer(k: string, txt: string) {
  if (!JEU.cap.has('d')) return pasEncore(k, 'd');
  if (retient(JEU.r, JEU.c)) return annoncer(indice(), 'ko');
  const sens = k === '$' ? 1 : -1;
  JEU.dir = [0, sens];
  const c = filerAuBout(sens);
  if (c === JEU.c)
    return annoncer(texte('jeu.ville.operateurs.dejaAuBout', { enTouches: enTouches(txt) }), 'ko');
  JEU.c = c;
  FX.label(txt, JEU.r, JEU.c);
  const g = glitchEn(JEU.r, JEU.c);
  if (g) return rencontre(g.id);
  const ind = indice();
  annoncer(
    ind ? `${enTouches(txt)} · ${ind}` : texte('jeu.ville.operateurs.file', { enTouches: enTouches(txt) })
  );
}
