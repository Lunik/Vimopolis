import { useTranslation } from 'react-i18next';
import { JEU } from '../../../logique';

/* Les routines du grimoire : leurs touches, et la capacité qui les débloque (son nom : interface.mission.grimoire.<capacité>). */
const ROUTINES: [string[], string][] = [
  [['h', 'j', 'k', 'l'], 'toujours'],
  [['4', 'j'], 'comptes'],
  [['x'], 'x'],
  [['w', 'b'], 'w'],
  [['rel'], 'rel'],
  [['i', 'a'], 'ia'],
  [['I', 'A'], 'AI'],
  [['o', 'O'], 'o'],
  [['d', '0', '$'], 'd'],
  [['.'], 'point'],
  [['y', 'p'], 'y'],
  [['P'], 'P'],
  [['c'], 'c'],
  [['v'], 'v'],
  [['~'], '~'],
  [['V', '<', '>'], 'V'],
  [['Ctrl', 'v'], 'b'],
  [['Ctrl', 'v', 'I'], 'bI']
];

/* La capacité derrière chaque nom : « point » est la routine {.}. */
const capaciteDe = (nom: string) => (nom === 'point' ? '.' : nom);

/* Une ligne par routine installée : ses touches, puis son nom. Les routines à venir ne s’affichent pas une à une
   (une liste de « ??? » ne disait rien) : une seule ligne les compte, avec une case vide par routine. */
export function Grimoire() {
  const { t } = useTranslation();
  const installees = ROUTINES.filter(
    ([, capacite]) => capacite === 'toujours' || JEU.cap.has(capaciteDe(capacite))
  );
  const reste = ROUTINES.length - installees.length;
  return (
    <div className="grim">
      {installees.map(([touches, capacite]) => (
        <div key={capacite}>
          <span>
            {touches.map(touche => (
              <kbd key={touche}>{touche === 'rel' ? '12' : touche}</kbd>
            ))}
          </span>
          <span>{t('interface.mission.grimoire.' + capacite)}</span>
        </div>
      ))}
      {reste > 0 ? (
        <p className="a-venir">
          <span aria-hidden="true">
            {Array.from({ length: reste }, (_, i) => (
              <i key={i}></i>
            ))}
          </span>
          {t('interface.mission.grimoire.aDecouvrir', { n: reste })}
        </p>
      ) : null}
    </div>
  );
}
