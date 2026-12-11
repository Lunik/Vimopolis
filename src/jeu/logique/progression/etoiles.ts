/* Les étoiles se déduisent du record : argent = zone terminée, or = record au minimum possible. */

import { ZONES } from '../zones/liste';

/* Étoiles déduites : argent = zone terminée, or = record au minimum possible. */
export function etoiles(id, record) {
  const z = ZONES.find(x => x.id === id);
  return { argent: record > 0, or: !!z && record > 0 && record <= z.min };
}

export const plusPetitMinimum = () => Math.min(...ZONES.filter(z => z.jouable).map(z => z.min));
