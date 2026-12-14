/* Du nom affiché dans la boîte de dialogue au portrait, et du texte de la réplique à l’expression. */

/* Qui parle (voir jeu.locuteurs) donne le portrait ; les voix sans visage parlent par un moniteur. */
const PORTRAITS: Record<string, string> = {
  root: 'root',
  'root-holo': 'root',
  katia: 'kea',
  'katia-holo': 'kea',
  ping: 'ping',
  puntatore: 'puntatore',
  'puntatore-holo': 'puntatore',
  'neko-holo': 'neko'
};
export const qui = (locuteur: string) =>
  locuteur.startsWith('glitch:') ? 'glitchs' : (PORTRAITS[locuteur] ?? 'systeme');

/* Une transmission : le portrait apparaît en hologramme. */
export const enHologramme = (locuteur: string) => locuteur.endsWith('-holo') || locuteur === 'borne';
/* L’humeur de la réplique, devinée du texte (en français ou en anglais) : assez pour faire vivre le visage
   sans annoter chaque ligne. */
export function humeur(id, txt) {
  if (id === 'glitchs') return 'neutre';
  if (id === 'puntatore')
    return /abîmé|cassé|Mamma mia|va cliquer|broke|go click/i.test(txt) ? 'colere' : 'suffisant';
  if (/Alerte|Alert|\?!|Quoi|Hein|What\?|Huh/.test(txt)) return 'surprise';
  if (/Puntatore|Famiglia|vendeur|salesman/.test(txt) && id !== 'neko') return 'colere';
  if (/!/.test(txt)) return 'joie';
  return id === 'root' || id === 'neko' ? 'joie' : 'neutre';
}
