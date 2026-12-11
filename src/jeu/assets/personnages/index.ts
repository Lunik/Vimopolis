/* La troupe de Vimopolis : chaque personnage est un seul dessin, à deux échelles
   (portrait de dialogue et sprite de carte), avec sa fiche pour la planche de personnages. */

import type { Perso } from './types';
import { CURSY } from './cursy';
import { GLITCHS } from './glitchs';
import { KATIA } from './katia';
import { NEKO } from './neko';
import { PING } from './ping';
import { PUNTATORE } from './puntatore';
import { ROOT } from './root';
import { SYSTEME } from './systeme';

export const PERSOS: Record<string, Perso> = {
  cursy: CURSY,
  root: ROOT,
  kea: KATIA,
  ping: PING,
  puntatore: PUNTATORE,
  neko: NEKO,
  glitchs: GLITCHS,
  systeme: SYSTEME
};

export type { Perso } from './types';
