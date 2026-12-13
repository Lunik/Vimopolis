/* La bande-son : les partitions sont des données, on les vérifie comme telles (jetons lisibles, mesures entières,
   notes dans une tessiture jouable), et le chef d’orchestre est une fonction pure testée sur des instantanés. */
import { describe, expect, it } from 'vitest';
import { etatMusical, evenements, VIDE, type Instantane } from '../src/jeu/affichage/audio/chef';
import {
  analyser,
  estFrappe,
  estNote,
  midi,
  nomDe,
  PAS_PAR_MESURE,
  transposer
} from '../src/jeu/affichage/audio/partitions/notation';
import { PERSONNAGES, signatureDe, themeParId } from '../src/jeu/affichage/audio/partitions/personnages';
import { JINGLES } from '../src/jeu/affichage/audio/partitions/phrases';
import { THEMES, themeDe } from '../src/jeu/affichage/audio/partitions/themes';
import {
  bipPuce,
  courbeFondu,
  delaiEcho,
  dureePas,
  FONDU_PAS,
  GLISSE_PAS,
  pasDeTempo
} from '../src/jeu/affichage/audio/partitions/transition';
import { SONS } from '../src/jeu/affichage/audio/sons';
import type { Couche } from '../src/jeu/affichage/audio/partitions/types';

const COUCHES: Couche[] = [
  'silence',
  'titre',
  'menu',
  'ville',
  'insertion',
  'enigme',
  'combat',
  'boss',
  'victoire',
  'defaite'
];
const jeu = (o: Partial<Instantane> = {}): Instantane => ({ ...VIDE, ecran: 'jeu', mode: 'monde', ...o });

describe('notation', () => {
  it('lit les notes, les accords, les silences et les durées', () => {
    expect(midi('a4')).toBe(69);
    expect(midi('c#4')).toBe(61);
    expect(midi('bb3')).toBe(58);
    expect(nomDe(69)).toBe('a4');
    const { evenements: e, pas } = analyser('a3+c4:4 . k+h:2');
    expect(pas).toBe(7);
    expect(e).toEqual([
      { pas: 0, sons: ['a3', 'c4'], duree: 4 },
      { pas: 5, sons: ['k', 'h'], duree: 2 }
    ]);
  });

  it('refuse un jeton illisible', () => {
    expect(() => analyser('a3:0')).toThrow();
    expect(() => analyser('a3:x')).toThrow();
    expect(() => midi('h9')).toThrow();
  });

  it('transpose les notes et laisse les percussions', () => {
    expect(transposer('a4:2 k+h c#5', 5)).toBe('d5:2 k+h f#5');
    expect(transposer('a4', -12)).toBe('a3');
  });
});

describe.each(Object.values(THEMES))('thème $id', theme => {
  it('donne un état à chaque couche, avec des pistes qui existent', () => {
    for (const c of COUCHES) {
      expect(theme.etats[c], c).toBeDefined();
      for (const nom of theme.etats[c]) expect(theme.pistes[nom], `${c} : ${nom}`).toBeDefined();
    }
  });

  it('a toutes ses pistes en mesures entières, de la même longueur', () => {
    const longueurs = new Set<number>();
    for (const [nom, p] of Object.entries(theme.pistes)) {
      const { pas, evenements: e } = analyser(p.motif);
      expect(pas % PAS_PAR_MESURE, nom).toBe(0);
      longueurs.add(pas);
      for (const ev of e) {
        expect(ev.pas + ev.duree, `${nom} déborde`).toBeLessThanOrEqual(pas);
        for (const s of ev.sons) {
          if (p.timbre === 'batterie') expect(estFrappe(s), `${nom} : ${s}`).toBe(true);
          else {
            expect(estNote(s), `${nom} : ${s}`).toBe(true);
            /* Tessiture : du mi grave (28) au do très aigu (96). */
            expect(midi(s), `${nom} : ${s}`).toBeGreaterThanOrEqual(28);
            expect(midi(s), `${nom} : ${s}`).toBeLessThanOrEqual(96);
          }
        }
      }
    }

    expect([...longueurs]).toHaveLength(1);
    expect([...longueurs][0] / PAS_PAR_MESURE).toBe(8);
  });

  it('monte en intensité : le combat a sa batterie serrée et ses cuivres, le boss ajoute le thème de Don Puntatore', () => {
    expect(theme.etats.combat).toEqual(expect.arrayContaining(['batterieCombat', 'stabs', 'basseCombat']));
    expect(theme.etats.ville).not.toContain('batterieCombat');
    expect(theme.etats.boss).toEqual(
      expect.arrayContaining([...theme.etats.combat.filter(p => p !== 'batterieCombat'), 'puntatore'])
    );
    expect(theme.etats.boss.length).toBeGreaterThan(theme.etats.combat.length);
    expect(theme.etats.insertion.length).toBeGreaterThan(theme.etats.ville.length);
  });
});

