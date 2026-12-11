/* Du nom affiché dans la boîte de dialogue au portrait, et du texte de la réplique à l’expression. */

/* Qui parle : le nom affiché dans la boîte de dialogue donne le portrait. */
export function qui(nom) {
  if (/^Root/.test(nom)) return 'root';
  if (/Katia/.test(nom)) return 'kea';
  if (/^Ping/.test(nom)) return 'ping';
  if (/Puntatore/.test(nom)) return 'puntatore';
  if (/^Néko/.test(nom)) return 'neko';
  if (/^Glitch/.test(nom)) return 'glitchs';
  return 'systeme';
}
/* L’humeur de la réplique, devinée du texte : assez pour faire vivre le visage sans annoter chaque ligne. */
export function humeur(id, txt) {
  if (id === 'glitchs') return 'neutre';
  if (id === 'puntatore') return /abîmé|cassé|Mamma mia|va cliquer/i.test(txt) ? 'colere' : 'suffisant';
  if (/Alerte|\?!|Quoi|Hein/.test(txt)) return 'surprise';
  if (/Puntatore|Famiglia|vendeur/.test(txt) && id !== 'neko') return 'colere';
  if (/!/.test(txt)) return 'joie';
  return id === 'root' || id === 'neko' ? 'joie' : 'neutre';
}
