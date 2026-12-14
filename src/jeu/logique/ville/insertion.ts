/* Le mode Insertion dans la ville. Une case vide est une ligne pas encore écrite :
   on la franchit en écrivant, chaque lettre tapée pose une dalle.
   {i} écrit vers l’ouest, {a} vers l’est, {I} et {A} filent d’abord au bout de la rue,
   {o} et {O} ouvrent une ligne en dessous ou au-dessus. {Échap} revient en mode Normal. */

import { FX, JEU, annoncer, enTouches } from '../etat';
import { estBloquee, estFaille, glitchEn, retient } from './carte';
import { indice, rencontre } from './interactions';
import { changementFini, noterTouche } from './changements';
import { texte } from '../i18n';
import { finirBloc, lettreEnBloc } from './visuel';

export const estVide = (r: number, c: number) => JEU.M[r]?.[c] === ' ';

export function messageLigneVide(d) {
  if (!JEU.cap.has('ia')) return texte('jeu.ville.insertion.messageLigneVide.1');
  if (d[1] > 0) return texte('jeu.ville.insertion.messageLigneVide.2');
  if (d[1] < 0) return texte('jeu.ville.insertion.messageLigneVide.3');
  if (d[0] > 0)
    return JEU.cap.has('o')
      ? texte('jeu.ville.insertion.messageLigneVide.4')
      : texte('jeu.ville.insertion.messageLigneVide.5');
  return JEU.cap.has('o')
    ? texte('jeu.ville.insertion.messageLigneVide.6')
    : texte('jeu.ville.insertion.messageLigneVide.7');
}

export const ROUTINE_DE_LA_TOUCHE = { i: 'ia', a: 'ia', I: 'AI', A: 'AI', o: 'o', O: 'o' };

/* Qui installe chaque routine d’insertion (jeu.ville.insertion.quiEnseigne). */
const quiEnseigne = (routine: string) => texte('jeu.ville.insertion.quiEnseigne.' + routine);

/* {A} et {I} (et {$} et {0} au Marché) filent le long de la rue, comme le curseur file au bout de la ligne ;
   un glitch les arrête, un bloc ou une caisse aussi, juste avant. */
export function filerAuBout(sens) {
  const r = JEU.r;
  let c = JEU.c;
  for (;;) {
    const nc = c + sens;
    if (estBloquee(r, nc) || retient(r, nc)) break;
    c = nc;
    if (glitchEn(r, c)) break;
  }

  return c;
}

export function poserDalle(r, c, ch) {
  JEU.M[r][c] = 'L';
  JEU.lettres[r + ',' + c] = ch;
}

export function entrerEnInsertion(k, txt) {
  if (!JEU.cap.has(ROUTINE_DE_LA_TOUCHE[k]))
    return annoncer(
      texte('jeu.ville.insertion.entrerEnInsertion.1', {
        enTouches: enTouches(k),
        quiEnseigne: quiEnseigne(ROUTINE_DE_LA_TOUCHE[k])
      }),
      'ko'
    );
  if (retient(JEU.r, JEU.c)) return annoncer(indice(), 'ko');
  const sens = 'aAoO'.includes(k) ? 1 : -1;
  /* Au-dessus de la faille, une lettre tapée tombe : on n’y écrit pas, on y pose. */
  const dessous = k === 'o' ? [JEU.r + 1, JEU.c] : k === 'O' ? [JEU.r - 1, JEU.c] : [JEU.r, JEU.c + sens];
  if ('aioO'.includes(k) && estFaille(dessous[0], dessous[1]))
    return annoncer(texte('jeu.ville.faille.insertion', { enTouches: enTouches(k) }), 'ko');
  JEU.dir = [0, sens];
  const pile = [];
  if (k === 'A' || k === 'I') {
    const c = filerAuBout(sens);
    if (c !== JEU.c) {
      JEU.c = c;
      FX.label(txt, JEU.r, JEU.c);
    }

    if (glitchEn(JEU.r, JEU.c)) return rencontre(glitchEn(JEU.r, JEU.c).id);
  }

  if (k === 'o' || k === 'O') {
    const nr = JEU.r + (k === 'o' ? 1 : -1);
    if (!estVide(nr, JEU.c))
      return annoncer(
        texte('jeu.ville.insertion.entrerEnInsertion.2', {
          enTouches: enTouches(k),
          cote: texte(k === 'o' ? 'jeu.ville.insertion.dessous' : 'jeu.ville.insertion.dessus')
        }),
        'ko'
      );
    pile.push({ r: nr, c: JEU.c, depuis: [JEU.r, JEU.c] });
    poserDalle(nr, JEU.c, '');
    JEU.r = nr;
    JEU.dir = [k === 'o' ? 1 : -1, 0];
    FX.label(txt, JEU.r, JEU.c);
  }

  JEU.ins = { sens, pile, txt: '' };
  annoncer(texte('jeu.ville.insertion.entrerEnInsertion.3'), 'ins');
}

