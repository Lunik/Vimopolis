import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { Splash } from './Splash';
import { ChoixAccueil } from './ChoixAccueil';
import { SaisieCode } from './SaisieCode';

/* L’accueil : le splash, puis « Nouvelle partie » ou « Continuer une partie » (avec le code de progression).
   Les trois vues restent dans la page ; data-vue choisit, en CSS, celle qui s’affiche. */
export function Accueil() {
  useJeu();
  const vue = UI.accueil.vue;
  return (
    <div className="calque accueil" id="accueil" data-vue={vue ?? undefined} hidden={!vue}>
      <Splash />
      <ChoixAccueil />
      <SaisieCode />
    </div>
  );
}
