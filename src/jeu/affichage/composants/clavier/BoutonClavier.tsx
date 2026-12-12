import { RM } from '../../../../commun/mouvement';
import { UI } from '../../etat/interface';
import { ouvrirClavier } from '../../etat/clavier-virtuel';
import { useTranslation } from 'react-i18next';

/* Le bouton sous l’écran qui ouvre le clavier virtuel ; en l’ouvrant, on remonte l’écran en vue. */
export function BoutonClavier() {
  const { t } = useTranslation();
  const ouvert = UI.clavier.ouvert;
  return (
    <button
      type="button"
      className="btn-clavier"
      aria-expanded={ouvert}
      aria-controls="clavier"
      onClick={() => {
        ouvrirClavier(!ouvert);
        if (UI.clavier.ouvert)
          document
            .getElementById('ecran')
            ?.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' });
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
      </svg>
      <span>
        {ouvert
          ? t('interface.clavier.boutonClavier.BoutonClavier.1')
          : t('interface.clavier.boutonClavier.BoutonClavier.2')}
      </span>
    </button>
  );
}
