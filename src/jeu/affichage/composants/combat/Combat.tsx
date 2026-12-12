import { useEffect, useRef, useState } from 'react';
import { JEU, texteCombat } from '../../../logique';
import { COULEURS_VILLE } from '../../../assets/ville/palette';
import { caracteresCommuns } from '../../../../commun/caracteres-communs';
import { useJeu } from '../../etat/abonnement';
import { useImage } from '../../rendu/boucle';
import { DPR } from '../../rendu/toiles';
import { dessinerFondCombat, dessinerGlitchDuCombat } from '../../rendu/combat';
import { CalqueSvg } from '../../svg/CalqueSvg';
import { Texte } from '../Texte';
import { JaugesCombat } from './JaugesCombat';
import { CodeSain } from './CodeSain';
import { FluxCorrompu } from './FluxCorrompu';
import { useTranslation } from 'react-i18next';

/* Le combat : le glitch, les jauges, le code source sain et le flux corrompu à réparer. */
export function Combat() {
  const { t } = useTranslation();
  useJeu();
  const cb = JEU.mode === 'combat' ? JEU.combat : null;
  const toile = useRef<HTMLCanvasElement>(null),
    cadre = useRef<HTMLDivElement>(null);

  /* La toile du combat fait 150 × 100 px CSS. */
  useEffect(() => {
    const c = toile.current;
    if (!c) return;
    c.width = 150 * DPR;
    c.height = 100 * DPR;
    c.getContext('2d')!.setTransform(DPR, 0, 0, DPR, 0, 0);
  }, [!!cb]);

  /* La morsure fait clignoter le bord du calque en rouge. */
  const [eclair, setEclair] = useState(0);
  useImage(
    now => {
      const g = toile.current?.getContext('2d');
      if (g) {
        const e = dessinerFondCombat(g, now);
        setEclair(e > 0 ? Math.round(e * 6) : 0);
      }
    },
    2,
    !!cb
  );

  if (!cb) return <div className="calque" id="combat" hidden></div>;

  /* Ce qui est déjà juste, de part et d’autre : le reste est à supprimer, ou à écrire. */
  const texte = texteCombat(cb),
    [justesDuFlux, justesDuCode] = caracteresCommuns(texte, cb.def.tgt);

  return (
    <div
      className="calque"
      id="combat"
      style={{ boxShadow: eclair ? `inset 0 0 0 ${eclair}px ${COULEURS_VILLE.red}` : 'none' }}
    >
      <div className="cb-haut">
        <div className="cb-cv" id="cb-cv" ref={cadre} style={{ width: 150, height: 100 }} aria-hidden="true">
          <canvas ref={toile}></canvas>
          <CalqueSvg dessiner={dessinerGlitchDuCombat} largeur={150} hauteur={100} ordre={3} />
        </div>
        <JaugesCombat combat={cb} texte={texte} />
      </div>
      <div>
        <div className="etiq">{t('interface.combat.combat.Combat.1')}</div>
        <CodeSain code={cb.def.tgt} justes={justesDuCode} />
      </div>
      <div>
        <div className="etiq">{t('interface.combat.combat.Combat.2')}</div>
        <FluxCorrompu combat={cb} justes={justesDuFlux} />
      </div>
      <p className={'cb-msg' + (cb.ton ? ' ' + cb.ton : '')}>
        <Texte t={cb.msg} />
      </p>
    </div>
  );
}
