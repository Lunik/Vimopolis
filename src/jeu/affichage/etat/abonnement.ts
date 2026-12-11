/* Le lien avec React : les composants qui appellent useJeu() se redessinent à chaque notifier(). */

import { useSyncExternalStore } from 'react';

let version = 0;

const abonnes = new Set<() => void>();

export function notifier() {
  version++;
  abonnes.forEach(f => f());
}

const abonner = (f: () => void) => {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
};

const lireVersion = () => version;

export const useJeu = () => useSyncExternalStore(abonner, lireVersion, lireVersion);
