/* La notation des partitions : des chaînes de jetons séparés par des espaces, un jeton par double-croche.
   « a3 » une note, « a3+c4+e4 » un accord, « k+h » deux percussions, « . » un silence ;
   « :n » l’allonge sur n double-croches (« a3:4 » est une noire). Une mesure fait 16 pas.
   Percussions : k grosse caisse, s caisse claire, h charley, o charley ouvert, c clap. */

export interface Evenement {
  pas: number;
  sons: string[];
  duree: number;
}

const NOTE = /^([a-g])(#|b)?(-?\d)$/;
const NOMS = ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b'];
const BASE: Record<string, number> = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
export const PAS_PAR_MESURE = 16;
export const estNote = (s: string) => NOTE.test(s);
export const estFrappe = (s: string) => s.length === 1 && 'ksohc'.includes(s);

/* « a4 » → 69 (le la du diapason). */
export function midi(nom: string): number {
  const m = NOTE.exec(nom);
  if (!m) throw new Error('Note illisible : ' + nom);
  return 12 * (Number(m[3]) + 1) + BASE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}

export function nomDe(n: number): string {
  return NOMS[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 1);
}

/* Découpe une partition en événements ; pas : sa longueur totale, en doubles-croches. */
export function analyser(motif: string): { evenements: Evenement[]; pas: number } {
  const evenements: Evenement[] = [];
  let pas = 0;
  for (const jeton of motif.trim().split(/\s+/)) {
    const [corps, n] = jeton.split(':'),
      duree = n === undefined ? 1 : Number(n);
    if (!corps || !Number.isInteger(duree) || duree < 1) throw new Error('Jeton illisible : ' + jeton);
    if (corps !== '.') evenements.push({ pas, sons: corps.split('+'), duree });
    pas += duree;
  }

  return { evenements, pas };
}

/* Monte ou descend toutes les notes d’une partition de n demi-tons ; les percussions ne bougent pas. */
export function transposer(motif: string, n: number): string {
  return motif
    .trim()
    .split(/\s+/)
    .map(jeton => {
      const [corps, suite] = jeton.split(':');
      const sons = corps.split('+').map(s => (estNote(s) ? nomDe(midi(s) + n) : s));
      return sons.join('+') + (suite === undefined ? '' : ':' + suite);
    })
    .join(' ');
}
