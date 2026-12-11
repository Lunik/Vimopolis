/* La mission en cours au District Insertion, ses indices sur les lignes vides, et le nom des lieux. */

import { JEU } from '../../etat';
import { estVide } from '../../ville/insertion';
import { passerelleEcrite } from './carte';

export function queteDistrictInsertion() {
  if (JEU.fin) return 'Chapitre 2 terminé. Prochain quartier : le Marché des Opérateurs.';
  if (JEU.ins) return 'Mode Insertion : écrivez, puis {Échap}';
  if (!JEU.cap.has('ia')) return 'Retrouver la camarade Katia, sur le quai ({K})';
  if (!passerelleEcrite('quai'))
    return 'Écrire une passerelle vers l’est : au bord, {a}, trois lettres, {Échap}';
  if (JEU.vivants.i1) return 'Déboguer le glitch lacune';
  if (!JEU.vus.has('ping2')) return 'Rejoindre Ping, au nord';
  if (!passerelleEcrite('ping')) return 'Écrire la passerelle au bout de la rue ({A})';
  if (JEU.M[6][24] === 'o') return 'Désintégrer le bloc corrompu, au nord ({x})';
  if (JEU.vivants.i2) return 'Franchir le flux ({b}) et déboguer le glitch tronqueur';
  if (!passerelleEcrite('place')) return 'Rejoindre la place à l’ouest ({I})';
  if (!JEU.cap.has('o')) return 'Lire le terminal de Root, sur la place ({K})';
  if (!passerelleEcrite('taniere')) return 'Ouvrir une ligne vers la tanière de la Boucle ({o})';
  if (JEU.vivants.boucle) return 'Déboguer la Boucle infinie';
  return 'Prendre l’ascenseur de la Famiglia';
}

export function indiceDistrictInsertion() {
  if (JEU.ins) return '';
  const r = JEU.r,
    c = JEU.c;
  if (estVide(r, c + 1))
    return JEU.cap.has('ia')
      ? 'Une ligne vide à l’est : {a} pour l’écrire.'
      : 'Une ligne vide à l’est. Katia, sur le quai, sait comment l’écrire.';
  if (estVide(r, c - 1))
    return JEU.cap.has('ia') ? 'Une ligne vide à l’ouest : {i} pour l’écrire.' : 'Une ligne vide à l’ouest.';
  if (estVide(r + 1, c))
    return JEU.cap.has('o')
      ? 'Le vide, juste en dessous : {o} ouvre une ligne.'
      : 'Le vide, juste en dessous. Aucune rue ne descend.';
  return '';
}

export function lieuDistrictInsertion() {
  if (JEU.r >= 10) return 'District Insertion · le quai';
  if (JEU.r >= 8) return 'Rue des farmeurs';
  if (JEU.r === 7) return JEU.c >= 9 ? 'Tanière de la Boucle' : 'Ligne ouverte';
  return JEU.c <= 5 ? 'Place du Terminal' : 'Rue Haute';
}
