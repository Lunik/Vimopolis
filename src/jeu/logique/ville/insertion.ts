/* Le mode Insertion dans la ville. Une case vide est une ligne pas encore écrite :
   on la franchit en écrivant, chaque lettre tapée pose une dalle.
   {i} écrit vers l’ouest, {a} vers l’est, {I} et {A} filent d’abord au bout de la rue,
   {o} et {O} ouvrent une ligne en dessous ou au-dessus. {Échap} revient en mode Normal. */

import { FX, JEU, annoncer, enTouches } from '../etat';
import { estBloquee, glitchEn } from './carte';
import { indice, rencontre } from './interactions';

export const estVide = (r: number, c: number) => JEU.M[r]?.[c] === ' ';

export function messageLigneVide(d) {
  if (!JEU.cap.has('ia'))
    return 'Une ligne vide : rien n’est encore écrit ici. Katia, sur le quai, sait comment l’écrire.';
  if (d[1] > 0)
    return 'Une ligne vide : on ne la traverse pas, on l’écrit. Au bord, {a} pour écrire vers l’est.';
  if (d[1] < 0)
    return 'Une ligne vide : on ne la traverse pas, on l’écrit. Au bord, {i} pour écrire vers l’ouest.';
  if (d[0] > 0)
    return JEU.cap.has('o')
      ? 'Le vide, en dessous. {o} ouvre une ligne sous vos pieds.'
      : 'Le vide, en dessous. Aucune rue ne descend.';
  return JEU.cap.has('o')
    ? 'Le vide, au-dessus. {O} ouvre une ligne au-dessus de vous.'
    : 'Le vide, au-dessus.';
}

export const ROUTINE_DE_LA_TOUCHE = { i: 'ia', a: 'ia', I: 'AI', A: 'AI', o: 'o', O: 'o' };

export const QUI_ENSEIGNE = {
  ia: 'Katia, sur le quai, vous l’installera.',
  AI: 'Ping, au nord, vous l’installera.',
  o: 'Le terminal de Root, sur la place, vous l’apprendra.'
};

/* {A} et {I} filent le long de la rue, comme le curseur file au bout de la ligne ; un glitch les arrête. */
export function filerAuBout(sens) {
  const r = JEU.r;
  let c = JEU.c;
  for (;;) {
    const nc = c + sens;
    if (estBloquee(r, nc) || JEU.M[r][nc] === 'o') break;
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
      `${enTouches(k)} : routine non installée. ${QUI_ENSEIGNE[ROUTINE_DE_LA_TOUCHE[k]]}`,
      'ko'
    );
  if (JEU.M[JEU.r][JEU.c] === 'o') return annoncer(indice(), 'ko');
  const sens = 'aAoO'.includes(k) ? 1 : -1;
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
        `${enTouches(k)} : impossible d’ouvrir une ligne ici, ${k === 'o' ? 'le dessous' : 'le dessus'} est déjà construit. Cherchez le bord du vide.`,
        'ko'
      );
    pile.push({ r: nr, c: JEU.c, depuis: [JEU.r, JEU.c] });
    poserDalle(nr, JEU.c, '');
    JEU.r = nr;
    JEU.dir = [k === 'o' ? 1 : -1, 0];
    FX.label(txt, JEU.r, JEU.c);
  }

  JEU.ins = { sens, pile, txt: '' };
  annoncer('Chaque lettre tapée pose une dalle. {Échap} pour revenir en mode Normal.', 'ins');
}

export function toucheInsertion(k: string) {
  const ins = JEU.ins;
  if (k === '<Esc>') {
    JEU.ins = null;
    const n = ins.pile.length;
    const t = indice();
    return annoncer(
      `Mode Normal. ${n ? `${n} dalle${n > 1 ? 's' : ''} écrite${n > 1 ? 's' : ''}.` : 'Rien d’écrit.'}${t ? ' ' + t : ''}`,
      n ? 'ok' : ''
    );
  }

  if (k === '<Fleche>')
    return annoncer('Flèches confisquées, même en Insertion. {Échap} d’abord, puis {h} {j} {k} {l}.', 'ko');
  if (k === '<BS>') {
    const d = ins.pile.pop();
    if (!d) return annoncer('Rien à effacer dans cette insertion.', 'ko');
    JEU.M[d.r][d.c] = ' ';
    delete JEU.lettres[d.r + ',' + d.c];
    ins.txt = ins.txt.slice(0, -1);
    [JEU.r, JEU.c] = d.depuis;
    return annoncer(`Dalle effacée. « ${ins.txt} »`, 'ins');
  }

  if (k === '<CR>')
    return annoncer(
      '{Entrée} n’ouvre rien en ville : c’est {o} qui ouvre une ligne. {Échap} pour revenir en mode Normal.',
      'ko'
    );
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
      return annoncer(
        `La passerelle touche la rive ! « ${ins.txt} ». {Échap} pour revenir en mode Normal.`,
        'ok'
      );
    return annoncer(`« ${ins.txt} »`, 'ins');
  }

  if ('hjkl'.includes(k) && !ins.pile.length)
    return annoncer(
      `Vous êtes en mode Insertion : ${enTouches(k)} s’écrit au lieu de vous déplacer. {Échap} d’abord !`,
      'ko'
    );
  if (!estBloquee(r, nc))
    return annoncer(
      'La passerelle touche déjà la rive. {Échap} pour revenir en mode Normal, puis avancez.',
      'ko'
    );
  return annoncer(
    'Rien à écrire par ici : ce n’est pas une ligne vide. {Échap} pour revenir en mode Normal.',
    'ko'
  );
}
