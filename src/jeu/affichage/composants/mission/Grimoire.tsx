import { JEU } from '../../../logique';

/* Les routines du grimoire : leurs touches, leur nom, et la capacité qui les débloque. */
const ROUTINES: [string[], string, string][] = [
  [['h', 'j', 'k', 'l'], 'se déplacer', 'toujours'],
  [['4', 'j'], 'comptes', 'comptes'],
  [['x'], 'désintégrer', 'x'],
  [['w', 'b'], 'bondir', 'w'],
  [['rel'], 'implant relatif', 'rel'],
  [['i', 'a'], 'écrire', 'ia'],
  [['I', 'A'], 'début et fin de rue', 'AI'],
  [['o', 'O'], 'ouvrir une ligne', 'o']
];

/* Une routine pas encore installée garde ses touches grisées et son nom caché. */
export function Grimoire() {
  return (
    <div className="grim">
      {ROUTINES.map(([touches, nom, capacite]) => {
        const installee = capacite === 'toujours' || JEU.cap.has(capacite);
        return (
          <span key={capacite} style={{ display: 'contents' }}>
            {touches.map(t => (
              <kbd key={t} className={installee ? '' : 'verrou'}>
                {t === 'rel' ? '12' : t}
              </kbd>
            ))}
            <span style={{ fontSize: '.85rem', color: 'var(--ui-attenue)', margin: '0 8px 0 2px' }}>
              {installee ? nom : '???'}
            </span>
          </span>
        );
      })}
    </div>
  );
}
