/* Les transitions entre deux thèmes, en fonctions pures : la durée du fondu, la glissade du tempo, la courbe de volume.
   Le séquenceur les applique ; les tests les vérifient dans Node. */

/* Le fondu dure un temps (4 doubles-croches) : assez pour que les deux thèmes se mêlent, assez court pour rester vif. */
export const FONDU_PAS = 4;
/* Le tempo glisse de l'un à l'autre sur deux temps, pour que les pulsations restent alignées sans à-coup. */
export const GLISSE_PAS = 8;

/* La durée d'une double-croche, en secondes. */
export const dureePas = (bpm: number) => 60 / bpm / 4;

/* Le tempo après un pas de glissade : il se rapproche de vers par parts égales et l'atteint exactement au dernier pas. */
export function pasDeTempo(actuel: number, vers: number, restants: number): number {
  return restants <= 1 ? vers : actuel + (vers - actuel) / restants;
}

/* La courbe d'un fondu à puissance constante : cos pour le thème qui sort, sin pour celui qui entre,
   de sorte que la somme des puissances reste égale à 1 pendant tout le fondu (pas de creux au milieu). */
export function courbeFondu(entrant: boolean, n = 32): Float32Array<ArrayBuffer> {
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * (Math.PI / 2);
    c[i] = entrant ? Math.sin(x) : Math.cos(x);
  }

  return c;
}
