import { ZONES, REGLES } from '../../../logique';
import { UI } from '../../etat/interface';
import { jouerZone } from '../../etat/menu-zones';
import { Trans, useTranslation } from 'react-i18next';

/* Le conseil du bilan garde ses touches telles quelles : {A} reste « A », sans Maj. */
const kbdSimples = (t: string) => t.split(/\{(\w)\}/).map((x, i) => (i % 2 ? <kbd key={i}>{x}</kbd> : x));

/* Le bilan de la zone terminée : frappes, étoile, conseil pour l’or, et la suite. */
export function Bilan({
  etiqScore,
  copierScore
}: {
  etiqScore: string;
  copierScore: (t: string, fait: string) => void;
}) {
  const { t } = useTranslation();
  const m = UI.menu,
    b = m.bilan!,
    z = ZONES.find(x => x.id === b.zone)!,
    ecart = b.frappes - b.seuil,
    r = REGLES[b.zone];
  const fin =
    (r.suite ? ' ' + r.suite : '') +
    (b.record && b.ancien ? t('interface.zones.bilan.Bilan.1', { ancien: b.ancien }) : '');
  return (
    <div className="zn-bilan">
      <h3>{b.or ? t('interface.zones.bilan.Bilan.2') : t('interface.zones.bilan.Bilan.3')}</h3>
      <p>
        <Trans
          i18nKey="interface.zones.bilan.Bilan.4"
          values={{ frappes: b.frappes, seuil: b.seuil }}
          components={{ span: <span className="chiffre" /> }}
        />
      </p>
      <p>
        {b.or
          ? t('interface.zones.bilan.Bilan.5')
          : kbdSimples(t('interface.zones.bilan.Bilan.6', { count: ecart, conseil: r.conseil }))}
        {fin}
      </p>
      <div className="zn-sauve-ligne">
        {m.suite !== null && (
          <button type="button" className="zn-suite" onClick={() => jouerZone(m.suite!)}>
            {t('interface.zones.bilan.Bilan.7', { nom: ZONES[m.suite].nom })}
          </button>
        )}
        <button
          type="button"
          onClick={() =>
            copierScore(
              t('interface.zones.bilan.Bilan.8', {
                nom: z.nom,
                frappes: b.frappes,
                etoile: t(b.or ? 'interface.zones.bilan.etoileOr' : 'interface.zones.bilan.etoileArgent'),
                seuil: b.seuil
              }),
              t('interface.zones.bilan.Bilan.9')
            )
          }
        >
          {etiqScore}
        </button>
      </div>
    </div>
  );
}
