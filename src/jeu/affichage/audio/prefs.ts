/* Les réglages du son, gardés dans le navigateur (curseur.audio.v1) : muet, volume de la musique et des bruitages. */

export interface PrefsAudio {
  muet: boolean;
  musique: number;
  sons: number;
}

const CLE = 'curseur.audio.v1';
const DEFAUT: PrefsAudio = { muet: false, musique: 0.6, sons: 0.8 };

function lire(): PrefsAudio {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) as string) || {};
    const vol = (x: unknown, d: number) => (typeof x === 'number' && x >= 0 && x <= 1 ? x : d);
    return { muet: v.muet === true, musique: vol(v.musique, DEFAUT.musique), sons: vol(v.sons, DEFAUT.sons) };
  } catch {
    return { ...DEFAUT };
  }
}

export const PREFS: PrefsAudio = typeof localStorage === 'undefined' ? { ...DEFAUT } : lire();
const abonnes = new Set<() => void>();

export function reglerPrefs(p: Partial<PrefsAudio>) {
  Object.assign(PREFS, p);
  try {
    localStorage.setItem(CLE, JSON.stringify(PREFS));
  } catch {
    /* stockage indisponible : le réglage vit le temps de la session */
  }

  abonnes.forEach(f => f());
}

/* Pour useSyncExternalStore : appelle f à chaque changement de réglage. */
export function surPrefs(f: () => void) {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
}

/* Un instantané stable (même objet tant que rien ne change), requis par useSyncExternalStore. */
let figee = { ...PREFS };
export function prefsFigees(): PrefsAudio {
  if (figee.muet !== PREFS.muet || figee.musique !== PREFS.musique || figee.sons !== PREFS.sons)
    figee = { ...PREFS };
  return figee;
}
