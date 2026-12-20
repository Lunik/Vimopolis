/* La mission en cours aux Coffres des Registres, ses indices, et le nom des lieux. */

import { JEU } from '../../etat';
import { BORDS_COUPURES_COFFRES, TRONCONS, failleCoffreComblee } from './carte';
import { texte } from '../../i18n';

const Q = 'jeu.zones.coffresRegistres.quete.queteCoffresRegistres.';
const I = 'jeu.zones.coffresRegistres.quete.indiceCoffresRegistres.';
const L = 'jeu.zones.coffresRegistres.quete.lieuCoffresRegistres.';

/* Les casiers du hall (colonnes 6 à 9 de la rue principale) et celui de la galerie (colonne 14). */
const casiersDuHall = () => JEU.M[7].slice(6, 10).includes('X');
const casierDeLaGalerie = () => JEU.M[7][14] === 'X';

export function queteCoffresRegistres() {
  if (JEU.fin) return texte(Q + 'fin');
  if (JEU.ins) return texte(Q + 'insertion');
  if (JEU.nomReg) return texte(Q + 'coffre');
  if (JEU.op) return texte(Q + 'operateur');
  if (!JEU.cap.has('"')) return texte(Q + 'ping');
  if (!JEU.cap.has('"0')) return texte(Q + 'terminal');
  if (JEU.vivants.r3) return texte(Q + 'doublon');
  if (casiersDuHall()) return texte(Q + 'casiers');
  if (!failleCoffreComblee('pont')) return texte(Q + 'pont');
  if (casierDeLaGalerie()) return texte(Q + 'casierGalerie');
  if (JEU.vivants.r1) return texte(Q + 'fantome');
  if (!failleCoffreComblee('rail')) return texte(Q + 'rail');
  if (JEU.vivants.r2) return texte(Q + 'ecrase');
  if (JEU.vivants.archiviste) return texte(Q + 'archiviste');
  return texte(Q + 'sas');
}

export function indiceCoffresRegistres() {
  if (JEU.ins) return '';
  const r = JEU.r,
    c = JEU.c,
    t = JEU.M[r][c];
  if (t === 'X') return JEU.cap.has('d') ? texte(I + 'casier') : texte(I + 'casierSansD');
  if (t === 'K') return texte(I + 'coffre');
  const copie = JEU.regs && Object.keys(JEU.regs).length > 0;
  const nomme = (nom: string) => !!JEU.regs?.[nom]?.length;
  /* Sur un tronçon gravé : il se copie avec {y} et un mouvement, dans un coffre si on veut le garder. */
  for (const [nom, p] of Object.entries(TRONCONS))
    if (t === 'L' && r === p.r && c >= p.c && c < p.c + 4 && !failleCoffreComblee(nom as 'pont' | 'rail'))
      return texte(I + (JEU.cap.has('"') ? 'tronconCoffre' : 'troncon'));
  /* Au bord d’une coupure : la faille ne s’écrit pas, elle se comble avec une dalle écrite. */
  if (BORDS_COUPURES_COFFRES.includes(r + ',' + c) && JEU.M[r][c + 1] === 'V')
    return texte(I + 'faille' + (copie || JEU.reg.some(x => x.t === 'L') ? 'Registre' : ''));
  if (nomme('a') || nomme('b')) return texte(I + 'coffresPleins');
  return '';
}

export function lieuCoffresRegistres() {
  const r = JEU.r,
    c = JEU.c,
    lieu = (k: string) => texte(L + k);
  if (c >= 20 && r <= 4) return lieu('archives');
  if (c >= 20) return lieu('aileEst');
  if (c >= 16) return lieu('faille2');
  if (c >= 14) return lieu('galerie');
  if (c >= 10) return lieu('faille1');
  if (r >= 12 && c <= 3) return lieu('ascenseur');
  if (r === 13) return lieu('terminal');
  if (r === 7) return lieu('rue');
  return lieu('hall');
}
