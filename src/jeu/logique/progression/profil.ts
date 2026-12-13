/* Un profil de joueur (records, stats, succès), ramené au plus petit profil cohérent avant l’écriture,
   et contrôlé à la lecture. */

import { plusPetitPlancher } from './etoiles';
import { LIMITES, NB_ZONES_CODE, SUCCES_CONNUS } from './format';
import { ZONES } from '../zones/liste';

/* Relève des stats anciennes ou incomplètes (sauvegardes d’avant les stats) au plus petit profil cohérent. */
export function profilNormaliser(p) {
  const records = {};
  let nb = 0,
    somme = 0;
  ZONES.slice(0, NB_ZONES_CODE).forEach(z => {
    const r = Math.min(LIMITES.record, p.records?.[z.id] || 0);
    if (z.jouable && r) {
      records[z.id] = Math.max(r, z.plancher);
      nb++;
      somme += records[z.id];
    }
  });

  const s = p.stats || {};
  const frappes = Math.min(
    LIMITES.frappes,
    Math.max(s.frappes || 0, somme, (s.terminees || 0) * plusPetitPlancher())
  );

  const terminees = Math.min(
    LIMITES.terminees,
    Math.floor(frappes / plusPetitPlancher()),
    Math.max(s.terminees || 0, nb)
  );

  const defaites = nb ? Math.min(LIMITES.defaites, s.defaites || 0) : 0;
  return {
    records,
    stats: nb ? { terminees, frappes, defaites } : { terminees: 0, frappes: 0, defaites: 0 },
    succes: (p.succes & SUCCES_CONNUS) >>> 0
  };
}

/* Contrôles de cohérence, après la signature : un faux bien signé doit encore respecter les règles du jeu. */
export function profilValide(p) {
  let nb = 0,
    somme = 0;
  for (const [i, z] of ZONES.slice(0, NB_ZONES_CODE).entries()) {
    const r = p.brut[i];
    if (!r) continue;
    if (!z.jouable || r < z.plancher) return false;
    nb++;
    somme += r;
  }

  const { terminees, frappes, defaites } = p.stats;
  if (p.succes & ~SUCCES_CONNUS) return false;
  if (!nb) return !terminees && !frappes && !defaites && !p.succes;
  return terminees >= nb && frappes >= somme && frappes >= terminees * plusPetitPlancher();
}
