import { NavLink } from 'react-router-dom';

const LIENS: [string, string][] = [
  ['/jeu/', 'Jouer'],
  ['/personnages/', 'Personnages'],
  ['/design/', 'Design'],
  ['/concept/', 'Concept']
];

/* Navigation du site, en deux habits : « site » (accueil et design, aux couleurs du thème clair ou sombre)
   et « jeu » (bandeau nuit du jeu, de la planche et du concept). */
export function Nav({ variante }: { variante: 'site' | 'jeu' }) {
  if (variante === 'site')
    return (
      <nav className="site-nav" aria-label="Navigation du site">
        <div className="wrap">
          <NavLink className="marque" to="/" end>
            <i aria-hidden="true"></i>Vimopolis
          </NavLink>
          {LIENS.map(([to, nom]) => (
            <NavLink key={to} className="lien" to={to}>
              {nom}
            </NavLink>
          ))}
        </div>
      </nav>
    );
  return (
    <nav className="vp-nav" aria-label="Navigation du site">
      <NavLink className="vp-marque" to="/" end>
        <i aria-hidden="true"></i>Vimopolis
      </NavLink>
      {LIENS.map(([to, nom]) => (
        <NavLink key={to} to={to}>
          {nom}
        </NavLink>
      ))}
    </nav>
  );
}
