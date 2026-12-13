/* L'aperçu : écouter un thème ou un bruitage hors du jeu (pages Design et Personnages du site).
   Un seul thème à la fois ; en changer fait un fondu enchaîné calé sur le tempo, comme dans le jeu. */

import { busExiste, reveiller } from './contexte';
import { themeParId } from './partitions/personnages';
import { JINGLES } from './partitions/phrases';
import type { Couche } from './partitions/types';
import { PREFS, reglerPrefs } from './prefs';
import { arreter, jouerPhrase, lancer, viser } from './sequenceur';
import { jouerSon } from './sfx';
import type { IdSon } from './sons';

/* Ce qui joue : « <thème>/<couche> », ou rien. */
let cle: string | null = null;
const abonnes = new Set<() => void>();
const changer = (v: string | null) => {
  cle = v;
  abonnes.forEach(f => f());
};

export const surApercu = (f: () => void) => {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
};
export const apercuFige = () => cle;
export const cleApercu = (theme: string, couche: Couche) => `${theme}/${couche}`;

/* Réveille l'audio (il faut un geste du visiteur : on est dans un clic) et rallume le son s'il était coupé. */
async function pret() {
  if (PREFS.muet) reglerPrefs({ muet: false });
  const bus = reveiller();
  if (!bus) return null;
  if (bus.ctx.state !== 'running') await bus.ctx.resume().catch(() => {});
  return bus.ctx.state === 'running' ? bus : null;
}

/* Lance le thème (« menu », « bas-tampon », « insertion » ou « perso:root »…) ; le relancer l'arrête. */
export async function basculerTheme(theme: string, couche: Couche) {
  const k = cleApercu(theme, couche);
  if (cle === k) return arreterApercu();
  if (!(await pret())) return;
  viser(themeParId(theme), couche);
  lancer();
  changer(k);
}

export function arreterApercu() {
  if (cle === null && !busExiste()) return;
  arreter();
  changer(null);
}

export async function jouerBruitage(id: IdSon) {
  if (await pret()) jouerSon(id, 0);
}

export async function jouerJingle(id: string) {
  if ((await pret()) && JINGLES[id]) jouerPhrase(JINGLES[id], 0);
}
