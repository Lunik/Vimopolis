/* Les types du moteur.
   Tout l’état d’une partie tient dans un seul objet mutable, JEU (voir etat.ts) :
   les solveurs des tests le clonent et le restaurent pour explorer toutes les routes. */
import type { Vim } from './vim/Vim';

/** Une position sur une grille : [ligne, colonne]. */
export type Position = [number, number];

/** Ce que fait le joueur : il se promène, lit un dialogue, combat un glitch ou passe le Simulateur de bond. */
export type Mode = 'monde' | 'dialogue' | 'combat' | 'enigme';

/** Couleur d’un message : réussite, erreur, ou mode Insertion. */
export type Ton = '' | 'ok' | 'ko' | 'ins';

/** Les textes marquent les touches entre accolades : « tapez {x} ». */
export type Texte = string;

export interface Dialogue {
  /** Le nom affiché, dans la langue du moment où le dialogue s’ouvre. */
  nom: string;
  /** Qui parle : un identifiant de jeu.locuteurs, ou « glitch:<combat> ». */
  qui: string;
  lignes: Texte[];
  /** Index de la réplique affichée. */
  i: number;
  /** Ce qui se passe une fois la dernière réplique lue. */
  ensuite: (() => void) | null;
}

/** Un allié posé sur la carte. Le genre dit quel personnage dessiner. */
export interface Pnj {
  id: string;
  /** Qui parle quand on lui parle (jeu.locuteurs). */
  qui: string;
  r: number;
  c: number;
  genre: string;
}

/** Un glitch posé sur la carte : marcher dessus lance son combat. */
export interface GlitchSurCarte {
  id: string;
  r: number;
  c: number;
}

/** Un combat : le texte corrompu (src) à réparer en texte sain (tgt). */
export interface DefCombat {
  nom: string;
  src: string;
  tgt: string;
  /** Objectif de frappes : au-delà, le glitch commence à mordre. */
  par: number;
  xp: number;
  lecon: Texte;
}

export interface Combat {
  id: string;
  def: DefCombat;
  /** L’éditeur Vim où le joueur répare le texte. */
  vim: Vim;
  frappes: number;
  /** Ligne de commande en cours de saisie (« :q! »), ou null. */
  cmd: string | null;
  fini: null | 'victoire' | 'defaite' | 'fuite';
  msg: Texte;
  ton: Ton;
  /** Corruption de départ : distance entre le texte corrompu et le texte sain. */
  fautes0: number;
}

/** Le Simulateur de bond : un curseur qui saute de plateforme en plateforme. */
export interface Enigme {
  r: number;
  c: number;
  /** Colonne visée par {j} et {k}, comme dans Vim. */
  want: number;
  /** Compte en cours de saisie (« 3 » avant « w »). */
  pend: string;
  coups: number;
  plongeons: number;
  /** Clés déjà ramassées (index dans SIMULATEUR_CLES). */
  perles: Set<number>;
  fini: boolean;
  cmd: string | null;
  msg: Texte;
  ton: Ton;
}

/** Une dalle posée en mode Insertion ; depuis : où était Cursy avant, pour {Effacer}. */
export interface Dalle {
  r: number;
  c: number;
  depuis: Position;
}

/** Le mode Insertion dans la ville : Cursy écrit une passerelle, lettre après lettre. */
export interface Insertion {
  /** +1 vers l’est, -1 vers l’ouest. */
  sens: number;
  pile: Dalle[];
  /** Les lettres écrites depuis l’entrée en Insertion. */
  txt: string;
  /** Au Quartier Visuel, l’insertion en bloc ({Ctrl}{v} puis {I} ou {A}) : chaque lettre s’écrit
      sur toutes les lignes vides du bloc, des rangées r1 à r2, à partir de la colonne c. */
  bloc?: { r1: number; r2: number; c: number };
}

/** Le genre d’une sélection : {v} case par case, {V} des rangées entières, {Ctrl}{v} un rectangle. */
export type GenreVisuel = 'v' | 'V' | 'b';