describe.each(Object.values(PERSONNAGES))('thème de personnage $id', theme => {
  it('joue les mêmes pistes dans tous les états, sauf le silence', () => {
    for (const c of COUCHES) {
      if (c === 'silence') expect(theme.etats[c]).toEqual([]);
      else expect(theme.etats[c].length, c).toBeGreaterThan(1);
      for (const nom of theme.etats[c]) expect(theme.pistes[nom], `${c} : ${nom}`).toBeDefined();
    }
  });

  it('boucle sur quatre mesures entières, avec des notes dans la tessiture', () => {
    const longueurs = new Set<number>();
    for (const [nom, p] of Object.entries(theme.pistes)) {
      const { pas, evenements: e } = analyser(p.motif);
      expect(pas % PAS_PAR_MESURE, nom).toBe(0);
      longueurs.add(pas);
      for (const ev of e)
        for (const s of ev.sons) {
          if (p.timbre === 'batterie') expect(estFrappe(s), `${nom} : ${s}`).toBe(true);
          else {
            expect(estNote(s), `${nom} : ${s}`).toBe(true);
            expect(midi(s), `${nom} : ${s}`).toBeGreaterThanOrEqual(28);
            expect(midi(s), `${nom} : ${s}`).toBeLessThanOrEqual(96);
          }
        }
    }

    expect([...longueurs]).toHaveLength(1);
    expect([...longueurs][0] / PAS_PAR_MESURE).toBe(4);
  });
});

describe('le thème principal', () => {
  const lead = THEMES['bas-tampon'].pistes.lead;
  const notes = analyser(lead.motif).evenements.map(e => e.sons[0]);

  it('s’ouvre sur un appel : l’arpège de la mineur, puis le saut au la aigu', () => {
    expect(notes.slice(0, 4)).toEqual(['a4', 'c5', 'e5', 'a5']);
  });

  it('monte jusqu’au mi aigu de la dernière mesure, le point le plus haut du thème', () => {
    const plusHaut = Math.max(...notes.map(midi));
    expect(notes.at(-1)).toBe('e6');
    expect(midi(notes.at(-1)!)).toBe(plusHaut);
  });

  it('est doublé à l’octave grave', () => {
    const doublure = analyser(THEMES['bas-tampon'].pistes.doublure.motif).evenements.map(e => e.sons[0]);
    expect(doublure.map(midi)).toEqual(notes.map(n => midi(n) - 12));
  });

  it('a une basse qui roule : deux octaves par mesure', () => {
    const mesure = analyser(THEMES['bas-tampon'].pistes.basse.motif).evenements.filter(e => e.pas < 16);
    expect(new Set(mesure.map(e => midi(e.sons[0]))).size).toBe(2);
  });

  it('se termine par un roulement de batterie qui relance la boucle', () => {
    const batterie = analyser(THEMES['bas-tampon'].pistes.batterieDouce.motif).evenements;
    const derniere = batterie.filter(e => e.pas >= 7 * 16);
    expect(derniere.filter(e => e.sons.includes('s')).length).toBeGreaterThan(
      batterie.filter(e => e.pas < 16 && e.sons.includes('s')).length
    );
  });
});

describe('les doublures', () => {
  /* Une doublure rejoue la mélodie une octave plus bas : elle doit se taire quand son lead se tait,
     sinon on entend deux mélodies décalées. */
  it.each(Object.values(THEMES))(
    'dans $id, chaque doublure suit exactement son lead, dans tous les états',
    theme => {
      const notes = (nom: string) =>
        analyser(theme.pistes[nom].motif).evenements.map(e => [e.pas, midi(e.sons[0])]);
      const paire: Record<string, string> = { doublure: 'lead', doublureVille: 'leadVille' };
      for (const [couche, pistes] of Object.entries(theme.etats))
        for (const [doublure, lead] of Object.entries(paire)) {
          if (!pistes.includes(doublure)) continue;
          expect(pistes, `${couche} : ${doublure} sans ${lead}`).toContain(lead);
          expect(notes(doublure), `${couche}`).toEqual(notes(lead).map(([pas, m]) => [pas, m - 12]));
        }
    }
  );

  it('le lead clairsemé et sa doublure se taisent aux mêmes mesures', () => {
    for (const theme of Object.values(THEMES)) {
      const mesures = (nom: string) => [
        ...new Set(analyser(theme.pistes[nom].motif).evenements.map(e => Math.floor(e.pas / 16)))
      ];
      expect(mesures('doublureVille')).toEqual(mesures('leadVille'));
      expect(mesures('leadVille').length).toBeLessThan(8);
    }
  });
});

