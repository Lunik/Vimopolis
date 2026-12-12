/* Root, à la planque : il installe les comptes ({6l}), puis ses répliques tournent. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';
import { texte, lignes } from '../../i18n';

export function parlerARoot(p: Pnj, deja: boolean) {
  if (!JEU.cap.has('x') && !deja)
    return dire(p.qui, lignes('jeu.zones.petitOctet.root.parlerARoot.1'), () => {
      JEU.chiffres = true;
      JEU.cap.add('comptes');
      annoncer(texte('jeu.zones.petitOctet.root.parlerARoot.2'), 'ok');
      dire('neko-holo', lignes('jeu.zones.petitOctet.root.parlerARoot.3'));
    });
  if (!JEU.chiffres)
    return dire(p.qui, lignes('jeu.zones.petitOctet.root.parlerARoot.4'), () => {
      JEU.chiffres = true;
      JEU.cap.add('comptes');
      annoncer(texte('jeu.zones.petitOctet.root.parlerARoot.5'), 'ok');
    });
  if (!JEU.cap.has('x'))
    return dire(
      p.qui,
      repliqueSuivante('root0', [
        lignes('jeu.zones.petitOctet.root.parlerARoot.6'),
        lignes('jeu.zones.petitOctet.root.parlerARoot.7')
      ])
    );
  if (JEU.vivants.c1)
    return dire(
      p.qui,
      repliqueSuivante('root1', [
        lignes('jeu.zones.petitOctet.root.parlerARoot.8'),
        lignes('jeu.zones.petitOctet.root.parlerARoot.9')
      ])
    );
  const dormir = lignes('jeu.zones.petitOctet.root.parlerARoot.14');
  const r = repliqueSuivante('root2', [
    lignes('jeu.zones.petitOctet.root.parlerARoot.10'),
    lignes('jeu.zones.petitOctet.root.parlerARoot.11'),
    lignes('jeu.zones.petitOctet.root.parlerARoot.12'),
    lignes('jeu.zones.petitOctet.root.parlerARoot.13'),
    dormir
  ]);

  /* Quand Root parle de dormir, Néko-chan intervient. */
  if (r === dormir)
    return dire(p.qui, r, () => dire('neko-holo', lignes('jeu.zones.petitOctet.root.parlerARoot.15')));
  return dire(p.qui, r);
}