/** Le mode Visuel dans la ville : l’ancre reste sous Cursy, la tête de sélection survole tout. */
export interface VisuelVille {
  genre: GenreVisuel;
  /** L’ancre. */
  ar: number;
  ac: number;
  /** La tête de sélection. */
  r: number;
  c: number;
}

/** Un cadre en pointillés de la Famiglia : il endort un glitch tant qu’on ne l’a pas sélectionné
    exactement, avec le bon genre, puis brisé avec {d}. */
export interface Cadre {
  id: string;
  genre: GenreVisuel;
  /** Le rectangle du cadre, coins compris. */
  r1: number;
  c1: number;
  r2: number;
  c2: number;
  /** Le glitch qu’il endort. */
  garde: string;
}

/** Une rangée décalée : de la colonne c1 à c2 (comprises), {<} la ramène vers l’ouest
    en retirant ses cases vides de tête, {>} la pousse vers l’est. */
export interface Rangee {
  r: number;
  c1: number;
  c2: number;
}

/** Ce que retient le registre de la ville : une caisse (« = »), une dalle CLIC (« C ») ou une dalle écrite (« L »),
    avec sa lettre. */
export interface CaseCopiee {
  t: string;
  ch: string;
}

/** Un opérateur tapé ({d}, {c}, {y}) qui attend son mouvement, avec le compte tapé avant lui. */
export interface OperateurEnAttente {
  k: string;
  n: string;
}

/** Une zone de Vimopolis, telle que la liste le menu. */
export interface Zone {
  id: string;
  nom: string;
  notions: Texte;
  /** L’étoile d’or s’obtient en finissant la zone en seuil frappes ou moins (ce n’est pas forcément le minimum). */
  seuil?: number;
  /** Borne basse prouvée du nombre de frappes : un record plus bas est impossible (contrôle des codes). */
  plancher?: number;
  jouable?: boolean;
}

/** Le bilan d’une zone terminée. enregistre : la sauvegarde l’a déjà pris en compte. */
export interface Resultat {
  zone: string;
  frappes: number;
  seuil: number;
  or: boolean;
  enregistre?: boolean;
}

/** Tout l’état d’une partie. */
export interface Jeu {
  /** Identifiant de la zone en cours. */
  zone: string;
  /** La carte, case par case (voir les codes de cases dans ville/carte.ts). */
  M: string[][];
  /** Les lettres des passerelles écrites, par « ligne,colonne ». */
  lettres: Record<string, string>;
  /** Position de Cursy : ligne r, colonne c. */
  r: number;
  c: number;
  /** Dernière direction prise, [dl, dc] : sert à reculer après une fuite. */
  dir: number[];
  mode: Mode;
  /** Compte en cours de saisie, comme « 6 » avant « l ». */
  pend: string;

  niv: number;
  xp: number;
  /** Intégrité : les points de vie de Cursy. */
  pvMax: number;
  pv: number;
  /** Frappes de la zone : c’est ce que mesurent les étoiles. */
  frappes: number;
  defaites: number;
  resultat: Resultat | null;

  /** Case par laquelle Cursy est entré sur un bloc corrompu : seule sortie possible. */
  entree: number[] | null;
  /** Les comptes ({4j}) sont-ils installés ? */
  chiffres: boolean;
  /** Routines installées : « x », « w », « ia », « AI », « o », « rel », « comptes »,
      puis au Marché « d » (avec {0} et {$}), « . », « y » (avec {p}), « P » et « c ». */
  cap: Set<string>;
  /** Glitchs encore en vie, par identifiant. */
  vivants: Record<string, boolean>;
  /** Ce qui a déjà été vu ou dit (alliés rencontrés, scènes jouées). */
  vus: Set<string>;
  /** Où en est chaque allié dans ses répliques tournantes. */
  bavard: Record<string, number>;

