import type { Combat } from '../../../logique';
import { casesSelectionnees } from '../../../logique/vim/visuel';

/* Le flux corrompu, ligne par ligne : les caractères en trop sont barrés, la sélection du mode Visuel
   est en aplat cyan, et le curseur de Vim (bloc, ou barre en Insertion) est posé sur sa case. */
export function FluxCorrompu({ combat: cb, justes }: { combat: Combat; justes: boolean[] }) {
  const v = cb.vim;
  const selection = new Map(casesSelectionnees(v).map(([r, s, e]) => [r, [s, e]]));
  let debutDeLigne = 0;

  const lignes = v.L.map((ligne, r) => {
    const ici = r === v.r,
      choisi = selection.get(r),
      longueur = Math.max(ligne.length, ici ? v.c + 1 : 0, choisi ? choisi[1] : 0),
      cases: React.ReactNode[] = [];

    for (let i = 0; i < longueur; i++) {
      const ch = ligne[i] ?? ' ';
      let classes = i < ligne.length && !justes[debutDeLigne + i] ? 'sup' : '';
      if (choisi && i >= choisi[0] && i < choisi[1] && !cb.fini) classes += ' sel';
      if (ici && i === v.c && !cb.fini) classes += v.mode === 'insert' ? ' cur ins' : ' cur';
      cases.push(
        classes ? (
          <span key={i} className={classes.trim()}>
            {ch}
          </span>
        ) : (
          ch
        )
      );
    }

    debutDeLigne += ligne.length + 1;
    return (
      <span key={r}>
        {cases}
        {r < v.L.length - 1 ? '\n' : ''}
      </span>
    );
  });

  return <pre className="buf corrompu">{lignes}</pre>;
}
