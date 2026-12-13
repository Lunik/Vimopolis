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
  [['c'], 'c']
];

/* La capacité derrière chaque nom : « point » est la routine {.}. */
const capaciteDe = (nom: string) => (nom === 'point' ? '.' : nom);

/* Une routine pas encore installée garde ses touches grisées et son nom caché. */
export function Grimoire() {
  const { t } = useTranslation();
  return (
    <div className="grim">
      {ROUTINES.map(([touches, capacite]) => {
        const installee = capacite === 'toujours' || JEU.cap.has(capaciteDe(capacite));
        return (
          <span key={capacite} style={{ display: 'contents' }}>
            {touches.map(touche => (
              <kbd key={touche} className={installee ? '' : 'verrou'}>
                {touche === 'rel' ? '12' : touche}
              </kbd>
            ))}
            <span style={{ fontSize: '.85rem', color: 'var(--ui-attenue)', margin: '0 8px 0 2px' }}>
              {installee ? t('interface.mission.grimoire.' + capacite) : '???'}
            </span>
          </span>
        );
      })}
    </div>
  );
}
