// Code de progression : aller-retour, sel, altération, tolérance de saisie, cohérence.
const fs = require("fs"); const h = fs.readFileSync(process.argv[2], "utf8");
const m = h.match(/<script id="moteur">([\s\S]*?)<\/script>/)[1];
(() => eval(m + `;globalThis.X={ZONES,codeEcrire,codeLire,codeBrut,etoiles,profilNormaliser,B32,CODE_NZ}`))();
const { ZONES, codeEcrire, codeLire, codeBrut, etoiles, profilNormaliser, B32, CODE_NZ } = X;
let echecs = 0; const ko = (cond, quoi) => { if (!cond) { echecs++; console.log("ÉCHEC", quoi); } };
const egal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const jouables = ZONES.filter(z => z.jouable), [z1, z2] = jouables;
const minJ = Math.min(...jouables.map(z => z.min));

// 1. Aller-retour, sur les cas limites et sur des profils aléatoires.
const cas = [
  { records: {}, stats: {}, succes: 0 },
  { records: { [z1.id]: z1.min }, stats: { terminees: 1, frappes: z1.min, defaites: 0 }, succes: 0 },
  { records: Object.fromEntries(jouables.map(z => [z.id, z.min])), stats: { terminees: 9, frappes: 2000, defaites: 4 }, succes: 0 },
  { records: Object.fromEntries(jouables.map(z => [z.id, 1023])), stats: { terminees: 65535, frappes: 0xffffff, defaites: 65535 }, succes: 0 },
  { records: { [z2.id]: 200 }, stats: {}, succes: 0 } // stats absentes : une sauvegarde d’avant les stats
];
for (let i = 0; i < 300; i++) {
  const records = {}; jouables.forEach(z => { if (Math.random() < .7) records[z.id] = z.min + Math.floor(Math.random() * 300); });
  cas.push({ records, stats: { terminees: Math.floor(Math.random() * 50), frappes: Math.floor(Math.random() * 20000), defaites: Math.floor(Math.random() * 30) }, succes: 0 });
}
let codes = 0;
for (const p of cas) {
  const attendu = profilNormaliser(p), code = codeEcrire(p), lu = codeLire(code);
  ko(/^CRSR(-[0-9A-Z]{4}){10}$/.test(code), "forme " + code);
  ko(!lu.erreur && egal(lu, attendu), "aller-retour " + JSON.stringify(p) + " → " + JSON.stringify(lu));
  codes++;
}
console.log("aller-retour :", codes, "profils");

// 2. Le sel : deux exports du même profil diffèrent, et se lisent pareil.
const p0 = cas[2], ca = codeEcrire(p0, 1), cb = codeEcrire(p0, 2);
ko(ca !== cb && egal(codeLire(ca), codeLire(cb)), "sel");
console.log("exemple :", codeEcrire(p0));

// 3. Altération : chaque signe remplacé par chacun des 31 autres doit être refusé.
let essais = 0, acceptes = 0; const net = ca.replace(/-/g, "").slice(4);
for (let i = 0; i < net.length; i++) for (const c of B32) {
  if (c === net[i]) continue; essais++;
  if (!codeLire(net.slice(0, i) + c + net.slice(i + 1)).erreur) acceptes++;
}
ko(acceptes === 0, `altération : ${acceptes} codes modifiés acceptés`);
console.log(`altération : ${essais} variantes, ${acceptes} acceptée(s)`);
ko(codeLire(ca.slice(0, -1)).erreur && codeLire(ca + "0").erreur && codeLire("").erreur && codeLire("CRSR-UUUU").erreur, "longueur");

// 4. Tolérance de saisie : minuscules, espaces, tirets, O pour 0, I et L pour 1.
const tol = ca.toLowerCase().replace(/-/g, "  ").replace(/0/g, "o").replace(/1/g, "l");
ko(egal(codeLire(tol), codeLire(ca)), "tolérance " + tol);
ko(egal(codeLire(net), codeLire(ca)), "sans préfixe");

// 5. Cohérence : des faux bien signés (codeBrut ne contrôle rien) doivent être refusés.
const brut = recs => ZONES.slice(0, CODE_NZ).map(z => recs[z.id] || 0);
const st = (t, f, d = 0) => ({ terminees: t, frappes: f, defaites: d });
const fauxes = {
  "record sous le minimum": codeBrut(brut({ [z1.id]: z1.min - 1 }), st(1, 500), 0, 7),
  "zone à venir terminée": codeBrut(brut({ [z1.id]: z1.min, operateurs: 300 }), st(2, 900), 0, 7),
  "frappes < somme des records": codeBrut(brut({ [z1.id]: 100, [z2.id]: 100 }), st(2, 150), 0, 7),
  "terminées < zones terminées": codeBrut(brut({ [z1.id]: 100, [z2.id]: 100 }), st(1, 900), 0, 7),
  "frappes < terminées × minimum": codeBrut(brut({ [z1.id]: 100 }), st(50, 300), 0, 7),
  "stats sans aucune zone": codeBrut(brut({}), st(0, 0, 3), 0, 7),
  "succès inconnu": codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 1, 7),
  "succès inconnu, bit 31": codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 0x80000000, 7)
};
for (const [quoi, code] of Object.entries(fauxes)) ko(codeLire(code).erreur, "faux accepté : " + quoi);
ko(!codeLire(codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 0, 7)).erreur, "témoin bien formé refusé");
console.log("cohérence :", Object.keys(fauxes).length, "faux refusés");

// Étoiles déduites du record.
ko(egal(etoiles(z1.id, z1.min), { argent: true, or: true }), "or au minimum");
ko(egal(etoiles(z1.id, z1.min + 1), { argent: true, or: false }), "argent au-dessus");
ko(egal(etoiles(z1.id, 0), { argent: false, or: false }), "rien à 0");

console.log(echecs ? `CODE KO (${echecs})` : "CODE OK");
process.exit(echecs ? 1 : 0);
