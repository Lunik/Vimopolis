import { UI } from '../../etat/interface';
import { choisirAccueil, pointerChoixAccueil } from '../../etat/accueil';

const CHOIX = [
  ['nouvelle', 'Nouvelle partie', 'Commencer l’aventure de Cursy à Petit-Octet.'],
  ['continuer', 'Continuer une partie', 'Reprendre avec votre code de progression.']
] as const;

/* Les deux choix de l’accueil ; {j} {k} et Entrée au clavier, ou la souris. */
export function ChoixAccueil() {
  return (
    <section className="ac-menu" aria-labelledby="ac-menu-titre">
      <h2 id="ac-menu-titre">Bienvenue à Vimopolis</h2>
      <ul className="ac-choix" id="ac-choix">
        {CHOIX.map(([choix, titre, texte], i) => (
          <li
            key={choix}
            className={UI.accueil.i === i ? 'choisie' : ''}
            onMouseDown={() => pointerChoixAccueil(i)}
          >
            <button type="button" onClick={() => choisirAccueil(choix)}>
              <b>{titre}</b>
              <span>{texte}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
