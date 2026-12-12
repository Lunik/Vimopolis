import { JEU, distanceEdition, patience, type Combat } from '../../../logique';
import { Texte } from '../Texte';
import { Trans, useTranslation } from 'react-i18next';

/* Le nom du glitch et trois jauges : la corruption qui reste, l’intégrité de Cursy,
   et le délai avant que le glitch ne morde. Puis la leçon du combat. */
export function JaugesCombat({ combat: cb, texte }: { combat: Combat; texte: string }) {
  const { t } = useTranslation();
  const corruption = distanceEdition(texte, cb.def.tgt),
    delai = Math.max(0, patience(cb) - cb.frappes);
  return (
    <div className="cb-info">
      <b>{cb.def.nom}</b>
      <span>
        <Trans
          i18nKey="interface.combat.jaugesCombat.JaugesCombat.1"
          values={{ corruption }}
          components={{
            span: <span className="barre m" />,
            i: <i style={{ width: (100 * corruption) / Math.max(1, cb.fautes0) + '%' }} />,
            span2: <span />
          }}
        />
      </span>
      <span>
        <Trans
          i18nKey="interface.combat.jaugesCombat.JaugesCombat.2"
          values={{ pv: JEU.pv, pvMax: JEU.pvMax }}
          components={{
            span: <span className="barre" />,
            i: <i style={{ width: (100 * JEU.pv) / JEU.pvMax + '%' }} />,
            span2: <span />
          }}
        />
      </span>
      <span>
        {t('interface.combat.jaugesCombat.JaugesCombat.3')}{' '}
        <span className="barre p">
          <i style={{ width: (100 * delai) / patience(cb) + '%' }}></i>
        </span>
        <span>{t('interface.combat.jaugesCombat.frappes', { count: cb.frappes, par: cb.def.par })}</span>
      </span>
      <span className="lecon">
        <Texte t={cb.def.lecon} />
      </span>
    </div>
  );
}
