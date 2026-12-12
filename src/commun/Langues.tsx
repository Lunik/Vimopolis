import { useTranslation } from 'react-i18next';
import { choisirLangue } from '../i18n/detection';
import { LANGUES } from '../i18n/ressources';

/* Le choix de la langue, dans la navigation : il est retenu pour les visites suivantes. */
export function Langues() {
  const { t, i18n } = useTranslation();
  return (
    <div className="langues" role="group" aria-label={t('commun.langue.groupe')}>
      {LANGUES.map(l => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={i18n.resolvedLanguage === l}
          title={t('commun.langue.' + l)}
          onClick={() => choisirLangue(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
