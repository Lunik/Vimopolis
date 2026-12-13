/* Les bruitages, en données : chacun est une petite liste de bips (forme, hauteur, glissando, durée, bruit),
   jouée par une seule voix (sfx.ts). Même idée que ZzFX ou jsfxr : on règle des paramètres, pas du code. */

export interface Bip {
  /** Forme d’onde, ou « bruit ». */
  forme: 'sine' | 'square' | 'sawtooth' | 'triangle' | 'bruit';
  /** Hauteur de départ en Hz et rapport d’arrivée (2 = une octave plus haut). */
  f: number;
  vers?: number;
  /** Durée en secondes. */
  d: number;
  vol?: number;
  /** Retard par rapport au début du bruitage. */
  apres?: number;
  /** Filtre passe-bas ou passe-bande du bruit, en Hz. */
  filtre?: number;
  echo?: number;
}

export type IdSon =
  | 'pas'
  | 'bond'
  | 'mur'
  | 'erreur'
  | 'dalle'
  | 'insEntree'
  | 'insSortie'
  | 'commande'
  | 'eclat'
  | 'plouf'
  | 'coup'
  | 'morsure'
  | 'fuite'
  | 'menu'
  | 'choix'
  | 'retour'
  | 'replique'
  | 'cle'
  | 'niveau'
  | 'etoile'
  | 'etoileOr'
  | 'alerte'
  | 'frappe'
  | 'touche';

const bip = (f: number, d: number, o: Partial<Bip> = {}): Bip => ({ forme: 'square', f, d, ...o });

export const SONS: Record<IdSon, Bip[]> = {
  pas: [bip(180, 0.05, { forme: 'triangle', vers: 0.7, vol: 0.35 })],
  bond: [
    bip(300, 0.16, { forme: 'sawtooth', vers: 3, vol: 0.3 }),
    bip(900, 0.08, { vers: 1.5, apres: 0.1, vol: 0.2 })
  ],
  mur: [bip(110, 0.12, { forme: 'sawtooth', vers: 0.5, vol: 0.4 })],
  erreur: [bip(220, 0.09, { vers: 0.8, vol: 0.4 }), bip(165, 0.14, { vers: 0.8, apres: 0.09, vol: 0.4 })],
  dalle: [bip(520, 0.05, { forme: 'triangle', vol: 0.4 })],
  insEntree: [
    bip(330, 0.22, { forme: 'sawtooth', vers: 2, vol: 0.3, echo: 0.3 }),
    bip(660, 0.18, { apres: 0.1, vol: 0.2 })
  ],
  insSortie: [bip(660, 0.22, { forme: 'sawtooth', vers: 0.5, vol: 0.3, echo: 0.3 })],
  commande: [bip(1200, 0.04, { vol: 0.25 })],
  eclat: [
    { forme: 'bruit', f: 0, d: 0.3, filtre: 3000, vol: 0.5 },
    bip(900, 0.25, { forme: 'sawtooth', vers: 0.15, vol: 0.3 })
  ],
  plouf: [bip(500, 0.3, { forme: 'sine', vers: 0.2, vol: 0.45, echo: 0.3 })],
  coup: [
    { forme: 'bruit', f: 0, d: 0.12, filtre: 2200, vol: 0.5 },
    bip(160, 0.14, { forme: 'triangle', vers: 0.4, vol: 0.6 })
  ],
  morsure: [
    { forme: 'bruit', f: 0, d: 0.28, filtre: 900, vol: 0.55 },
    bip(120, 0.3, { forme: 'sawtooth', vers: 0.35, vol: 0.5 })
  ],
  fuite: [bip(700, 0.25, { forme: 'sawtooth', vers: 0.3, vol: 0.3 })],
  menu: [bip(660, 0.04, { forme: 'triangle', vol: 0.3 })],
  choix: [bip(660, 0.06, { vol: 0.3 }), bip(990, 0.1, { apres: 0.06, vol: 0.3 })],
  retour: [bip(660, 0.06, { vol: 0.25 }), bip(440, 0.1, { apres: 0.06, vol: 0.25 })],
  replique: [bip(440, 0.03, { forme: 'square', vol: 0.12 })],
  cle: [
    bip(660, 0.08, { vol: 0.3, echo: 0.3 }),
    bip(880, 0.08, { apres: 0.08, vol: 0.3, echo: 0.3 }),
    bip(1320, 0.18, { apres: 0.16, vol: 0.3, echo: 0.3 })
  ],
  niveau: [
    bip(523, 0.1, { vol: 0.3 }),
    bip(659, 0.1, { apres: 0.1, vol: 0.3 }),
    bip(784, 0.1, { apres: 0.2, vol: 0.3 }),
    bip(1047, 0.3, { apres: 0.3, vol: 0.3, echo: 0.3 })
  ],
  etoile: [
    bip(1320, 0.3, { forme: 'sine', vol: 0.4, echo: 0.4 }),
    bip(1760, 0.4, { forme: 'sine', apres: 0.12, vol: 0.3, echo: 0.4 })
  ],
  etoileOr: [
    bip(1047, 0.2, { forme: 'sine', vol: 0.4, echo: 0.4 }),
    bip(1568, 0.2, { forme: 'sine', apres: 0.1, vol: 0.4, echo: 0.4 }),
    bip(2093, 0.5, { forme: 'sine', apres: 0.2, vol: 0.4, echo: 0.5 })
  ],
  alerte: [
    bip(220, 0.12, { forme: 'sawtooth', vol: 0.4 }),
    bip(233, 0.12, { forme: 'sawtooth', apres: 0.14, vol: 0.4 }),
    bip(165, 0.3, { forme: 'sawtooth', apres: 0.28, vol: 0.4 })
  ],
  frappe: [bip(900, 0.025, { forme: 'triangle', vol: 0.18 })],
  touche: [bip(500, 0.02, { forme: 'triangle', vol: 0.15 })]
};