export function toucheInsertion(k: string) {
  const ins = JEU.ins;
  noterTouche(k);
  /* L’insertion en bloc du Quartier Visuel : une lettre pour toutes les lignes vides du bloc. */
  if (ins.bloc) {
    if (k === '<Esc>') return finirBloc();
    if (k.length === 1) return lettreEnBloc(k);
    return annoncer(texte('jeu.ville.visuel.bloc.touche'), 'ko');
  }

  if (k === '<Esc>') {
    JEU.ins = null;
    changementFini();
    const n = ins.pile.length;
    const t = indice();
    return annoncer(
      texte('jeu.ville.insertion.toucheInsertion.1', {
        bilan: n ? texte('jeu.ville.insertion.dalles', { count: n }) : texte('jeu.ville.insertion.rienEcrit'),
        indice: t ? ' ' + t : ''
      }),
      n ? 'ok' : ''
    );
  }

  if (k === '<Fleche>') return annoncer(texte('jeu.ville.insertion.toucheInsertion.2'), 'ko');
  if (k === '<BS>') {
    const d = ins.pile.pop();
    if (!d) return annoncer(texte('jeu.ville.insertion.toucheInsertion.3'), 'ko');
    JEU.M[d.r][d.c] = ' ';
    delete JEU.lettres[d.r + ',' + d.c];
    ins.txt = ins.txt.slice(0, -1);
    [JEU.r, JEU.c] = d.depuis;
    return annoncer(texte('jeu.ville.insertion.toucheInsertion.4', { txt: ins.txt }), 'ins');
  }

  if (k === '<CR>') return annoncer(texte('jeu.ville.insertion.toucheInsertion.5'), 'ko');
  if (k.length !== 1) return;
  const r = JEU.r,
    c = JEU.c,
    nc = c + ins.sens;
  if (estVide(r, nc)) {
    ins.pile.push({ r, c: nc, depuis: [r, c] });
    ins.txt += k;
    poserDalle(r, nc, k);
    JEU.c = nc;
    JEU.dir = [0, ins.sens];
    FX.label(k, r, nc);
    if (!estBloquee(r, nc + ins.sens))
      return annoncer(texte('jeu.ville.insertion.toucheInsertion.6', { txt: ins.txt }), 'ok');
    return annoncer(texte('jeu.ville.insertion.toucheInsertion.7', { txt: ins.txt }), 'ins');
  }

  if (estFaille(r, nc)) return annoncer(texte('jeu.ville.faille.lettre'), 'ko');
  if ('hjkl'.includes(k) && !ins.pile.length)
    return annoncer(texte('jeu.ville.insertion.toucheInsertion.8', { enTouches: enTouches(k) }), 'ko');
  if (!estBloquee(r, nc)) return annoncer(texte('jeu.ville.insertion.toucheInsertion.9'), 'ko');
  return annoncer(texte('jeu.ville.insertion.toucheInsertion.10'), 'ko');
}
