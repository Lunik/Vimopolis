import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { touchesApprises, ouvrirClavier, toucheVirtuelle } from '../../etat/clavier-virtuel';
import { indicationClavier } from '../../etat/indication';
import { Texte } from '../Texte';
import { LIBELLES_TRADUITS, RANGEES, NOMS_ACCESSIBLES } from './disposition';
import { Trans, useTranslation } from 'react-i18next';

/* Le clavier virtuel (mobile), aux couleurs de l’écran du jeu : les touches déjà apprises
   s’allument, une touche tout juste gagnée pulse. */
export function ClavierVirtuel() {
  const { t } = useTranslation();
  useJeu();
  const c = UI.clavier,
    apprises = touchesApprises();

  const classesDe = (touche: string, classes: string) =>
    [
      classes,
      apprises.has(touche) ? 'vim' : '',
      c.neuves.includes(touche) && Date.now() - c.neuf < 3000 ? 'nouvelle' : '',
      touche === '<Maj>' && c.majuscule ? 'actif' : '',
      touche === '<Ctrl>' && c.ctrl ? 'actif' : '',
      touche === 'k' && c.majuscule ? 'cible' : ''
    ]
      .filter(Boolean)
      .join(' ');

  return (
    <div
      className="clavier"
      id="clavier"
      role="group"
      aria-label={t('interface.clavier.clavierVirtuel.ClavierVirtuel.1')}
      hidden={!c.ouvert}
    >
      <div className="entete">
        <span>
          <Trans i18nKey="interface.clavier.clavierVirtuel.ClavierVirtuel.2" components={{ b: <b /> }} />
        </span>
        <span className="indic">
          <Texte t={indicationClavier()} />
        </span>
        <button type="button" className="fermer" onClick={() => ouvrirClavier(false)}>
          {t('interface.clavier.clavierVirtuel.ClavierVirtuel.3')}
        </button>
      </div>

      <div className="touches" onMouseDown={e => e.preventDefault()}>
        {RANGEES.map((rangee, i) => (
          <div className="rang" key={i}>
            {rangee.map(([libelle, touche, classes = '']) => (
              /* La clé change avec chaque nouvelle touche apprise : l’animation repart. */
              <button
                key={touche + (c.neuves.includes(touche) ? c.eclair : '')}
                type="button"
                className={classesDe(touche, classes)}
                aria-label={
                  NOMS_ACCESSIBLES[touche] ? t('interface.touches.' + NOMS_ACCESSIBLES[touche]) : libelle
                }
                aria-pressed={touche === '<Maj>' ? c.majuscule : touche === '<Ctrl>' ? c.ctrl : undefined}
                onClick={() => toucheVirtuelle(touche)}
              >
                {/^[a-z]$/.test(touche) && c.majuscule
                  ? touche.toUpperCase()
                  : LIBELLES_TRADUITS.has(libelle)
                    ? t('interface.touches.' + libelle)
                    : libelle}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
