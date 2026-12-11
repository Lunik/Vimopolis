import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import { TOKENS, alpha } from '../../design/tokens';
import './design.css';

export default function Design() {
  usePage(
    'Design de Curseur',
    'Identité visuelle de Curseur : palette néon à sens unique, typographies, touches, boîtes de dialogue, ligne de mode, étoiles, mouvement et accessibilité.'
  );
  return (
    <div className="p-commun p-design">
      <Nav variante="site" />
      <main className="wrap">
        <header className="titre">
          <h1>Design de Curseur</h1>
          <p className="intro">
            Une ville de nuit vue de dessus, construite en formes simples qui brillent sur un fond bleu nuit.
            Chaque couleur néon a un seul sens dans le jeu, pour qu’un coup d’œil suffise à lire l’écran.
            L’écran du jeu reste sombre dans les deux thèmes de la page.
          </p>
          <nav className="sommaire" aria-label="Sommaire">
            <a href="#palette">Palette</a>
            <a href="#typo">Typographies</a>
            <a href="#touches">Touches</a>
            <a href="#dialogues">Dialogues</a>
            <a href="#interface">Interface</a>
            <a href="#personnages">Personnages</a>
            <a href="#mouvement">Mouvement et accessibilité</a>
            <a href="#ecriture">Écriture</a>
          </nav>
        </header>

        <section className="section" id="palette" aria-labelledby="h-palette">
          <h2 id="h-palette">Une couleur, un seul sens</h2>
          <p className="intro">
            Le joueur apprend les couleurs comme il apprend les touches : une fois pour toutes. Une couleur ne
            change jamais de sens, ni dans la ville, ni en combat, ni dans l’interface.
          </p>
          <div className="nuancier">
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-cyan)' }}></i>
              <div>
                <b>Cyan</b>
                <span>vous : Cursy, votre curseur, votre intégrité, les touches</span>
                <code>{TOKENS.neon.cyan}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-magenta)' }}></i>
              <div>
                <b>Magenta</b>
                <span>les glitchs et la corruption</span>
                <code>{TOKENS.neon.magenta}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-ambre)' }}></i>
              <div>
                <b>Ambre</b>
                <span>ce qui s’active : portes, indices, délai, étoile d’or</span>
                <code>{TOKENS.neon.ambre}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-violet)' }}></i>
              <div>
                <b>Violet</b>
                <span>les alliés et les simulateurs</span>
                <code>{TOKENS.neon.violet}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-lime)' }}></i>
              <div>
                <b>Lime</b>
                <span>la réussite, le mode Insertion, une touche gagnée</span>
                <code>{TOKENS.neon.lime}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-rouge)' }}></i>
              <div>
                <b>Rouge</b>
                <span>la Famiglia Puntatore et les dégâts</span>
                <code>{TOKENS.neon.rouge}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-glace)' }}></i>
              <div>
                <b>Glace</b>
                <span>yeux et accessoires des personnages, étoile d’argent</span>
                <code>{TOKENS.neon.glace}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--nuit-profonde)' }}></i>
              <div>
                <b>Nuit</b>
                <span>le fond de l’écran, toujours sombre</span>
                <code>{TOKENS.nuit.profonde}</code>
              </div>
            </div>
          </div>
          <p className="note">
            L’ambre et le lime appartiennent à l’interface : aucun personnage ne les porte. Les corps des
            personnages utilisent trois bleus de structure : corps <code>{TOKENS.perso.corps}</code>, corps
            clair <code>{TOKENS.perso.corpsClair}</code>, fourrure <code>{TOKENS.perso.fourrure}</code>.
          </p>
        </section>

        <section className="section" id="typo" aria-labelledby="h-typo">
          <h2 id="h-typo">Typographies</h2>
          <div className="grille2">
            <div className="specimen">
              <span className="nom">Chakra Petch · titres</span>
              <span
                className="grand"
                style={{
                  fontFamily: 'var(--police-titre)',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '.04em'
                }}
              >
                Vimopolis
              </span>
              <p className="legende">
                Titres, noms de zones et de glitchs, boutons. Toujours en capitales espacées.
              </p>
            </div>
            <div className="specimen">
              <span className="nom">Atkinson Hyperlegible · texte</span>
              <span className="grand" style={{ fontFamily: 'var(--police-texte)' }}>
                Un petit curseur clignote encore.
              </span>
              <p className="legende">
                Dialogues, consignes, documentation. Choisie pour sa lisibilité, y compris pour les lecteurs
                dyslexiques.
              </p>
            </div>
            <div className="specimen">
              <span className="nom">JetBrains Mono · interface</span>
              <span className="grand" style={{ fontFamily: 'var(--police-mono)' }}>
                o_o ^_^ -u-
              </span>
              <p className="legende">
                HUD, ligne de mode, touches, code des combats et visages des personnages.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="touches" aria-labelledby="h-touches">
          <h2 id="h-touches">Une touche, une brique</h2>
          <p className="intro">
            Chaque fois qu’une touche est citée, elle est dans sa propre boîte. Un compte suivi d’une commande
            fait deux boîtes, une majuscule s’écrit avec <kbd>Maj</kbd>.
          </p>
          <div className="ecran">
            <div className="grille2">
              <p>
                <kbd>6</kbd>
                <kbd>j</kbd> <span className="legende">: deux boîtes, le compte puis la commande.</span>
              </p>
              <p>
                <kbd>Entrée</kbd>{' '}
                <span className="legende">: une touche nommée tient dans une seule boîte.</span>
              </p>
              <p>
                <kbd>Maj</kbd>
                <kbd>k</kbd> <span className="legende">: jamais de K majuscule seul.</span>
              </p>
              <p>
                <kbd>d</kbd>
                <kbd>w</kbd> · <kbd>:</kbd>
                <kbd>q</kbd>
                <kbd>!</kbd> <span className="legende">: les suites se lisent touche par touche.</span>
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="dialogues" aria-labelledby="h-dialogues">
          <h2 id="h-dialogues">Boîtes de dialogue</h2>
          <p className="intro">
            Une seule boîte pour tout le monde : portrait à gauche, nom en capitales, texte en machine à
            écrire, invite <kbd>j</kbd> ou <kbd>Entrée</kbd> en bas à droite. La bordure et le nom prennent la
            couleur de qui parle. Une transmission à distance passe en pointillés.
          </p>
          <div className="ecran">
            <div className="dlg" style={{ '--c': 'var(--neon-violet)' }}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <ellipse
                  cx="52"
                  cy="63"
                  rx="34"
                  ry="32"
                  fill={TOKENS.perso.corps}
                  stroke={TOKENS.neon.violet}
                  strokeWidth="2.2"
                />
                <path
                  d="M26 48 A30 30 0 0 1 78 48"
                  fill="none"
                  stroke={TOKENS.neon.violet}
                  strokeWidth="3.4"
                />
                <circle cx="45" cy="46.7" r="5.8" fill="none" stroke={TOKENS.neon.glace} strokeWidth="1.5" />
                <circle cx="59" cy="46.7" r="5.8" fill="none" stroke={TOKENS.neon.glace} strokeWidth="1.5" />
                <text
                  x="45"
                  y="49.5"
                  fontFamily="monospace"
                  fontSize="9"
                  fontWeight="700"
                  fill={TOKENS.neon.glace}
                  textAnchor="middle"
                >
                  ^
                </text>
                <text
                  x="59"
                  y="49.5"
                  fontFamily="monospace"
                  fontSize="9"
                  fontWeight="700"
                  fill={TOKENS.neon.glace}
                  textAnchor="middle"
                >
                  ^
                </text>
              </svg>
              <b>Root</b>Conseil de vieux briscard : un nombre devant une commande la répète. <kbd>6</kbd>
              <kbd>l</kbd>, et tu es chez elle.
              <span className="suite">
                <kbd>j</kbd> ou <kbd>Entrée</kbd> ▾
              </span>
            </div>
            <div className="dlg holo" style={{ '--c': 'var(--neon-rouge)' }}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d="M10 6 L90 6 L60 97 L40 97 Z" fill={alpha(TOKENS.neon.rouge, 0.1)} />
                <path
                  d="M28 12 L28 88 L45 74 L56 97 L68 92 L57 70 L82 70 Z"
                  fill={alpha(TOKENS.neon.rouge, 0.35)}
                  stroke={TOKENS.neon.rouge}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  opacity=".8"
                />
                <ellipse
                  cx="50"
                  cy="97"
                  rx="13"
                  ry="2.4"
                  fill={TOKENS.perso.corps}
                  stroke={TOKENS.neon.rouge}
                  strokeWidth="1.2"
                />
              </svg>
              <b>Don Puntatore · holo</b>Buonasera, Vimopolis. Ici, c’est Don Puntatore qui parle, capisce ?
              <span className="suite">
                <kbd>j</kbd> ou <kbd>Entrée</kbd> ▾
              </span>
            </div>
            <div className="dlg" style={{ '--c': 'var(--neon-cyan)' }}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <rect
                  x="12"
                  y="28"
                  width="76"
                  height="50"
                  rx="7"
                  fill={TOKENS.nuit.terminal}
                  stroke={TOKENS.neon.cyan}
                  strokeWidth="2.4"
                />
                <rect x="17" y="33" width="66" height="37" rx="3" fill={TOKENS.perso.ecran} />
                <text
                  x="50"
                  y="57"
                  fontFamily="monospace"
                  fontSize="18"
                  fontWeight="700"
                  fill={TOKENS.neon.cyan}
                  textAnchor="middle"
                >
                  &gt;_
                </text>
              </svg>
              <b>// Système</b>Quelque part dans Petit-Octet, un petit curseur clignote encore.
              <span className="suite">
                <kbd>j</kbd> ou <kbd>Entrée</kbd> ▾
              </span>
            </div>
            <p className="legende">
              Les voix sans visage (système, bornes, simulateur, butin, sas) parlent par un moniteur flottant,
              avec un signe sur l’écran : <code>&gt;_</code>, <code>i</code>, <code>[w]</code>,{' '}
              <code>+1</code>, <code>#</code>.
            </p>
          </div>
        </section>

        <section className="section" id="interface" aria-labelledby="h-interface">
          <h2 id="h-interface">Interface de jeu</h2>
          <div className="ecran">
            <div className="hud">
              <span>
                Niv. <b>1</b>
              </span>
              <span>
                INT
                <span className="int">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i className="vide"></i>
                </span>
              </span>
              <span>
                XP <b>15</b>
              </span>
              <span>
                Frappes <b>24</b>
              </span>
            </div>
            <p className="legende">
              Le HUD : niveau, intégrité en segments cyan, expérience et compteur de frappes de la zone. Lire
              un dialogue ne coûte aucune frappe.
            </p>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-cyan)' }}>
              <span className="m">NORMAL</span>
              <span className="pos">12,7</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-magenta)' }}>
              <span className="m">COMBAT</span>
              <span className="pos">6 frappes sur 6</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-lime)' }}>
              <span className="m">INSERTION</span>
              <span className="pos">1,4</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-ambre)' }}>
              <span className="m">CANAL</span>
              <span className="pos">dialogue</span>
            </div>
            <p className="legende">
              La ligne de mode reprend la barre d’état de Vim, colorée selon le mode. En combat, elle affiche
              l’objectif : « 6 frappes sur 6 ».
            </p>
            <div className="etoiles">
              <span>
                <span className="et argent">★</span> argent : zone terminée
              </span>
              <span>
                <span className="et or">★</span> or : terminée avec le minimum de frappes
              </span>
              <span>
                <span className="et">★</span> pas encore
              </span>
            </div>
            <div className="touches">
              <span className="touche vim">h</span>
              <span className="touche vim">j</span>
              <span className="touche vim">k</span>
              <span className="touche vim">l</span>
              <span className="touche nouvelle">x</span>
              <span className="touche cible">w</span>
              <span className="touche">q</span>
              <span className="touche">z</span>
            </div>
            <p className="legende">
              Le clavier virtuel : les touches apprises s’allument en cyan, une touche tout juste gagnée pulse
              en lime, la touche attendue est cerclée d’ambre, les autres restent éteintes.
            </p>
          </div>
        </section>

        <section className="section" id="personnages" aria-labelledby="h-perso">
          <h2 id="h-perso">Le trait des personnages</h2>
          <div className="regles">
            <div className="regle">
              <h3>Un seul dessin</h3>
              <p>
                Le sprite de la carte est le portrait simplifié : même corps, même tête, même accessoire,
                traits plus épais. Bras, textures et décor n’apparaissent qu’en grand.
              </p>
            </div>
            <div className="regle">
              <h3>Une forme primaire</h3>
              <p>
                Rectangle (Cursy), cercle (Root), trapèze (Katia), ovale (Ping), flèche (Don Puntatore),
                triangle (Néko-chan), grille (glitchs). Chacun se reconnaît en aplat à 44 px.
              </p>
            </div>
            <div className="regle">
              <h3>Une couleur de rôle</h3>
              <p>
                Le contour dit qui l’on est : cyan pour Cursy, violet pour les alliés, rouge pour la Famiglia,
                magenta pour les glitchs.
              </p>
            </div>
            <div className="regle">
              <h3>Un visage en ASCII</h3>
              <p>
                Pas de peau : des caractères sur une grille commune de 26 × 16. <code>o_o</code> neutre,{' '}
                <code>^_^</code> joie, <code>\o n o/</code> colère, <code>O o O</code> surprise,{' '}
                <code>-u-</code> suffisant.
              </p>
            </div>
          </div>
          <p>
            <Link to="/personnages/">Voir la planche complète des personnages →</Link>
          </p>
        </section>

        <section className="section" id="mouvement" aria-labelledby="h-mouvement">
          <h2 id="h-mouvement">Mouvement et accessibilité</h2>
          <div className="tableau">
            <table>
              <thead>
                <tr>
                  <th>Règle</th>
                  <th>Application</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mouvement réduit</td>
                  <td>
                    Avec « réduire les animations », le néon reste mais rien ne tremble, ne clignote ni ne
                    défile : hologrammes fixes, glitchs immobiles, texte affiché d’un coup.
                  </td>
                </tr>
                <tr>
                  <td>Parallaxe</td>
                  <td>
                    La ville glisse en couches quand Cursy se déplace, pour donner du relief sans gêner la
                    lecture des cases.
                  </td>
                </tr>
                <tr>
                  <td>Couleur jamais seule</td>
                  <td>
                    Chaque état a aussi une forme ou un texte : étoile pleine ou vide, nom du mode, pointillés
                    des transmissions.
                  </td>
                </tr>
                <tr>
                  <td>Contraste</td>
                  <td>
                    Texte clair sur nuit, texte nuit sur couleur vive (ligne de mode, boutons) : au moins
                    4,5:1 pour le texte.
                  </td>
                </tr>
                <tr>
                  <td>Cibles tactiles</td>
                  <td>Boutons et touches du clavier virtuel d’au moins 44 px.</td>
                </tr>
                <tr>
                  <td>Lignes de balayage</td>
                  <td>Un voile très léger sur l’écran du jeu, jamais sur le texte des pages.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="ecriture" aria-labelledby="h-ecriture">
          <h2 id="h-ecriture">Écriture</h2>
          <div className="regles">
            <div className="regle">
              <h3>Typographie française</h3>
              <p>
                Guillemets « » avec espaces insécables, apostrophe ’, espace insécable avant{' '}
                <code>: ; ? !</code>.
              </p>
            </div>
            <div className="regle">
              <h3>Qui tutoie qui</h3>
              <p>Les alliés tutoient Cursy, l’interface vous vouvoie, Don Puntatore dit « piccolo ».</p>
            </div>
            <div className="regle">
              <h3>Le terminal parle</h3>
              <p>« Patch appliqué », « Délai dépassé », « Crash système… Entrée pour rebooter ».</p>
            </div>
            <div className="regle">
              <h3>Chaque réplique enseigne</h3>
              <p>
                Les jeux de mots viennent de l’informatique, jamais au détriment de la consigne : la touche à
                essayer est toujours dans la réplique.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="pied">
        <div className="wrap">
          Curseur · <Link to="/">Vimopolis</Link> ·{' '}
          <a href="https://github.com/Lunik/Vimopolis">code source</a>
        </div>
      </footer>
    </div>
  );
}
