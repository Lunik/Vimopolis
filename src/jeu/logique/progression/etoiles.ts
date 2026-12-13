/* Les étoiles se déduisent du record : argent = zone terminée, or = record sous le seuil de la zone. */

import { ZONES } from '../zones/liste';

/* Étoiles déduites : argent = zone terminée, or = record sous le seuil de la zone. */
export function etoiles(id, record) {
  const z = ZONES.find(x => x.id === id);
  return { argent: record > 0, or: !!z && record > 0 && record <= z.seuil };
}

/* Le plus petit nombre de frappes qui puisse finir une zone : la plus basse des bornes prouvées. */
export const plusPetitPlancher = () => Math.min(...ZONES.filter(z => z.jouable).map(z => z.plancher));
