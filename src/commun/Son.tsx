import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { prefsFigees, reglerPrefs, surPrefs } from '../jeu/affichage/audio/prefs';

/* Le son, dans la navigation : un interrupteur et deux curseurs de volume (musique, bruitages), retenus d’une visite à l’autre. */
export function Son() {
  const { t } = useTranslation();
  const p = useSyncExternalStore(surPrefs, prefsFigees, prefsFigees);
  return (
    <div className="son" role="group" aria-label={t('commun.son.groupe')}>
      <button
        type="button"
        aria-pressed={!p.muet}
        title={t(p.muet ? 'commun.son.activer' : 'commun.son.couper')}
        onClick={() => reglerPrefs({ muet: !p.muet })}
      >
        {t('commun.son.bouton')}
      </button>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(p.musique * 100)}
        aria-label={t('commun.son.musique')}
        title={t('commun.son.musique')}
        disabled={p.muet}
        onChange={e => reglerPrefs({ musique: Number(e.target.value) / 100 })}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(p.sons * 100)}
        aria-label={t('commun.son.sons')}
        title={t('commun.son.sons')}
        disabled={p.muet}
        onChange={e => reglerPrefs({ sons: Number(e.target.value) / 100 })}
      />
    </div>
  );
}
