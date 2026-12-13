/* La mission en cours au Marché des Opérateurs, ses indices, et le nom des lieux. */

import { JEU } from '../../etat';
import { estVide } from '../../ville/insertion';
import { BORDS_DES_COUPURES, TRONCON, coupureComblee } from './carte';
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
  if (!JEU.cap.has('y')) return texte(Q + 'root');
  if (!coupureComblee('criee')) return texte(Q + 'criee');
  if (!JEU.cap.has('.')) return texte(Q + 'ping');
  if (reste(8, '=') || reste(6, '=')) return texte(Q + 'etals');
  if (JEU.vivants.o2) return texte(Q + 'usurpateur');
  if (!coupureComblee('haute')) return texte(Q + 'haute');
  if (reste(2, 'C') || reste(2, ' ')) return texte(Q + 'clic');
  if (JEU.vivants.o3) return texte(Q + 'botnet');
  if (JEU.vivants.repetiteur) return texte(Q + 'repetiteur');
  return texte(Q + 'monteCharge');
}

export function indiceMarcheOperateurs() {
  if (JEU.ins) return '';
  const r = JEU.r,
    c = JEU.c,
    t = JEU.M[r][c];
  if (t === 'B') return texte(I + 'panneau');
  if (t === '=') return JEU.cap.has('d') ? texte(I + 'caisse') : texte(I + 'caisseSansD');
  if (t === 'C') return JEU.cap.has('c') ? texte(I + 'clic') : texte(I + 'clicSansC');
  if (t === 'L' && r === TRONCON.r && c === TRONCON.c && !coupureComblee('criee') && JEU.cap.has('y'))
    return texte(I + 'troncon');
  /* Au bord d’une coupure : la faille ne s’écrit pas, elle se comble avec une dalle écrite. */
  if (BORDS_DES_COUPURES.includes(r + ',' + c)) {
    const est = JEU.M[r][c + 1] === 'V',
      ecrite = JEU.reg.some(x => x.t === 'L');
    if (est || JEU.M[r][c - 1] === 'V')
      return texte(
        I + (est ? 'failleEst' : 'failleOuest') + (ecrite && JEU.cap.has(est ? 'y' : 'P') ? 'Registre' : '')
      );
  }
  if (estVide(r, c + 1))
    return JEU.reg.length && JEU.cap.has('y') ? texte(I + 'videEstRegistre') : texte(I + 'videEst');
  if (estVide(r, c - 1))
    return JEU.reg.length && JEU.cap.has('P') ? texte(I + 'videOuestRegistre') : texte(I + 'videOuest');
  if (JEU.M[r][c + 1] === '=' && JEU.cap.has('d')) return texte(I + 'caissesEst');
  if (JEU.M[r][c - 1] === '=' && JEU.cap.has('d')) return texte(I + 'caissesOuest');
  return '';
}

export function lieuMarcheOperateurs() {
  const r = JEU.r,
    c = JEU.c,
    lieu = (k: string) => texte(L + k);
  if (r <= 4 && c >= 20) return lieu('halle');
  if (r === 2 && c >= 10) return lieu('clic');
  if (r <= 6 && c <= 9) return lieu('belvedere');
  if (r === 6 && c <= 16) return lieu('haute');
  if (r <= 8 && c >= 17) return lieu('etals');
  if (r >= 11 && c <= 4) return lieu('ascenseur');
  if (r >= 11 && c <= 13) return lieu('caisses');
  if (r >= 11) return lieu('serre');
  if (c >= 18) return lieu('rive');
  if (c >= 14) return lieu('passerelle');
  return lieu('criee');
}
