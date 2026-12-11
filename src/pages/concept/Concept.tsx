import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import { TOKENS } from '../../design/tokens';
import './concept.css';

export default function Concept() {
  usePage(
    'Concept de Curseur',
    'Le concept de Curseur, RPG néon pour apprendre Vim : lore, boucle de jeu, glitchs, simulateurs, quartiers de Vimopolis et direction artistique.'
  );
  return (
    <div className="p-concept">
      <Nav variante="jeu" />
      <main className="page">
        <header className="hero">
          <p className="cmdline">
            <b>:</b>e ~/vimopolis/curseur.vim
          </p>
          <h1>
            Curseur<span className="bloc" aria-hidden="true"></span>
          </h1>
          <p className="accroche">La ville est un terminal. Don Puntatore veut vous imposer la souris.</p>
          <p className="lead">
            Un RPG néon où l’on apprend Vim en jouant. Vimopolis est une ville-terminal&nbsp;: chaque rue est
            une ligne, chaque tour un fichier. La <em>Famiglia Puntatore</em> a mis la main sur le réseau,
            confisqué les flèches et lâché des <em>glitchs</em>, des fautes de frappe vivantes qui rongent les
            mots et coupent les rues. Vous incarnez <strong>Cursy</strong>, un petit curseur, le dernier
            programme qui clignote encore. Vous traversez la ville avec les touches de Vim, vous déboguez les
            glitchs en corrigeant leurs mots, et des simulateurs cachés vous proposent des énigmes
            facultatives qui installent de nouvelles routines.
          </p>
          <div className="fiche">
            <div>
              <b>Genre</b>RPG d’aventure vu de dessus, cyberpunk
            </div>
            <div>
              <b>Public</b>débutants complets à intermédiaires
            </div>
            <div>
              <b>Durée</b>6 quartiers, 8 à 10 heures
            </div>
            <div>
              <b>Support</b>navigateur, clavier physique
            </div>
          </div>
          <div className="actions">
            <Link to="/jeu/" className="btn plein">
              ▶ Jouer
            </Link>
            <a className="btn" href="https://github.com/Lunik/Vimopolis/tree/main/docs">
              Dossier complet (Markdown)
            </a>
          </div>
          <div className="horizon" aria-hidden="true">
            <div></div>
          </div>
        </header>

        {/* ============ DÉMO ============ */}
        <section className="section" aria-labelledby="h-demo">
          <h2 id="h-demo">La démo</h2>
          <p className="intro">
            La démo couvre les deux premiers chapitres, environ 25 minutes. À Petit-Octet&nbsp;: la planque de
            Root, deux glitchs à déboguer, un simulateur à énigme et la traversée du flux de données jusqu’à
            la tour Puntatore. Au District Insertion, ouvert depuis le menu des zones&nbsp;: des rues effacées
            qu’on réécrit lettre par lettre en mode Insertion, deux glitchs et la Boucle infinie, un boss sur
            plusieurs lignes. Les combats utilisent une vraie petite émulation de Vim (<kbd>f</kbd>,{' '}
            <kbd>x</kbd>, <kbd>r</kbd>, <kbd>d</kbd>
            <kbd>w</kbd>, <kbd>c</kbd>
            <kbd>w</kbd>, <kbd>i</kbd>, <kbd>u</kbd>, <kbd>.</kbd>…).
          </p>
          <p>
            <Link to="/jeu/" className="btn">
              ▶ Jouer
            </Link>
          </p>
        </section>

        {/* ============ LORE ============ */}
        <section className="section" aria-labelledby="h-histoire">
          <h2 id="h-histoire">Le lore</h2>
          <div className="deux">
            <p className="intro">
              Vimopolis a été bâtie dans un terminal. Ses habitants sont des programmes, ses rues des lignes,
              ses gratte-ciel des fichiers ouverts. Pendant des décennies, on s’y est déplacé au clavier, vite
              et sans quitter la rangée de repos. Puis la <strong>Famiglia Puntatore</strong>, un clan qui ne
              jure que par le clic, a mis la main sur le réseau. Son parrain, Don Puntatore, a confisqué les
              flèches, promis une souris dans chaque main (moyennant un petit pourcentage), et lâché des{' '}
              <strong>glitchs</strong> pour que personne ne puisse se passer de sa protection.
            </p>
            <p className="intro">
              Vous incarnez <strong>Cursy</strong>, un petit curseur lumineux que la Famiglia n’a pas réussi à
              effacer. Chaque quartier est tenu par une résistance qui garde une part de l’art de Vim. Vous
              installez leurs routines, vous déboguez les rues et vous remontez jusqu’à la Spire de Commande,
              où Don Puntatore vous attend. Le ton est nerveux et plein d’humour de développeur, jamais
              scolaire&nbsp;: on se moque de la souris, pas du joueur.
            </p>
          </div>
          <div className="grille">
            <div className="carte">
              <span className="role">Vous</span>
              <b>Cursy, le curseur</b>
              <p>
                Un petit bloc cyan qui clignote. Cursy ne parle pas, il agit&nbsp;: chaque touche tapée est un
                geste dans la ville.
              </p>
              <span className="ex">
                «&nbsp;Un petit curseur clignote encore. Il n’a aucune intention de s’éteindre.&nbsp;»
              </span>
            </div>
            <div className="carte allie">
              <span className="role">Allié</span>
              <b>Root</b>
              <p>
                L’admin légendaire de Petit-Octet et chef de la résistance. Sweat à capuche taché de sauce,
                queue de cheval, bol de nouilles toujours à portée de main, et Néko-chan, sa waifu
                holographique, qui flotte à côté de lui. On sourit en le voyant, puis on le voit coder&nbsp;:
                personne ne tape plus vite, ni plus juste.
              </p>
              <span className="ex">
                «&nbsp;Néko-chan dit que je devrais dormir. Néko-chan a toujours raison.&nbsp;»
              </span>
            </div>
            <div className="carte allie">
              <span className="role">Alliée</span>
              <b>Camarade Katia</b>
              <p>
                Bricoleuse de l’atelier de patchs, chapka vissée sur la tête et clé à molette à la main. Son
                matériel est moche, lourd et indestructible, et elle répare tout avec un marteau, du ruban
                adhésif et beaucoup de conviction. C’est elle qui installe vos modules.
              </p>
              <span className="ex">
                «&nbsp;Ce qui est simple ne casse pas. Vim, c’est pareil, camarade.&nbsp;»
              </span>
            </div>
            <div className="carte allie">
              <span className="role">Allié</span>
              <b>Ping, farmeur</b>
              <p>
                Farmeur de paquets, il récolte le flux de données jour et nuit et connaît chaque relais. Il
                parle en jargon de MMO et répond toujours, avec un peu de latence.
              </p>
              <span className="ex">«&nbsp;Vim, c’est du farm optimisé.&nbsp;»</span>
            </div>
            <div className="carte ennemi">
              <span className="role">Antagoniste</span>
              <b>Don Puntatore</b>
              <p>
                Parrain de la Famiglia, une IA en forme de flèche de souris, costume rayé et accent de film de
                gangsters. Pour lui, taper est archaïque&nbsp;: tout devrait se cliquer, et lui rapporter sa
                part.
              </p>
              <span className="ex">
                «&nbsp;Tou n’as qu’une seule intégrité. Réfléchis bien, piccolo.&nbsp;»
              </span>
            </div>
          </div>
        </section>

        {/* ============ BOUCLE ============ */}
        <section className="section" aria-labelledby="h-boucle">
          <h2 id="h-boucle">La boucle de jeu</h2>
          <ol className="boucle">
            <li>
              <b>Explorer</b>
              <p>
                La ville se parcourt uniquement avec les touches de Vim. Une rue bloquée signale une routine
                qu’il vous reste à installer.
              </p>
            </li>
            <li>
              <b>Installer</b>
              <p>
                Un allié vous apprend une commande en une scène courte. Elle devient aussitôt une routine dans
                la ville&nbsp;: <kbd>x</kbd> désintègre les blocs corrompus, <kbd>w</kbd> fait bondir
                par-dessus le flux.
              </p>
            </li>
            <li>
              <b>Déboguer</b>
              <p>
                Les glitchs barrent la route. On les bat en réparant leur mot. Moins de frappes, plus de
                dégâts&nbsp;: le combat récompense l’efficacité, pas la vitesse.
              </p>
            </li>
            <li>
              <b>Hacker</b>
              <p>
                Les simulateurs proposent des énigmes en mini-jeu, facultatives mais généreuses&nbsp;:
                routines, implants, raccourcis dans la ville.
              </p>
            </li>
          </ol>
        </section>

        {/* ============ COMBATS ============ */}
        <section className="section" aria-labelledby="h-combats">
          <h2 id="h-combats">Les glitchs et le débogage</h2>
          <div className="deux">
            <div className="bloc-texte">
              <h3>Réparer, c’est frapper</h3>
              <ul>
                <li>
                  Chaque glitch a corrompu un mot. L’écran montre le code source sain&nbsp;: chaque caractère
                  réparé fait baisser sa corruption.
                </li>
                <li>
                  Chaque combat a un objectif&nbsp;: le nombre minimal de frappes, affiché «&nbsp;4 frappes
                  sur 6&nbsp;». Tant que vous restez proche de l’objectif, le glitch attend. Au-delà, le délai
                  expire et il ronge votre intégrité.
                </li>
                <li>
                  Vaincre en atteignant l’objectif de frappes, ou en dessous, donne un débogage parfait et de
                  l’expérience en bonus. On comprend vite que <kbd>d</kbd>
                  <kbd>w</kbd> vaut mieux que cinq <kbd>x</kbd>.
                </li>
                <li>
                  On peut toujours se déconnecter avec <kbd>:</kbd>
                  <kbd>q</kbd>
                  <kbd>!</kbd>. Un crash renvoie à la planque, sans autre pénalité.
                </li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>Une progression de RPG</h3>
              <ul>
                <li>
                  Chaque zone terminée rapporte une étoile d’argent. La finir avec le minimum de frappes
                  possible rapporte l’étoile d’or. Le menu des zones permet de rejouer une zone déjà finie et
                  garde votre record de frappes, pour vous mesurer aux autres joueurs.
                </li>
                <li>
                  L’expérience fait monter de niveau et augmente l’intégrité, donc la marge d’erreur. Un
                  débutant avance en tâtonnant, un expert fait le compte juste.
                </li>
                <li>
                  Les implants s’installent comme des options de <code>.vimrc</code>. L’implant relatif (
                  <code>set relativenumber</code>) affiche les distances dans la marge&nbsp;: vous le trouvez
                  dans la démo.
                </li>
                <li>
                  Le registre des glitchs répertorie chaque espèce avec la commande qui la bat le mieux&nbsp;:
                  un aide-mémoire qu’on a envie de compléter.
                </li>
              </ul>
            </div>
          </div>
          <div className="grille">
            <div className="carte glitch">
              <b>Parasite</b>
              <span className="cmd">
                <kbd>x</kbd> · <kbd>f</kbd> + lettre
              </span>
              <p>Un caractère en trop s’est glissé dans le mot.</p>
              <span className="ex">chqat → chat</span>
            </div>
            <div className="carte glitch">
              <b>Écho</b>
              <span className="cmd">
                <kbd>d</kbd>
                <kbd>w</kbd>
              </span>
              <p>Il répète un mot deux fois.</p>
              <span className="ex">le pont pont → le pont</span>
            </div>
            <div className="carte glitch">
              <b>Lacune</b>
              <span className="cmd">
                <kbd>i</kbd> · <kbd>a</kbd> · <kbd>Échap</kbd>
              </span>
              <p>Il mange des lettres et laisse des trous. Zone 2.</p>
              <span className="ex">la ue est vde → la rue est vide</span>
            </div>
            <div className="carte glitch">
              <b>Tronqueur</b>
              <span className="cmd">
                <kbd>Maj</kbd>+<kbd>i</kbd> · <kbd>Maj</kbd>+<kbd>a</kbd>
              </span>
              <p>Il coupe un mot aux deux bouts. Zone 2.</p>
              <span className="ex">ue sans fi → rue sans fin</span>
            </div>
            <div className="carte glitch">
              <b>Swap</b>
              <span className="cmd">
                <kbd>x</kbd>
                <kbd>p</kbd>
              </span>
              <p>Il échange deux caractères voisins.</p>
              <span className="ex">tarvail → travail</span>
            </div>
            <div className="carte glitch">
              <b>Usurpateur</b>
              <span className="cmd">
                <kbd>c</kbd>
                <kbd>w</kbd> · <kbd>c</kbd>
                <kbd>i</kbd>
                <kbd>w</kbd>
              </span>
              <p>Il remplace un mot entier&nbsp;: il faut le réécrire.</p>
              <span className="ex">le chien miaule → le chat miaule</span>
            </div>
            <div className="carte glitch">
              <b>Inverti</b>
              <span className="cmd">
                <kbd>~</kbd>
              </span>
              <p>Il retourne la casse.</p>
              <span className="ex">pARIS → Paris</span>
            </div>
            <div className="carte glitch">
              <b>Botnet</b>
              <span className="cmd">
                <kbd>.</kbd> · <kbd>q</kbd>
                <kbd>a</kbd>…<kbd>@</kbd>
                <kbd>a</kbd>
              </span>
              <p>La même faute sur dix lignes&nbsp;: une réparation, puis on la rejoue.</p>
              <span className="ex">var ×10 → let ×10</span>
            </div>
          </div>
        </section>

        {/* ============ ÉNIGMES ============ */}
        <section className="section" aria-labelledby="h-enigmes">
          <h2 id="h-enigmes">Les simulateurs</h2>
          <p className="intro">
            Les simulateurs sont des mini-jeux facultatifs, cachés dans la ville. Chacun isole une notion de
            Vim dans une règle simple, avec un objectif de coups et trois étoiles. Les réussir rapporte des
            routines, des implants ou des raccourcis, mais jamais de quoi bloquer la mission principale.
          </p>
          <div className="grille">
            <div className="carte allie">
              <b>Simulateur de bond</b>
              <span className="cmd">
                <kbd>w</kbd> · <kbd>b</kbd> · <kbd>e</kbd> · <kbd>Maj</kbd>+<kbd>w</kbd>
              </span>
              <p>
                Des plateformes-mots au-dessus du vide&nbsp;: bondir de l’une à l’autre sans tomber. Jouable
                dans la démo.
              </p>
            </div>
            <div className="carte allie">
              <b>Le Réacteur</b>
              <span className="cmd">
                <kbd>i</kbd> · <kbd>v</kbd> · <kbd>y</kbd> · <kbd>p</kbd>
              </span>
              <p>
                Une plateforme vue de côté&nbsp;: bâtir en mode Insertion, découper en Visuel, coller une
                passerelle avec <kbd>p</kbd>.
              </p>
            </div>
            <div className="carte allie">
              <b>La Serre hydroponique</b>
              <span className="cmd">
                <kbd>d</kbd> + mouvement · <kbd>d</kbd>
                <kbd>i</kbd>
                <kbd>w</kbd> · <kbd>d</kbd>
                <kbd>i</kbd>
                <kbd>p</kbd> · <kbd>.</kbd>
              </span>
              <p>Tailler les bonnes rangées sans toucher aux jeunes pousses, puis replanter et rejouer.</p>
            </div>
            <div className="carte allie">
              <b>Le Studio du Contrefacteur</b>
              <span className="cmd">golf de frappes</span>
              <p>
                Rendre un fichier identique au modèle en un minimum de frappes, puis battre le fantôme du
                maître.
              </p>
            </div>
            <div className="carte allie">
              <b>Le Club Métronome</b>
              <span className="cmd">réflexes</span>
              <p>
                Un jeu de rythme sur fond de synthwave&nbsp;: atteindre chaque cible en une commande avant le
                temps suivant.
              </p>
            </div>
            <div className="carte allie">
              <b>Les Archives miroir</b>
              <span className="cmd">
                <kbd>/</kbd> · <kbd>n</kbd> · <kbd>*</kbd> · <kbd>%</kbd>
              </span>
              <p>Retrouver un fichier dans des rayonnages infinis avec la recherche, sans marcher.</p>
            </div>
          </div>
        </section>

        {/* ============ VILLE ============ */}
        <section className="section" aria-labelledby="h-monde">
          <h2 id="h-monde">La ville, quartier par quartier</h2>
          <p className="intro">
            Chaque quartier enseigne une famille de commandes et la transforme en routine. L’ordre suit celui
            dans lequel on apprend Vim, et chaque routine rouvre des zones déjà visitées, comme dans un
            metroidvania.
          </p>
          <div className="tableau">
            <table>
              <thead>
                <tr>
                  <th>Quartier</th>
                  <th>Notions de Vim</th>
                  <th>Routine dans la ville</th>
                  <th>Boss</th>
                </tr>
              </thead>
              <tbody>
                <tr className="ici">
                  <td>Petit-Octet (jouable)</td>
                  <td>
                    <kbd>h</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>l</kbd>, comptes, <kbd>x</kbd>, <kbd>r</kbd>,{' '}
                    <kbd>w</kbd> <kbd>b</kbd> <kbd>e</kbd>, <kbd>f</kbd>
                  </td>
                  <td>Se déplacer, désintégrer, bondir par-dessus le flux</td>
                  <td>Le glitch écho</td>
                </tr>
                <tr className="ici">
                  <td>District Insertion (jouable)</td>
                  <td>
                    <kbd>i</kbd> <kbd>a</kbd> <kbd>Maj</kbd>+<kbd>a</kbd> <kbd>Maj</kbd>+<kbd>i</kbd>{' '}
                    <kbd>o</kbd>, <kbd>Échap</kbd>
                  </td>
                  <td>Écrire des passerelles dans les rues effacées, ouvrir des lignes</td>
                  <td>La Boucle infinie, qui n’échappe jamais</td>
                </tr>
                <tr>
                  <td>Marché des Opérateurs</td>
                  <td>
                    <kbd>d</kbd> <kbd>c</kbd> <kbd>y</kbd> + motions, <kbd>i</kbd>
                    <kbd>w</kbd> <kbd>i</kbd>
                    <kbd>p</kbd> <kbd>i</kbd>
                    <kbd>"</kbd>, <kbd>.</kbd>
                  </td>
                  <td>Découper, recâbler, rejouer un geste</td>
                  <td>Le Répétiteur</td>
                </tr>
                <tr>
                  <td>Quartier Visuel</td>
                  <td>
                    <kbd>v</kbd> <kbd>Maj</kbd>+<kbd>v</kbd> <kbd>Ctrl</kbd>+<kbd>v</kbd>, <kbd>p</kbd>,{' '}
                    <kbd>&gt;</kbd>
                  </td>
                  <td>Déplacer des pans entiers d’immeubles</td>
                  <td>Le Bloc-Golem</td>
                </tr>
                <tr>
                  <td>Coffres des Registres</td>
                  <td>
                    <kbd>"</kbd>
                    <kbd>a</kbd>, macros <kbd>q</kbd>
                    <kbd>a</kbd>…<kbd>@</kbd>
                    <kbd>a</kbd>, marques <kbd>m</kbd>
                    <kbd>a</kbd>
                  </td>
                  <td>Mémoires nommées, drone qui rejoue vos gestes</td>
                  <td>L’Archiviste</td>
                </tr>
                <tr>
                  <td>Spire de Commande</td>
                  <td>
                    <kbd>/</kbd>, <code>:s</code>, <code>:g</code>, <code>:normal</code>
                  </td>
                  <td>Se téléporter par recherche, réécrire tout un quartier</td>
                  <td>Don Puntatore</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ============ IDENTITÉ ============ */}
        <section className="section" aria-labelledby="h-identite">
          <h2 id="h-identite">Direction artistique</h2>
          <p className="intro">
            Une ville de nuit en vue de dessus, construite en formes simples qui brillent sur un fond bleu
            nuit. Chaque couleur néon a un seul sens dans le jeu, pour qu’un coup d’œil suffise à lire
            l’écran. L’écran du jeu reste sombre dans les deux thèmes de la page.
          </p>
          <div className="nuancier">
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-cyan)' }}></i>
              <div>
                <b>Cyan</b>
                <span>vous, votre curseur, votre intégrité</span>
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
                <span>ce qui s’active&nbsp;: portes, clés, délai</span>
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
                <span>la réussite, le mode Insertion</span>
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
          </div>
          <div className="deux">
            <div className="bloc-texte">
              <h3>Formes et mouvement</h3>
              <ul>
                <li>
                  Cursy est un bloc qui clignote, comme dans un vrai terminal. Les glitchs sont des amas de
                  pixels qui tremblent et se dédoublent.
                </li>
                <li>
                  Les rues sont bordées de néons, le flux de données coule en traits lumineux, les immeubles
                  s’allument fenêtre par fenêtre.
                </li>
                <li>
                  Des lignes de balayage couvrent l’écran, et la ligne de mode reprend la barre d’état de Vim,
                  colorée selon le mode.
                </li>
                <li>
                  Avec «&nbsp;réduire les animations&nbsp;», le néon reste mais rien ne tremble ni ne
                  clignote.
                </li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>Ton et écriture</h3>
              <ul>
                <li>
                  Le jeu parle comme un terminal de rue&nbsp;: «&nbsp;Patch appliqué&nbsp;», «&nbsp;Délai
                  dépassé&nbsp;», «&nbsp;Crash système… Entrée pour rebooter&nbsp;».
                </li>
                <li>
                  Les alliés vous tutoient, l’interface vous vouvoie. Don Puntatore parle comme un parrain de
                  film («&nbsp;capisce&nbsp;?&nbsp;», «&nbsp;piccolo&nbsp;»), Ping en farmeur de MMO
                  («&nbsp;mon spot&nbsp;», «&nbsp;loot&nbsp;»), Root en vieux geek («&nbsp;Néko-chan l’avait
                  prédit&nbsp;») et la camarade Katia en bricoleuse qui n’a peur de rien («&nbsp;davaï&nbsp;»,
                  «&nbsp;tovarich&nbsp;»).
                </li>
                <li>
                  Les jeux de mots viennent de l’informatique (Root, Ping, octet, flux), jamais au détriment
                  de la consigne&nbsp;: chaque réplique contient la touche à essayer.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ PRODUCTION ============ */}
        <section className="section" aria-labelledby="h-prod">
          <h2 id="h-prod">Pourquoi ça marche, et la suite</h2>
          <div className="deux">
            <div className="bloc-texte">
              <h3>Pourquoi ça marche</h3>
              <ul>
                <li>
                  Le RPG donne une raison de revenir&nbsp;: une ville à libérer, des alliés, un ennemi qu’on a
                  envie de faire taire. Les simulateurs apportent la variété sans casser le rythme.
                </li>
                <li>
                  Chaque commande sert deux fois&nbsp;: comme routine dans la ville et comme arme en combat.
                  On la retient parce qu’on s’en sert.
                </li>
                <li>
                  Les combats entraînent exactement ce qu’on fait dans un vrai éditeur&nbsp;: corriger un
                  texte vite et proprement.
                </li>
                <li>
                  L’intégrité et l’objectif de frappes laissent chacun jouer à son niveau, sans échec
                  bloquant.
                </li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>Prochaines étapes</h3>
              <ul>
                <li>Faire tester ce chapitre à cinq débutants et mesurer où ils bloquent.</li>
                <li>
                  Remplacer l’émulation maison par Neovim embarqué (ou vim.wasm) pour les combats, afin d’être
                  fidèle à 100&nbsp;%.
                </li>
                <li>
                  Ajouter au District Insertion son simulateur, le Réacteur, puis écrire le Marché des
                  Opérateurs.
                </li>
                <li>
                  Composer une bande-son synthwave qui change avec le mode&nbsp;: Normal, Insertion, combat.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