  ins: Insertion | null;
  /** L’opérateur en attente de son mouvement ({d}, {c}, {y}), ou null. */
  op: OperateurEnAttente | null;
  /** Le registre de la ville : ce que {d}, {c}, {x} et {y} ont pris, et que {p} pose. */
  reg: CaseCopiee[];
  /** Au Quartier Visuel, un registre pris en bloc : ses cases forment h rangées de w cases. */
  regBloc?: { h: number; w: number } | null;
  /** Le mode Visuel dans la ville, ou null. */
  vis?: VisuelVille | null;
  /** Les coffres de la ville (Coffres des Registres) : les registres a à z, et le 0, que seule une copie sans nom remplit. */
  regs?: Record<string, CaseCopiee[]>;
  /** Le coffre demandé par {"} : « ? » tant que son nom n'est pas tapé, puis la lettre, {0} ou {_}. null hors d'une commande. */
  nomReg?: string | null;
  /** Ce que {y} a copié en dernier : si un {d} l’a écrasé dans le registre, le {p} suivant le dit. */
  copie: CaseCopiee[] | null;
  /** Les touches du dernier changement, que {.} rejoue. */
  dernier: string[] | null;
  /** Les touches de la commande en cours de frappe. */
  saisie: string[];
  dlg: Dialogue | null;
  combat: Combat | null;
  enig: Enigme | null;
  /** Zone terminée. */
  fin: boolean;
  /** Meilleur score au Simulateur, de 0 à 3 étoiles. */
  etoiles: number;
  /** Le message du journal, sous l’écran. */
  msg: Texte;
  ton: Ton;
}

/** Les effets visuels que l’affichage branche sur le moteur ; par défaut, ils ne font rien. */
export interface Effets {
  /** Affiche la commande tapée au-dessus de la case. */
  label(txt: string, r: number, c: number, enig?: boolean): void;
  eclat(r: number, c: number): void;
  plouf(r: number, c: number, enig?: boolean): void;
  morsure(): void;
  coup(): void;
}

/** Tout ce qui distingue une zone d’une autre. Une nouvelle zone ajoute une entrée à REGLES. */
export interface RegleZone {
  /** Remet la zone à zéro et lance son introduction. */
  reset(): void;
  pnj: Pnj[];
  glitchs: GlitchSurCarte[];
  depart: { r: number; c: number };
  dirDepart: number[];
  quete(): Texte;
  /** Indice propre à la zone, prioritaire sur l’indice général ; null si aucun. */
  indice: (() => Texte) | null;
  /** Le mode Insertion est-il possible dans la ville ? */
  insertion: boolean;
  /** Les opérateurs ({d}, {c}, {y}, {p}, {.}, {0}, {$}) existent-ils dans la ville ? */
  operateurs?: boolean;
  /** Le mode Visuel ({v}, {V}, {Ctrl}{v}) existe-t-il dans la ville ? */
  visuel?: boolean;
  /** Les registres nommés ({"}{a}, {"}{0}, {"}{_}) existent-ils dans la ville ? */
  registres?: boolean;
  /** Les cadres de la Famiglia, à briser par une sélection exacte. */
  cadres?: Cadre[];
  /** Les rangées décalées, que {<} et {>} déplacent. */
  rangees?: Rangee[];
  /** Pourquoi le pan d’immeuble ne se découpe pas encore (un message), ou null s’il se découpe. */
  panRetenu?: () => string | null;
  /** Ce que fait {K} sur chaque case active (borne, accès, porte…). */
  acces: Record<string, () => void>;
  parler(p: Pnj, deja: boolean): void;
  rencontre(id: string): void;
  victoire(id: string): void;
  defaite(): void;

  /* Pour l’affichage */
  lieu(): string;
  sasFerme(): boolean;
  /** Où dessiner le logo de la tour, en cases. */
  logo: [number, number];
  /** Case du relais à mettre en valeur, s’il y en a un. */
  relais: Position | null;
  /** Conseil du bilan pour viser l’étoile d’or. */
  conseil: Texte;
  /** Phrase du bilan sur la zone suivante. */
  suite: Texte;
}
