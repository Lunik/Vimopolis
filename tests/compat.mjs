// Compatibilité : les codes produits par l’ancien site statique (avant React) restent lisibles,
// et le nouveau moteur réécrit exactement les mêmes codes pour le même profil et le même sel.
import { readFileSync } from 'node:fs';
import * as X from '../src/jeu/logique/index.ts';

const cas = JSON.parse(readFileSync(new URL('./codes-v1.json', import.meta.url), 'utf8'));
let echecs = 0;
for (const { profil, sel, code } of cas) {
  const lu = X.codeLire(code),
    passerelleEcrite = X.codeEcrire(profil, sel);
  if (lu.erreur) {
    echecs++;
    console.log('ÉCHEC lecture', code, lu.erreur);
    continue;
  }
  if (JSON.stringify(lu.records) !== JSON.stringify(profil.records)) {
    echecs++;
    console.log('ÉCHEC records', code);
  }
  if (passerelleEcrite !== code) {
    echecs++;
    console.log('ÉCHEC écriture', code, '≠', passerelleEcrite);
  }
}
console.log(`codes v1 : ${cas.length} relus et réécrits`);
console.log(echecs ? `COMPAT KO (${echecs})` : 'COMPAT OK');
