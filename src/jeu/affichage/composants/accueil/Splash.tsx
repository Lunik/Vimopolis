import { UI, FOCUS } from '../../etat/interface';
import { quitterSplash } from '../../etat/accueil';

/* Le splash : le titre, l’accroche, et « Appuyez sur une touche » (un clic marche aussi). */
export function Splash() {
  return (
    <section
      className="ac-splash"
      id="ac-splash"
      onClick={() => {
        if (UI.accueil.vue === 'splash') {
          quitterSplash();
          FOCUS.ecran();
        }
      }}
    >
      <h2 className="ac-titre">
        Curseur<span className="bloc" aria-hidden="true"></span>
      </h2>
      <p className="ac-accroche">Un RPG néon pour apprendre Vim</p>
      <p className="ac-touche">Appuyez sur une touche</p>
    </section>
  );
}