describe('l’accord 8 bits', () => {
  it('joue en fond sous le thème, et se tait en combat', () => {
    for (const t of Object.values(THEMES)) {
      for (const c of ['titre', 'ville', 'insertion', 'enigme', 'victoire'] as Couche[])
        expect(t.etats[c], `${t.id} ${c}`).toContain('puce');
      for (const c of ['combat', 'boss', 'defaite'] as Couche[]) expect(t.etats[c]).not.toContain('puce');
      expect(t.pistes.puce.timbre).toBe('puce');
    }
  });

  it('arpège tout l’accord de la mesure, accord par accord', () => {
    const { evenements: e } = analyser(THEMES['bas-tampon'].pistes.puce.motif);
    expect(e).toHaveLength(8);
    expect(e[0].sons.map(midi)).toEqual([57, 64, 67, 71]);
    expect(e[0].duree).toBe(16);
  });
});

describe('chaque niveau a sa musique', () => {
  /* Les intervalles d'une mélodie, indépendants de la tonalité : une simple transposition donnerait les mêmes. */
  const intervalles = (id: string) => {
    const n = analyser(THEMES[id].pistes.lead.motif).evenements.map(e => midi(e.sons[0]));
    return n.slice(1).map((x, i) => x - n[i]);
  };

  it('le menu, Petit-Octet et le District Insertion ne sont ni les mêmes ni des transpositions l’un de l’autre', () => {
    const ids = ['menu', 'bas-tampon', 'insertion'];
    for (const x of ids)
      for (const y of ids) if (x < y) expect(intervalles(x), `${x} / ${y}`).not.toEqual(intervalles(y));
    expect(new Set(ids.map(i => THEMES[i].bpm)).size).toBe(3);
  });

  it('chaque thème a sa progression d’accords', () => {
    const accords = (id: string) =>
      analyser(THEMES[id].pistes.pad.motif).evenements.map(e => e.sons.join('+'));
    expect(accords('bas-tampon')).not.toEqual(accords('insertion'));
    expect(accords('menu')).not.toEqual(accords('insertion'));
    expect(accords('menu')).not.toEqual(accords('bas-tampon'));
  });

  it('chaque personnage a son tempo et sa mélodie', () => {
    const themes = Object.values(PERSONNAGES);
    expect(new Set(themes.map(t => t.pistes.lead.motif)).size).toBe(themes.length);
    expect(new Set(themes.map(t => t.id)).size).toBe(themes.length);
  });
});

describe('thèmes et phrases', () => {
  it('chaque zone a son tempo ; une zone sans thème emprunte celui de Petit-Octet', () => {
    expect(THEMES['insertion'].bpm).not.toBe(THEMES['bas-tampon'].bpm);
    expect(themeDe('spire')).toBe(THEMES['bas-tampon']);
    expect(themeParId('perso:root')).toBe(PERSONNAGES.root);
    expect(themeParId('insertion')).toBe(THEMES.insertion);
  });

  it('les phrases sont lisibles et sonnent dans la tessiture', () => {
    for (const [nom, p] of Object.entries(JINGLES)) {
      const { evenements: e } = analyser(p.motif);
      expect(e.length, nom).toBeGreaterThan(0);
      for (const ev of e) for (const s of ev.sons) expect(midi(s), `${nom} : ${s}`).toBeGreaterThan(30);
      if (p.fond) analyser(p.fond);
    }
  });

  it('chaque locuteur du jeu a une signature, ou aucune', () => {
    expect(signatureDe('root-holo')).toBe('root');
    expect(signatureDe('glitch:echo')).toBe('glitch');
    expect(signatureDe('butin')).toBeNull();
    for (const q of ['root', 'katia', 'ping', 'puntatore', 'neko-holo', 'systeme']) {
      const s = signatureDe(q)!;
      expect(PERSONNAGES[s], q).toBeDefined();
    }
  });

  it('les bruitages ont des paramètres jouables', () => {
    for (const [id, bips] of Object.entries(SONS))
      for (const b of bips) {
        expect(b.d, id).toBeGreaterThan(0);
        expect(b.d + (b.apres || 0), id).toBeLessThan(1.5);
        if (b.forme !== 'bruit') expect(b.f, id).toBeGreaterThan(20);
      }
  });
});

