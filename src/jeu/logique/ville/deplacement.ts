/* Se déplacer dans la ville : marcher case par case ({h} {j} {k} {l}, avec un compte),
   ou bondir par-dessus le flux de données ({w} {b}). */

import { FX, JEU, annoncer, enTouches } from '../etat';
import { LARGEUR_CARTE, SOLIDES, estBloquee, glitchEn, retenuParLeBloc } from './carte';
import { messageLigneVide } from './insertion';
import { indice, rencontre } from './interactions';

export function marcher(d, n, txt) {
  JEU.dir = d;
  let pas = 0;
  for (let i = 0; i < n; i++) {
    const nr = JEU.r + d[0],
      nc = JEU.c + d[1];
    if (retenuParLeBloc(nr, nc)) {
      if (pas === 0) annoncer(indice(), 'ko');
      else annoncer(`${enTouches(txt)} : arrêt après ${pas} pas.`);
      return;
    }

    if (estBloquee(nr, nc)) {
      if (pas === 0) {
        const t = JEU.M[nr][nc];
        if (t === ' ') annoncer(messageLigneVide(d), 'ko');
        else if (t === '~')
          annoncer(
            JEU.cap.has('w')
              ? 'Le flux de données. {w} ou {b} pour bondir, deux cases au plus.'
              : 'Le flux de données. Y tomber, c’est se faire effacer.',
            'ko'
          );
        else annoncer('Bloqué.', 'ko');
      } else annoncer(`${enTouches(txt)} : arrêt après ${pas} pas.`);
      return;
    }

    const depuis = [JEU.r, JEU.c];
    JEU.r = nr;
    JEU.c = nc;
    pas++;
    if (glitchEn(nr, nc)) {
      FX.label(txt, JEU.r, JEU.c);
      return rencontre(glitchEn(nr, nc).id);
    }

    if (JEU.M[nr][nc] === 'o') {
      JEU.entree = depuis;
      break;
    }
  }

  FX.label(txt, JEU.r, JEU.c);
  const ind = indice();
  if (ind)
    annoncer(`${enTouches(txt)} · ${ind}`, JEU.M[JEU.r][JEU.c] === 'o' && !JEU.cap.has('x') ? 'ko' : '');
  else annoncer(enTouches(txt));
}

export function bondir(sens, n, txt) {
  JEU.dir = [0, sens];
  const r = JEU.r,
    M = JEU.M;
  if (M[r][JEU.c] === 'o') return annoncer(indice(), 'ko');
  const solide = cc => cc < 0 || cc >= LARGEUR_CARTE || (SOLIDES.includes(M[r][cc]) && M[r][cc] !== '~');
  const arret = cc => M[r][cc] === 'o' || !!glitchEn(r, cc);
  const eau = cc => cc >= 0 && cc < LARGEUR_CARTE && M[r][cc] === '~';
  let franchi = false,
    couru = false;
  for (let i = 0; i < n; i++) {
    let p = JEU.c;
    while (!solide(p + sens) && !eau(p + sens)) {
      p += sens;
      if (arret(p)) break;
    }

    if (arret(p) || !eau(p + sens)) {
      if (p !== JEU.c) {
        if (M[r][p] === 'o') JEU.entree = [r, p - sens];
        JEU.c = p;
        couru = true;
      }
      break;
    }

    let q = p + sens,
      largeur = 0;
    while (eau(q)) {
      q += sens;
      largeur++;
    }

    if (largeur > 2) {
      JEU.c = p;
      FX.label(txt, r, p);
      return annoncer(
        `Trop large : ${largeur} cases de flux. Vous bondissez au plus par-dessus deux. Cherchez un relais.`,
        'ko'
      );
    }

    if (solide(q)) {
      JEU.c = p;
      return annoncer('Pas de sol où atterrir.', 'ko');
    }

    if (sens < 0)
      while (!solide(q - 1) && !eau(q - 1)) {
        q--;
        if (arret(q)) break;
      }
    FX.plouf(r, q);
    JEU.c = q;
    franchi = true;
    if (glitchEn(r, JEU.c)) break;
  }

  if (!franchi && !couru) return annoncer(`${enTouches(txt)} : rien à franchir de ce côté.`, 'ko');
  FX.label(txt, JEU.r, JEU.c);
  if (glitchEn(JEU.r, JEU.c)) return rencontre(glitchEn(JEU.r, JEU.c).id);
  if (indice()) return annoncer(`${enTouches(txt)} · ${indice()}`);
  annoncer(
    franchi
      ? `${enTouches(txt)} : vous bondissez par-dessus le flux.`
      : `${enTouches(txt)} : sprint jusqu’au bout de la rue.`,
    franchi ? 'ok' : ''
  );
}
