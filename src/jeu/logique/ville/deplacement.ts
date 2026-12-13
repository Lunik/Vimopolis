/* Se déplacer dans la ville : marcher case par case ({h} {j} {k} {l}, avec un compte),
   ou bondir par-dessus le flux de données ({w} {b}). */

import { FX, JEU, annoncer, enTouches } from '../etat';
import { LARGEUR_CARTE, SOLIDES, estBloquee, glitchEn, retenuParLeBloc, retient } from './carte';
import { messageLigneVide } from './insertion';
import { indice, rencontre } from './interactions';
import { texte } from '../i18n';

export function marcher(d, n, txt) {
  JEU.dir = d;
  let pas = 0;
  for (let i = 0; i < n; i++) {
    const nr = JEU.r + d[0],
      nc = JEU.c + d[1];
    if (retenuParLeBloc(nr, nc)) {
      if (pas === 0) annoncer(indice(), 'ko');
      else annoncer(texte('jeu.ville.deplacement.marcher.1', { enTouches: enTouches(txt), pas }));
      return;
    }

    if (estBloquee(nr, nc)) {
      if (pas === 0) {
        const t = JEU.M[nr][nc];
        if (t === ' ') annoncer(messageLigneVide(d), 'ko');
        else if (t === 'V') annoncer(texte('jeu.ville.faille.marcher'), 'ko');
        else if (t === '~')
          annoncer(
            JEU.cap.has('w')
              ? texte('jeu.ville.deplacement.marcher.2')
              : texte('jeu.ville.deplacement.marcher.3'),
            'ko'
          );
        else annoncer(texte('jeu.ville.deplacement.marcher.4'), 'ko');
      } else annoncer(texte('jeu.ville.deplacement.marcher.5', { enTouches: enTouches(txt), pas }));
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

    if (retient(nr, nc)) {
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
  if (retient(r, JEU.c)) return annoncer(indice(), 'ko');
  const solide = cc => cc < 0 || cc >= LARGEUR_CARTE || (SOLIDES.includes(M[r][cc]) && M[r][cc] !== '~');
  const arret = cc => retient(r, cc) || !!glitchEn(r, cc);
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
        if (retient(r, p)) JEU.entree = [r, p - sens];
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
      return annoncer(texte('jeu.ville.deplacement.bondir.1', { largeur }), 'ko');
    }

    if (solide(q)) {
      JEU.c = p;
      return annoncer(texte('jeu.ville.deplacement.bondir.2'), 'ko');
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

  if (!franchi && !couru)
    return annoncer(texte('jeu.ville.deplacement.bondir.3', { enTouches: enTouches(txt) }), 'ko');
  FX.label(txt, JEU.r, JEU.c);
  if (glitchEn(JEU.r, JEU.c)) return rencontre(glitchEn(JEU.r, JEU.c).id);
  if (indice()) return annoncer(`${enTouches(txt)} · ${indice()}`);
  annoncer(
    franchi
      ? texte('jeu.ville.deplacement.bondir.4', { enTouches: enTouches(txt) })
      : texte('jeu.ville.deplacement.bondir.5', { enTouches: enTouches(txt) }),
    franchi ? 'ok' : ''
  );
}