describe('les transitions entre thèmes', () => {
  it('le tempo glisse de l’un à l’autre et arrive exactement', () => {
    for (const [de, vers] of [
      [92, 116],
      [140, 84],
      [100, 100]
    ]) {
      let bpm = de;
      const vus = [bpm];
      for (let r = GLISSE_PAS; r > 0; r--) {
        bpm = pasDeTempo(bpm, vers, r);
        vus.push(bpm);
      }

      expect(bpm).toBe(vers);
      /* Monotone : jamais d'aller-retour. */
      const sens = Math.sign(vers - de);
      for (let i = 1; i < vus.length; i++)
        expect(Math.sign(vus[i] - vus[i - 1]) * sens).toBeGreaterThanOrEqual(0);
    }
  });

  it('la glissade tient dans la durée de deux temps, le fondu dans un temps', () => {
    expect(FONDU_PAS).toBe(4);
    expect(GLISSE_PAS).toBe(2 * FONDU_PAS);
    expect(dureePas(120)).toBeCloseTo(0.125, 10);
  });

  it('l’écho est calé sur le tempo : une croche pointée, donc sur la grille des doubles-croches', () => {
    expect(delaiEcho(120)).toBeCloseTo(0.375, 10);
    for (const bpm of [84, 92, 100, 116, 124, 140]) {
      const pas = dureePas(bpm);
      expect(delaiEcho(bpm) / pas).toBeCloseTo(3, 10);
      expect(delaiEcho(bpm)).toBeLessThan(1);
    }
  });

  it('l’accord 8 bits défile sur la grille : un nombre entier de bips par double-croche, quel que soit le tempo', () => {
    for (const bpm of [84, 92, 100, 116, 124, 140]) {
      expect(dureePas(bpm) / bipPuce(dureePas(bpm))).toBeCloseTo(2, 10);
      /* Un accord de quatre notes boucle donc sur deux doubles-croches, et retombe sur chaque temps. */
      expect((4 * bipPuce(dureePas(bpm))) / dureePas(bpm)).toBeCloseTo(2, 10);
    }
  });

  it('le fondu garde une puissance constante : la somme des carrés vaut 1 à chaque instant', () => {
    const sort = courbeFondu(false),
      entre = courbeFondu(true);
    expect(sort[0]).toBeCloseTo(1, 10);
    expect(sort.at(-1)).toBeCloseTo(0, 10);
    expect(entre[0]).toBeCloseTo(0, 10);
    expect(entre.at(-1)).toBeCloseTo(1, 10);
    for (let i = 0; i < sort.length; i++) expect(sort[i] ** 2 + entre[i] ** 2).toBeCloseTo(1, 5);
  });
});

describe('etatMusical', () => {
  it('suit l’écran, le mode et le combat', () => {
    const c = (o: Partial<Instantane>) => etatMusical(jeu(o)).couche;
    expect(etatMusical({ ...VIDE, ecran: 'splash' }).couche).toBe('titre');
    expect(etatMusical({ ...VIDE, ecran: 'accueil' }).couche).toBe('titre');
    expect(etatMusical({ ...VIDE, ecran: 'menu' }).couche).toBe('menu');
    expect(etatMusical({ ...VIDE, ecran: 'menu', bilan: true }).couche).toBe('victoire');
    expect(c({})).toBe('ville');
    expect(c({ ins: true })).toBe('insertion');
    expect(c({ mode: 'enigme' })).toBe('enigme');
    expect(c({ mode: 'combat', combat: 'en-cours', combatId: 'echo' })).toBe('combat');
    expect(c({ mode: 'combat', combat: 'en-cours', combatId: 'boucle' })).toBe('boss');
    expect(c({ mode: 'combat', combat: 'victoire', combatId: 'boucle' })).toBe('victoire');
    expect(c({ mode: 'combat', combat: 'defaite' })).toBe('defaite');
    expect(c({ fin: true })).toBe('victoire');
  });

  it('le menu et l’accueil ont leur propre thème, différent de celui des niveaux', () => {
    for (const ecran of ['splash', 'accueil', 'menu'] as const)
      expect(etatMusical({ ...VIDE, ecran, zone: 'insertion' }).theme).toBe('menu');
    expect(etatMusical(jeu({ zone: 'insertion' })).theme).toBe('insertion');
    expect(etatMusical(jeu({ zone: 'bas-tampon' })).theme).toBe('bas-tampon');
    /* Le bilan d’une zone terminée reste sur la musique de la zone, en triomphe. */
    expect(etatMusical({ ...VIDE, ecran: 'menu', bilan: true, zone: 'insertion' }).theme).toBe('insertion');
  });

  it('pendant un dialogue, c’est le thème de qui parle ; il revient à la zone ensuite', () => {
    expect(etatMusical(jeu({ mode: 'dialogue', parle: 'root' })).theme).toBe('perso:root');
    expect(etatMusical(jeu({ mode: 'dialogue', parle: 'root-holo', zone: 'insertion' })).theme).toBe(
      'perso:root'
    );
    expect(etatMusical(jeu({ mode: 'dialogue', parle: 'puntatore-holo' })).theme).toBe('perso:puntatore');
    expect(etatMusical(jeu({ mode: 'dialogue', parle: 'glitch:echo' })).theme).toBe('perso:glitch');
    /* Une borne, un sas ou un terminal n'ont pas de thème : la zone continue. */
    expect(etatMusical(jeu({ mode: 'dialogue', parle: 'butin', zone: 'insertion' })).theme).toBe('insertion');
    expect(etatMusical(jeu({ mode: 'monde', zone: 'insertion' })).theme).toBe('insertion');
  });
});

