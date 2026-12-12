import { etoiles } from '../../../logique';
import { useTranslation } from 'react-i18next';

/* Les étoiles se déduisent du record, comme dans le code de progression. */
export function Etoiles({ id, record }: { id: string; record: number }) {
  const { t } = useTranslation();
  const e = etoiles(id, record);
  return (
    <span
      className="zn-etoiles"
      role="img"
      aria-label={
        e.or
          ? t('interface.zones.etoiles.Etoiles.1')
          : e.argent
            ? t('interface.zones.etoiles.Etoiles.2')
            : t('interface.zones.etoiles.Etoiles.3')
      }
    >
      <span className={'et ' + (e.argent ? 'argent' : '')}>★</span>
      <span className={'et ' + (e.or ? 'or' : '')}>★</span>
    </span>
  );
}
