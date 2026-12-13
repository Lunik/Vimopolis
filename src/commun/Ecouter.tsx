import { useEffect, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import {
  apercuFige,
  arreterApercu,
  basculerTheme,
  cleApercu,
  jouerBruitage,
  jouerJingle,
  surApercu
} from '../jeu/affichage/audio/apercu';
import type { Couche } from '../jeu/affichage/audio/partitions/types';
import type { IdSon } from '../jeu/affichage/audio/sons';

/* Un bouton pour écouter un thème : ▶ pour lancer, ■ pour arrêter. Un seul thème joue à la fois. */
export function EcouterTheme({ theme, couche, label }: { theme: string; couche: Couche; label: string }) {
  const { t } = useTranslation();
  const joue = useSyncExternalStore(surApercu, apercuFige, apercuFige) === cleApercu(theme, couche);
  return (
    <button
      type="button"
      className="ecoute"
      aria-pressed={joue}
      aria-label={t(joue ? 'commun.ecouter.arreter' : 'commun.ecouter.lancer', { nom: label })}
      onClick={() => void basculerTheme(theme, couche)}
    >
      <span aria-hidden="true">{joue ? '■' : '▶'}</span> {label}
    </button>
  );
}

/* Un bouton pour entendre un bruitage ou un jingle une fois. */
export function EcouterSon({ son, jingle, label }: { son?: IdSon; jingle?: string; label: string }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      className="ecoute"
      aria-label={t('commun.ecouter.lancer', { nom: label })}
      onClick={() => void (son ? jouerBruitage(son) : jouerJingle(jingle ?? ''))}
    >
      <span aria-hidden="true">▶</span> {label}
    </button>
  );
}

/* À poser dans une page : la musique s'arrête quand on la quitte. */
export function useArretApercu() {
  useEffect(() => arreterApercu, []);
}
