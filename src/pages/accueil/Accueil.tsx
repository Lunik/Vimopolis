import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import './accueil.css';

export default function Accueil() {
  usePage(
    'Vimopolis · Curseur, le RPG pour apprendre Vim',
    'Curseur est un RPG néon où l’on apprend Vim en jouant. Traversez Vimopolis avec h j k l, déboguez les glitchs et faites taire Don Puntatore.'
  );
  return (
    <div className="p-commun p-accueil">
      <Nav variante="site" />
      <main className="wrap">
        <header className="hero">
          <p className="cmdline">
            <b>:</b>e ~/vimopolis/curseur.vim
          </p>
          <h1>
            Curseur<span className="bloc" aria-hidden="true"></span>
          </h1>
          <p className="accroche">La ville est un terminal. Don Puntatore veut vous imposer la souris.</p>
          <p className="lead">
            Un RPG néon où l’on apprend Vim en jouant. Vous êtes <strong>Cursy</strong>, un petit curseur, le
            dernier programme qui clignote encore dans <strong>Vimopolis</strong>. Traversez la ville avec{' '}
            <kbd>h</kbd>
            <kbd>j</kbd>
            <kbd>k</kbd>
            <kbd>l</kbd>, déboguez les glitchs en réparant leurs mots, et installez une à une les routines de
            Vim.
          </p>
          <div className="actions">
            <Link to="/jeu/" className="btn plein">
              ▶ Jouer
            </Link>
            <Link to="/concept/" className="btn">
              Lire le concept
            </Link>
          </div>
          <div className="faits">
            <div>
              <b>Genre</b>RPG d’aventure vu de dessus, cyberpunk
            </div>
            <div>
              <b>Public</b>débutants complets à intermédiaires
            </div>
            <div>
              <b>Démo</b>2 zones, environ 25 minutes
            </div>
            <div>
              <b>Support</b>navigateur, clavier physique ou virtuel
            </div>
          </div>
        </header>
        <div className="horizon" aria-hidden="true">
          <div></div>
        </div>

        <section className="section" aria-labelledby="h-explorer">
          <h2 id="h-explorer">Explorer</h2>
          <div className="cartes">
            <Link to="/jeu/" className="carte" style={{ '--c': 'var(--neon-cyan)' }}>
              <span className="role">Démo jouable</span>
              <b>Le jeu</b>
              <p>
                Petit-Octet : la planque de Root, l’atelier de Katia, deux glitchs, un simulateur et la
                traversée du flux. Puis le District Insertion, où l’on réécrit les rues effacées en mode
                Insertion, jusqu’à la Boucle infinie.
              </p>
              <span className="aller">jouer →</span>
            </Link>
            <Link to="/personnages/" className="carte" style={{ '--c': 'var(--neon-violet)' }}>
              <span className="role">Character design</span>
              <b>Les personnages</b>
              <p>
                Un seul dessin, deux échelles : le portrait de dialogue et le sprite de la carte. Formes
                primaires, visages en ASCII, versions holo.
              </p>
              <span className="aller">voir la planche →</span>
            </Link>
            <Link to="/design/" className="carte" style={{ '--c': 'var(--neon-magenta)' }}>
              <span className="role">Identité visuelle</span>
              <b>Le design</b>
              <p>
                Palette « une couleur, un seul sens », typographies, touches, boîtes de dialogue, ligne de
                mode, étoiles, mouvement et accessibilité.
              </p>
              <span className="aller">voir le design →</span>
            </Link>
            <Link to="/concept/" className="carte" style={{ '--c': 'var(--neon-ambre)' }}>
              <span className="role">Dossier de conception</span>
              <b>Le concept</b>
              <p>
                Pitch, lore, personnages, gameplay, zones, direction artistique, écriture, technique et
                feuille de route, en Markdown.
              </p>
              <span className="aller">lire sur GitHub →</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="pied">
        <div className="wrap">
          Curseur · un jeu pour apprendre Vim ·{' '}
          <a href="https://github.com/Lunik/Vimopolis">code source sur GitHub</a>
        </div>
      </footer>
    </div>
  );
}
