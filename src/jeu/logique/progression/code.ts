/* Écrire et lire le code de progression. */

import { ALPHABET_BASE32, base32Ecrire, base32Lire, bitsEcrire, bitsLire } from './base32';
import { SECRET, fluxDeChiffrement, hache32, octets32, octetsTexte } from './chiffrement';
import { NB_ZONES_CODE, VERSION_CODE } from './format';
import { profilNormaliser, profilValide } from './profil';
import { ZONES } from '../zones/liste';

/* Écrit le code sans rien contrôler : codeEcrire passe d’abord par profilNormaliser ; les tests s’en servent pour forger. */
export function codeBrut(brut, stats, succes, sel) {
  const donnees = bitsEcrire([
    [VERSION_CODE, 4],
    ...brut.map(r => [r, 10]),
    [stats.terminees, 16],
    [stats.frappes, 24],
    [stats.defaites, 16],
    [succes >>> 0, 32]
  ]);

  const sig = hache32([...octetsTexte(SECRET), sel >> 8, sel & 255, ...donnees]);
  const k = fluxDeChiffrement(sel, donnees.length + 4),
    chiffre = [...donnees, ...octets32(sig)].map((o, i) => o ^ k[i]);
  return (
    'CRSR-' +
    base32Ecrire([sel >> 8, sel & 255, ...chiffre])
      .match(/.{1,4}/g)
      .join('-')
  );
}

export function codeEcrire(profil, sel = Math.floor(Math.random() * 65536)) {
  const p = profilNormaliser(profil);
  return codeBrut(
    ZONES.slice(0, NB_ZONES_CODE).map(z => p.records[z.id] || 0),
    p.stats,
    p.succes,
    sel
  );
}

export const CODE_REFUS =
  'Code invalide. Vérifiez-le caractère par caractère : il doit commencer par CRSR et compter 40 signes après.';

/* Ce que rend la lecture d’un code : la progression, ou la raison du refus. */
export type LectureCode =
  | { erreur: string; records?: undefined; stats?: undefined; succes?: undefined }
  | {
      erreur?: undefined;
      records: Record<string, number>;
      stats: { terminees: number; frappes: number; defaites: number };
      succes: number;
    };

export function codeLire(texte: string): LectureCode {
  let s = String(texte)
    .toUpperCase()
    .replace(/[\s\-–—_.]/g, '')
    .replace(/[IL]/g, '1')
    .replace(/O/g, '0');
  if (s.startsWith('CRSR')) s = s.slice(4);
  if (s.length !== 40 || [...s].some(c => !ALPHABET_BASE32.includes(c))) return { erreur: CODE_REFUS };
  const o = base32Lire(s),
    sel = o[0] * 256 + o[1],
    k = fluxDeChiffrement(sel, o.length - 2),
    clair = o.slice(2).map((x, i) => x ^ k[i]);
  const donnees = clair.slice(0, -4),
    sig = clair.slice(-4);
  const attendue = octets32(hache32([...octetsTexte(SECRET), o[0], o[1], ...donnees]));
  if (sig.some((x, i) => x !== attendue[i])) return { erreur: CODE_REFUS };
  const lire = bitsLire(donnees);
  if (lire(4) !== VERSION_CODE) return { erreur: CODE_REFUS };
  const brut = Array.from({ length: NB_ZONES_CODE }, () => lire(10));
  const p = {
    brut,
    stats: { terminees: lire(16), frappes: lire(24), defaites: lire(16) },
    succes: lire(32) >>> 0
  };

  if (!profilValide(p)) return { erreur: CODE_REFUS };
  const records = {};
  ZONES.slice(0, NB_ZONES_CODE).forEach((z, i) => {
    if (brut[i]) records[z.id] = brut[i];
  });

  return { records, stats: p.stats, succes: p.succes };
}
