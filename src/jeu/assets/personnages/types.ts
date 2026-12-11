/* Fiche et dessin d’un personnage. c : sa couleur de rôle ; expr : son expression par défaut ;
   ligne : sa réplique d’exemple sur la planche. */
export interface Perso {
  nom: string;
  c: string;
  expr: string;
  forme?: string;
  role?: string;
  essence?: string;
  signes?: [string, string][];
  palette?: [string, string][];
  ligne?: string;
  dessin(e?: string): void;
}
