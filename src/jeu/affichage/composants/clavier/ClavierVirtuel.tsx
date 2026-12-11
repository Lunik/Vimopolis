import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { touchesApprises, ouvrirClavier, toucheVirtuelle } from '../../etat/clavier-virtuel';
import { indicationClavier } from '../../etat/indication';
import { Texte } from '../Texte';
import { RANGEES, NOMS_ACCESSIBLES } from './disposition';

/* Le clavier virtuel (mobile), aux couleurs de l’écran du jeu : les touches déjà apprises
   s’allument, une touche tout juste gagnée pulse. */
export function ClavierVirtuel() {
  useJeu();
  const c = UI.clavier,
    apprises = touchesApprises();

  const classesDe = (touche: string, classes: string) =>
    [
      classes,
      apprises.has(touche) ? 'vim' : '',
      c.neuves.includes(touche) && Date.now() - c.neuf < 3000 ? 'nouvelle' : '',
      touche === '<Maj>' && c.majuscule ? 'actif' : '',
      touche === 'k' && c.majuscule ? 'cible' : ''
    ]
      .filter(Boolean)
      .join(' ');

  return (
    <div className="clavier" id="clavier" role="group" aria-label="Clavier virtuel" hidden={!c.ouvert}>
      <div className="entete">
        <span>
          <b>Clavier</b> · Vim
        </span>
        <span className="indic">
          <Texte t={indicationClavier()} />
        </span>
        <button type="button" className="fermer" onClick={() => ouvrirClavier(false)}>
          Fermer ✕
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
                aria-label={NOMS_ACCESSIBLES[touche] || libelle}
                aria-pressed={touche === '<Maj>' ? c.majuscule : undefined}
                onClick={() => toucheVirtuelle(touche)}
              >
                {/^[a-z]$/.test(touche) && c.majuscule ? touche.toUpperCase() : libelle}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
