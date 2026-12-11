import type { Combat } from '../../../logique';

/* Le flux corrompu, ligne par ligne : les caractères en trop sont barrés,
   et le curseur de Vim (bloc, ou barre en Insertion) est posé sur sa case. */
export function FluxCorrompu({ combat: cb, justes }: { combat: Combat; justes: boolean[] }) {
  const v = cb.vim;
  let debutDeLigne = 0;

  const lignes = v.L.map((ligne, r) => {
    const ici = r === v.r,
      longueur = Math.max(ligne.length, ici ? v.c + 1 : 0),
      cases: React.ReactNode[] = [];

    for (let i = 0; i < longueur; i++) {
      const ch = ligne[i] ?? ' ';
      let classes = i < ligne.length && !justes[debutDeLigne + i] ? 'sup' : '';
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
