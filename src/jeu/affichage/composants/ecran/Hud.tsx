import { JEU, texteRegistre, zoneCourante } from '../../../logique';
import { Trans, useTranslation } from 'react-i18next';

/* Le HUD : niveau, intégrité (une case par point), expérience, frappes, étoiles du simulateur,
   et au Marché des Opérateurs le registre, comme Vim l’écrit : « " » puis son contenu. */
export function Hud() {
  const { t } = useTranslation();
  return (
    <span className="hud">
      <span>
        <Trans i18nKey="interface.ecran.hud.Hud.1" values={{ niv: JEU.niv }} components={{ b: <b /> }} />
      </span>
      <span aria-label={t('interface.ecran.hud.Hud.2', { pv: JEU.pv, pvMax: JEU.pvMax })}>
        {t('interface.ecran.hud.Hud.3')}
        <span className="int">
          {Array.from({ length: JEU.pvMax }, (_, i) => (
            <i key={i} className={i < JEU.pv ? '' : 'vide'}></i>
          ))}
        </span>
      </span>
      <span>
        <Trans i18nKey="interface.ecran.hud.Hud.4" values={{ xp: JEU.xp }} components={{ b: <b /> }} />
      </span>
      <span>
        <Trans
          i18nKey="interface.ecran.hud.Hud.5"
          values={{ frappes: JEU.frappes }}
          components={{ b: <b /> }}
        />
      </span>
      {zoneCourante()?.operateurs ? (
        <span
          className="registre"
          aria-label={t('interface.ecran.hud.Hud.7', { reg: texteRegistre(JEU.reg) })}
        >
          <kbd>"</kbd> <b>{texteRegistre(JEU.reg) || '∅'}</b>
        </span>
      ) : null}
      {JEU.etoiles ? (
        <span>
          {t('interface.ecran.hud.Hud.6')}
          <span className="etoile">{'★'.repeat(JEU.etoiles)}</span>
        </span>
      ) : null}
    </span>
  );
}
