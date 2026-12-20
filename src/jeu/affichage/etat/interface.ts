/* L’état de l’interface autour du moteur : écran d’accueil, menu des zones, sauvegarde,
   clavier virtuel, défilement du dialogue. Comme le moteur, c’est un état mutable :
   chaque changement appelle notifier() (voir abonnement.ts). */

export type VueAccueil = 'splash' | 'menu' | 'code' | null;

export interface Bilan {
  zone: string;
  frappes: number;
  seuil: number;
  or: boolean;
  record: boolean;
  ancien: number | null;
  orNeuf: boolean;
}

export const UI = {
  accueil: { vue: 'splash' as VueAccueil, i: 0, msg: '', ton: '' },
  /* depart : sélection ouverte au lancement, sans zone en cours ; suite : index de la zone à enchaîner après le bilan ;
     sauve : le sous-menu Sauvegarde remplace la liste des zones. */
  menu: {
    ouvert: false,
    i: 0,
    bilan: null as Bilan | null,
    depart: false,
    suite: null as number | null,
    sauve: false
  },
  sauve: { msg: '', ton: '', code: '' },
  clavier: {
    ouvert: false,
    majuscule: false,
    /* Ctrl armé : la touche suivante part avec Ctrl ({Ctrl}{v} au Quartier Visuel). */
    ctrl: false,
    neuves: [] as string[],
    neuf: 0,
    connues: null as Set<string> | null,
    eclair: 0
  },
  dlg: { cle: '', t0: 0 },
  /* Le plein écran : l’écran du jeu et le clavier virtuel occupent toute la fenêtre, sans défilement. */
  pleinEcran: false
};

/* Les composants branchent ici ce qui touche au DOM (focus). */
export const FOCUS = { ecran: () => {}, exporter: () => {}, saisieAccueil: () => {} };
