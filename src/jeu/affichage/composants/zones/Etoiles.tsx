import { etoiles } from '../../../logique';

/* Les étoiles se déduisent du record, comme dans le code de progression. */
export function Etoiles({ id, record }: { id: string; record: number }) {
  const e = etoiles(id, record);
  return (
    <span
      className="zn-etoiles"
      role="img"
      aria-label={e.or ? 'Étoiles d’argent et d’or' : e.argent ? 'Étoile d’argent' : 'Aucune étoile'}
    >
      <span className={'et ' + (e.argent ? 'argent' : '')}>★</span>
      <span className={'et ' + (e.or ? 'or' : '')}>★</span>
    </span>
  );
}
