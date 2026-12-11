import { createElement, type ReactNode } from 'react';
import type { Noeud } from './SvgCtx';

/* Transforme les nœuds produits par SvgCtx en éléments React. */
export function rendreNoeuds(noeuds: Noeud[], cle = ''): ReactNode[] {
  return noeuds.map((nd, i) =>
    createElement(
      nd.t,
      { key: cle + i, ...nd.a },
      nd.x ?? (nd.e ? rendreNoeuds(nd.e, cle + i + '.') : undefined)
    )
  );
}
