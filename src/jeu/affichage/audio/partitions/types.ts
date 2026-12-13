/* Les types des partitions : une piste est une voix qui rejoue sa partition en boucle ;
   un thème règle le tempo et dit quelles pistes jouent dans chaque état du jeu. */
export type Timbre = 'basse' | 'pad' | 'arp' | 'lead' | 'pluck' | 'cloche' | 'cuivre' | 'sinus' | 'puce';

/* L’état musical du jeu, du plus calme au plus tendu. silence : rien ne joue. */
export type Couche =
  | 'silence'
  | 'titre'
  | 'menu'
  | 'ville'
  | 'insertion'
  | 'enigme'
  | 'combat'
  | 'boss'
  | 'victoire'
  | 'defaite';

export interface Piste {
  timbre: Timbre | 'batterie';
  /* Toute la boucle, en mesures de 16 pas. */
  motif: string;
  vol: number;
  echo?: number;
  reverbe?: number;
}

export interface Theme {
  id: string;
  bpm: number;
  pistes: Record<string, Piste>;
  /* Les pistes qui jouent dans chaque état. */
  etats: Record<Couche, string[]>;
}

/* Un motif court joué une fois : signature d’un personnage, fanfare, jingle. */
export interface Phrase {
  timbre: Timbre;
  bpm: number;
  motif: string;
  vol: number;
  echo?: number;
  reverbe?: number;
  /* Accompagnement optionnel : un accord tenu sous la phrase. */
  fond?: string;
}
