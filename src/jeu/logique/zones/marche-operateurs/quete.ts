/* La mission en cours au Marché des Opérateurs, ses indices, et le nom des lieux. */

import { JEU } from '../../etat';
import { estVide } from '../../ville/insertion';
import { coupureComblee } from './carte';
import { texte } from '../../i18n';

const Q = 'jeu.zones.marcheOperateurs.quete.queteMarcheOperateurs.';
const I = 'jeu.zones.marcheOperateurs.quete.indiceMarcheOperateurs.';
const L = 'jeu.zones.marcheOperateurs.quete.lieuMarcheOperateurs.';

const reste = (r: number, t: string) => JEU.M[r].includes(t);

export function queteMarcheOperateurs() {
  if (JEU.fin) return texte(Q + 'fin');
  if (JEU.ins) return texte(Q + 'insertion');
  if (JEU.op) return texte(Q + 'operateur');
  if (!JEU.cap.has('d')) return texte(Q + 'katia');
  if (reste(12, '=')) return texte(Q + 'caisses');
  if (JEU.vivants.o1) return texte(Q + 'swap');
  if (!JEU.cap.has('.')) return texte(Q + 'ping');
  if (reste(10, '=')) return texte(Q + 'etals');
  if (!JEU.cap.has('y')) return texte(Q + 'root');
  if (!coupureComblee('criee')) return texte(Q + 'criee');
  if (JEU.vivants.o2) return texte(Q + 'usurpateur');
  if (!coupureComblee('haute')) return texte(Q + 'haute');
  if (reste(4, 'C') || reste(4, ' ')) return texte(Q + 'clic');
  if (JEU.vivants.o3) return texte(Q + 'botnet');
  if (JEU.vivants.repetiteur) return texte(Q + 'repetiteur');
  return texte(Q + 'monteCharge');
}

export function indiceMarcheOperateurs() {
  if (JEU.ins) return '';
  const r = JEU.r,
    c = JEU.c,
    t = JEU.M[r][c];
  if (t === '=') return JEU.cap.has('d') ? texte(I + 'caisse') : texte(I + 'caisseSansD');
  if (t === 'C') return JEU.cap.has('c') ? texte(I + 'clic') : texte(I + 'clicSansC');
  if (t === 'L' && r === 8 && c === 2 && !coupureComblee('criee') && JEU.cap.has('y'))
    return texte(I + 'troncon');
  if (estVide(r, c + 1))
    return JEU.reg.length && JEU.cap.has('y') ? texte(I + 'videEstRegistre') : texte(I + 'videEst');
  if (estVide(r, c - 1))
    return JEU.reg.length && JEU.cap.has('P') ? texte(I + 'videOuestRegistre') : texte(I + 'videOuest');
  if (JEU.M[r][c + 1] === '=' && JEU.cap.has('d')) return texte(I + 'caissesEst');
  if (JEU.M[r][c - 1] === '=' && JEU.cap.has('d')) return texte(I + 'caissesOuest');
  return '';
}

export function lieuMarcheOperateurs() {
  if (JEU.r >= 11) return texte(L + 'caisses');
  if (JEU.r >= 9) return texte(L + 'serre');
  if (JEU.r >= 7) return texte(L + 'criee');
  if (JEU.r >= 5) return texte(L + 'passerelle');
  return JEU.c >= 19 ? texte(L + 'halle') : texte(L + 'clic');
}
