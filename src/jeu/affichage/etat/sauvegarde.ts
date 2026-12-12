/* Progression gardée dans le navigateur. Les clés et leur format ne changent pas depuis le site statique :
   les records et profils déjà enregistrés sur lunik.github.io restent lisibles. */
import { codeLire, etoiles } from '../../logique';
import { t } from '../../logique/i18n';

export interface ZoneSauvee {
  argent: boolean;
  or: boolean;
  record: number;
}
export interface Stats {
  terminees: number;
  frappes: number;
  defaites: number;
}
export interface Profil {
  stats?: Stats;
  succes?: number;
  commencee?: boolean;
}

const SAUVE = 'curseur.zones.v1';
/* Stats et succès vivent à part, pour ne pas toucher au format de curseur.zones.v1. */
const PROFIL = 'curseur.profil.v1';

function lire<T>(cle: string): T {
  try {
    return JSON.parse(localStorage.getItem(cle) as string) || ({} as T);
  } catch {
    return {} as T;
  }
}
function ecrire(cle: string, v: unknown) {
  try {
    localStorage.setItem(cle, JSON.stringify(v));
  } catch {
    /* stockage indisponible : la progression vit le temps de la session */
  }
}

export let ZONES_SAUVEES: Record<string, ZoneSauvee> = lire(SAUVE);
export let PROFIL_SAUVE: Profil = lire(PROFIL);
export const ecrireZones = () => ecrire(SAUVE, ZONES_SAUVEES);
export const ecrireProfil = () => ecrire(PROFIL, PROFIL_SAUVE);
/* Relit le stockage (un autre onglet a pu jouer entre-temps). */
export function relire() {
  ZONES_SAUVEES = lire(SAUVE);
  PROFIL_SAUVE = lire(PROFIL);
}

export const profilCourant = () => ({
  records: Object.fromEntries(Object.entries(ZONES_SAUVEES).map(([id, z]) => [id, z.record])),
  stats: PROFIL_SAUVE.stats,
  succes: PROFIL_SAUVE.succes
});
export const partieExiste = () => Object.keys(ZONES_SAUVEES).length > 0 || !!PROFIL_SAUVE.commencee;

/* Restaure un code en fusionnant : on garde le meilleur des deux côtés, un vieux code ne fait jamais rien perdre. */
export function restaurerCode(texte: string): { ok: boolean; message: string } {
  const lu = codeLire(texte);
  if (lu.erreur !== undefined) return { ok: false, message: lu.erreur };
  for (const [id, rec] of Object.entries(lu.records) as [string, number][]) {
    const av = ZONES_SAUVEES[id],
      meilleur = av && av.record ? Math.min(av.record, rec) : rec;
    ZONES_SAUVEES[id] = { argent: true, or: etoiles(id, meilleur).or, record: meilleur };
  }

  const a: Partial<Stats> = PROFIL_SAUVE.stats || {},
    b = lu.stats;
  PROFIL_SAUVE.stats = {
    terminees: Math.max(a.terminees || 0, b.terminees),
    frappes: Math.max(a.frappes || 0, b.frappes),
    defaites: Math.max(a.defaites || 0, b.defaites)
  };

  PROFIL_SAUVE.succes = ((PROFIL_SAUVE.succes || 0) | lu.succes) >>> 0;
  PROFIL_SAUVE.commencee = true;
  ecrireZones();
  ecrireProfil();
  const n = Object.keys(lu.records).length;
  return {
    ok: true,
    message: n
      ? t('interface.etat.sauvegarde.restaurerCode.1', { count: n })
      : t('interface.etat.sauvegarde.restaurerCode.2')
  };
}
