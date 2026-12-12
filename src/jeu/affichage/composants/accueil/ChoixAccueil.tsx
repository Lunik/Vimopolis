import { UI } from '../../etat/interface';
import { choisirAccueil, pointerChoixAccueil } from '../../etat/accueil';
import { useTranslation } from 'react-i18next';

/* Les textes de chaque choix : interface.accueil.choix.<choix>. */
const CHOIX = ['nouvelle', 'continuer'] as const;

/* Les deux choix de l’accueil ; {j} {k} et Entrée au clavier, ou la souris. */
export function ChoixAccueil() {
  const { t } = useTranslation();
  return (
    <section className="ac-menu" aria-labelledby="ac-menu-titre">
      <h2 id="ac-menu-titre">{t('interface.accueil.choixAccueil.ChoixAccueil.1')}</h2>
      <ul className="ac-choix" id="ac-choix">
        {CHOIX.map((choix, i) => (
          <li
            key={choix}
            className={UI.accueil.i === i ? 'choisie' : ''}
            onMouseDown={() => pointerChoixAccueil(i)}
          >
            <button type="button" onClick={() => choisirAccueil(choix)}>
              <b>{t(`interface.accueil.choix.${choix}.titre`)}</b>
              <span>{t(`interface.accueil.choix.${choix}.texte`)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
