/* Le dessin d’un personnage. c : sa couleur de rôle ; expr : son expression par défaut ;
   palette : ses couleurs, montrées sur la planche. Les textes de sa fiche (nom, rôle, signes, réplique)
   sont dans les fichiers de textes, sous personnages.fiches.<id>. */
export interface Perso {
  c: string;
  expr: string;
  palette?: string[];
  dessin(e?: string): void;
}
