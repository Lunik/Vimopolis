/* Code de progression : aller-retour, sel, altération, tolérance de saisie, cohérence, étoiles. */
import { describe, expect, test } from 'vitest';
import * as X from '../src/jeu/logique';

const { ZONES, codeEcrire, codeLire, codeBrut, etoiles, profilNormaliser, ALPHABET_BASE32, NB_ZONES_CODE } =
  X;
const jouables = ZONES.filter(z => z.jouable),
  [z1, z2] = jouables;

/* Les cas limites, puis 300 profils au hasard. */
const cas: any[] = [
  { records: {}, stats: {}, succes: 0 },
  {
    records: { [z1.id]: z1.plancher },
    stats: { terminees: 1, frappes: z1.plancher, defaites: 0 },
    succes: 0
  },
  {
    records: Object.fromEntries(jouables.map(z => [z.id, z.plancher])),
    stats: { terminees: 9, frappes: 2000, defaites: 4 },
    succes: 0
  },
  {
    records: Object.fromEntries(jouables.map(z => [z.id, 1023])),
    stats: { terminees: 65535, frappes: 0xffffff, defaites: 65535 },
    succes: 0
  },
  { records: { [z2.id]: 200 }, stats: {}, succes: 0 } // stats absentes : une sauvegarde d’avant les stats
];
for (let i = 0; i < 300; i++) {
  const records: Record<string, number> = {};
  jouables.forEach(z => {
    if (Math.random() < 0.7) records[z.id] = z.plancher + Math.floor(Math.random() * 300);
  });
  cas.push({
    records,
    stats: {
      terminees: Math.floor(Math.random() * 50),
      frappes: Math.floor(Math.random() * 20000),
      defaites: Math.floor(Math.random() * 30)
    },
    succes: 0
  });
}

test('aller-retour : chaque profil se relit tel quel', () => {
  for (const p of cas) {
    const code = codeEcrire(p),
      lu = codeLire(code);
    expect(code).toMatch(/^CRSR(-[0-9A-Z]{4}){10}$/);
    expect(lu.erreur, code).toBeFalsy();
    expect(lu, JSON.stringify(p)).toEqual(profilNormaliser(p));
  }
});

const ca = codeEcrire(cas[2], 1);

test('le sel : deux exports du même profil diffèrent et se lisent pareil', () => {
  const cb = codeEcrire(cas[2], 2);
  expect(ca).not.toBe(cb);
  expect(codeLire(ca)).toEqual(codeLire(cb));
});

test('altération : chaque signe remplacé par un autre est refusé', () => {
  const net = ca.replace(/-/g, '').slice(4);
  const acceptes: string[] = [];
  for (let i = 0; i < net.length; i++)
    for (const c of ALPHABET_BASE32) {
      if (c === net[i]) continue;
      const variante = net.slice(0, i) + c + net.slice(i + 1);
      if (!codeLire(variante).erreur) acceptes.push(variante);
    }
  expect(acceptes).toEqual([]);
});

test('une longueur fausse est refusée', () => {
  for (const code of [ca.slice(0, -1), ca + '0', '', 'CRSR-UUUU'])
    expect(codeLire(code).erreur, code).toBeTruthy();
});

test('tolérance de saisie : minuscules, espaces, O pour 0, I et L pour 1, sans préfixe', () => {
  const tol = ca.toLowerCase().replace(/-/g, '  ').replace(/0/g, 'o').replace(/1/g, 'l');
  expect(codeLire(tol)).toEqual(codeLire(ca));
  expect(codeLire(ca.replace(/-/g, '').slice(4))).toEqual(codeLire(ca));
});

describe('cohérence : des faux bien signés sont refusés', () => {
  const brut = (recs: Record<string, number>) => ZONES.slice(0, NB_ZONES_CODE).map(z => recs[z.id] || 0);
  const st = (t: number, f: number, d = 0) => ({ terminees: t, frappes: f, defaites: d });
  test.each([
    ['record sous le plancher', codeBrut(brut({ [z1.id]: z1.plancher - 1 }), st(1, 500), 0, 7)],
    ['zone à venir terminée', codeBrut(brut({ [z1.id]: z1.plancher, registres: 300 }), st(2, 900), 0, 7)],
    ['frappes < somme des records', codeBrut(brut({ [z1.id]: 100, [z2.id]: 100 }), st(2, 150), 0, 7)],
    ['terminées < zones terminées', codeBrut(brut({ [z1.id]: 100, [z2.id]: 100 }), st(1, 900), 0, 7)],
    ['frappes < terminées × plancher', codeBrut(brut({ [z1.id]: 100 }), st(50, 300), 0, 7)],
    ['stats sans aucune zone', codeBrut(brut({}), st(0, 0, 3), 0, 7)],
    ['succès inconnu', codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 1, 7)],
    ['succès inconnu, bit 31', codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 0x80000000, 7)]
  ])('%s', (_, code) => {
    expect(codeLire(code).erreur).toBeTruthy();
  });
  test('un témoin bien formé est accepté', () => {
    expect(codeLire(codeBrut(brut({ [z1.id]: 100 }), st(1, 100), 0, 7)).erreur).toBeFalsy();
  });
});

test('les étoiles se déduisent du record', () => {
  expect(etoiles(z1.id, z1.plancher)).toEqual({ argent: true, or: true });
  expect(etoiles(z1.id, z1.seuil)).toEqual({ argent: true, or: true });
  expect(etoiles(z1.id, z1.seuil + 1)).toEqual({ argent: true, or: false });
  expect(etoiles(z1.id, 0)).toEqual({ argent: false, or: false });
});
