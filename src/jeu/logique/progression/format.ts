/* Le format du code de progression, version 1 : CRSR-XXXX-… en base 32 de Crockford.
   Contenu, 152 bits : version (4) · record de chaque zone (6 × 10, 0 = pas terminée) · zones terminées (16)
   · frappes cumulées (24) · défaites (16) · succès (32). Les étoiles ne sont pas stockées : elles se déduisent
   du record et du minimum de la zone. Suivent un sel de 16 bits, en clair, puis une signature de 32 bits ;
   données et signature sont brouillées par un flux tiré du sel. */

export const VERSION_CODE = 1;
export const NB_ZONES_CODE = 6;
/* Aucun succès n’existe encore : tout bit de succès rend un code invalide. */
export const SUCCES_CONNUS = 0;

export const LIMITES = { record: 1023, terminees: 0xffff, frappes: 0xffffff, defaites: 0xffff };