describe('evenements', () => {
  const entre = (a: Partial<Instantane>, b: Partial<Instantane>) => evenements(jeu(a), jeu(b));

  it('marque les pas, les bonds et les refus', () => {
    expect(entre({ r: 1, c: 1 }, { r: 1, c: 2 })).toEqual(['son:pas']);
    expect(entre({ r: 1, c: 1 }, { r: 1, c: 6 })).toEqual(['son:bond']);
    expect(entre({ r: 1, c: 1 }, { r: 1, c: 1, ton: 'ko', msg: 'Un mur.' })).toEqual(['son:erreur']);
    expect(
      entre({ r: 1, c: 1, ton: 'ko', msg: 'Un mur.' }, { r: 1, c: 2, ton: 'ko', msg: 'Un mur.' })
    ).toEqual(['son:pas']);
  });

  it('marque le mode Insertion et les dalles', () => {
    expect(entre({}, { ins: true })).toEqual(['son:insEntree']);
    expect(entre({ ins: true }, {})).toEqual(['son:insSortie']);
    expect(entre({ ins: true, dalles: 1 }, { ins: true, dalles: 2, c: 3 })).toEqual(['son:dalle']);
  });

  it('marque le combat de l’alerte à l’issue', () => {
    expect(entre({}, { mode: 'combat', combat: 'en-cours' })).toEqual(['son:alerte']);
    expect(
      entre({ mode: 'combat', combat: 'en-cours' }, { mode: 'combat', combat: 'en-cours', combatFrappes: 1 })
    ).toEqual(['son:frappe']);
    expect(entre({ mode: 'combat', combat: 'en-cours' }, { mode: 'combat', combat: 'victoire' })).toEqual([
      'jingle:victoire'
    ]);
    expect(entre({ mode: 'combat', combat: 'en-cours' }, { mode: 'combat', combat: 'defaite' })).toEqual([
      'jingle:defaite'
    ]);
    expect(entre({ mode: 'combat', combat: 'en-cours' }, { mode: 'combat', combat: 'fuite' })).toEqual([
      'son:fuite'
    ]);
  });

  it('marque les dialogues, les niveaux, les routines apprises et la fin de zone', () => {
    /* Le dialogue ne déclenche plus de phrase : c’est le thème du personnage qui joue (voir etatMusical). */
    expect(entre({}, { mode: 'dialogue', parle: 'root' })).toEqual([]);
    expect(entre({}, { niv: 1 })).toEqual(['son:niveau']);
    expect(entre({}, { caps: 1 })).toEqual(['son:cle']);
    expect(entre({}, { fin: true })).toEqual(['jingle:zoneFinie']);
  });

  it('marque les menus et le début de zone', () => {
    const accueil = (indice: number): Instantane => ({ ...VIDE, ecran: 'accueil', indice });
    expect(evenements(accueil(0), accueil(1))).toEqual(['son:menu']);
    expect(evenements({ ...VIDE, ecran: 'splash' }, accueil(0))).toEqual(['son:choix']);
    expect(evenements(accueil(0), jeu())).toEqual(['jingle:zoneDebut']);
    expect(evenements({ ...VIDE, ecran: 'menu' }, jeu())).toEqual(['son:retour']);
    expect(evenements({ ...VIDE, ecran: 'menu' }, jeu({ zone: 'insertion' }))).toEqual(['jingle:zoneDebut']);
    expect(entre({ frappes: 40 }, { frappes: 0 })).toEqual(['jingle:zoneDebut']);
  });

  it('ne dit rien quand rien ne change', () => {
    expect(entre({}, {})).toEqual([]);
  });
});
