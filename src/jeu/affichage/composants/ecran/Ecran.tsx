import { useEffect, useRef } from 'react';
import { UI, FOCUS } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { envoyer, toucheDuClavier } from '../../etat/touches';
import { quitterSplash } from '../../etat/accueil';
import { EnTeteEcran } from './EnTeteEcran';
import { LigneMode } from './LigneMode';
import { Journal } from './Journal';
import { Scene } from '../scene/Scene';
import { useTranslation } from 'react-i18next';

/* L’écran du jeu : en-tête (lieu, HUD, boutons), scène, ligne de mode et journal.
   Il prend le clavier quand il a le focus. */
export function Ecran() {
  const { t } = useTranslation();
  useJeu();
  const ecran = useRef<HTMLDivElement>(null);

  useEffect(() => {
    FOCUS.ecran = () => ecran.current?.focus({ preventScroll: true });

    /* Le splash répond à une touche même avant que l’écran ait le focus, et le lui donne. */
    const surTouche = (e: KeyboardEvent) => {
      const cible = e.target as HTMLElement;
      if (
        UI.accueil.vue !== 'splash' ||
        cible.closest?.('input, textarea') ||
        ecran.current?.contains(cible) ||
        !toucheDuClavier(e)
      )
        return;
      e.preventDefault();
      FOCUS.ecran();
      quitterSplash();
    };

    addEventListener('keydown', surTouche);
    return () => removeEventListener('keydown', surTouche);
  }, []);

  return (
    <div
      className={'ecran' + (UI.accueil.vue ? ' accueil-ouvert' : '')}
      id="ecran"
      ref={ecran}
      tabIndex={0}
      aria-label={t('interface.ecran.ecran.Ecran.1')}
      onKeyDown={e => {
        /* La saisie du code de progression garde ses touches. */
        if ((e.target as HTMLElement).closest('input, button')) return;
        const k = toucheDuClavier(e.nativeEvent);
        if (!k) return;
        e.preventDefault();
        envoyer(k);
      }}
    >
      <EnTeteEcran />
      <Scene />
      <LigneMode />
      <Journal />
      <div className="voile">
        <span>{t('interface.ecran.ecran.Ecran.2')}</span>
      </div>
    </div>
  );
}
