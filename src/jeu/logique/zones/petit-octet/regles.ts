/* Les règles de Petit-Octet, telles que le reste du moteur les consulte (voir RegleZone). */

import type { RegleZone } from '../../types';
import { JEU } from '../../etat';
import { ACCES_PETIT_OCTET } from './acces';
import { ALLIES_PETIT_OCTET, DEPART_PETIT_OCTET, GLITCHS_PETIT_OCTET } from './carte';
import { demarrerPetitOctet } from './introduction';
import { parlerAKatia } from './katia';
import { parlerAPing } from './ping';
import { lieuPetitOctet, quetePetitOctet } from './quete';
import { defaitePetitOctet, rencontrePetitOctet, victoirePetitOctet } from './rencontres';
import { parlerARoot } from './root';

export const REGLES_PETIT_OCTET: RegleZone = {
  reset: demarrerPetitOctet,
  pnj: ALLIES_PETIT_OCTET,
  glitchs: GLITCHS_PETIT_OCTET,
  depart: DEPART_PETIT_OCTET,
  dirDepart: [-1, 0],
  quete: quetePetitOctet,
  indice: null,
  insertion: false,
  acces: ACCES_PETIT_OCTET,
  parler: (p, deja) => ({ doyenne: parlerARoot, forge: parlerAKatia, passeur: parlerAPing })[p.id]?.(p, deja),
  rencontre: rencontrePetitOctet,
  victoire: victoirePetitOctet,
  defaite: defaitePetitOctet,
  lieu: lieuPetitOctet,
  sasFerme: () => JEU.vivants.c2,
  logo: [20.95, 1.15],
  relais: [7, 16],
  conseil: 'Comptes, bonds, {f} : tout est permis.',
  suite: 'La zone suivante, le District Insertion, est ouverte.'
};
