import { useTranslation } from 'react-i18next';
import { NOMMEES, segments } from '../texte-a-touches';

/* Rend un texte à touches ; n limite le nombre de caractères visibles (machine à écrire). */
export function Texte({ t, n = Infinity }: { t: string; n?: number }) {
  const { t: traduire } = useTranslation();
  const out: React.ReactNode[] = [];
  let reste = n;
  segments(t || '').forEach((s, i) => {
    if (reste <= 0) return;
    if (s.k) {
      out.push(<kbd key={i}>{NOMMEES.has(s.k) ? traduire('interface.touches.' + s.k) : s.k}</kbd>);
      reste--;
    } else {
      const part = s.x!.slice(0, reste);
      out.push(part);
      reste -= part.length;
    }
  });
  return <>{out}</>;
}
