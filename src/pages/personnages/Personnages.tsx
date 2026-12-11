import { useEffect, useRef, useState } from 'react';
import { Nav } from '../../commun/Nav';
import { usePage } from '../../commun/page';
import { RM } from '../../commun/mouvement';
import { PERSOS } from '../../jeu/assets/personnages';
import { Perso, type PropsPerso } from '../../jeu/affichage/personnages/Perso';
import { useImage } from '../../jeu/affichage/rendu/boucle';
import { TOKENS, alpha } from '../../design/tokens';
import './personnages.css';

const ORDRE = ['cursy', 'root', 'kea', 'ping', 'puntatore', 'neko', 'glitchs'];
const EXPRS = [
  ['neutre', 'Neutre'],
  ['joie', 'Joie'],
  ['colere', 'Colère'],
  ['surprise', 'Surprise'],
  ['suffisant', 'Suffisant']
];
const HOLOS: [string, string, boolean][] = [
  ['root', 'Root · holo', true],
  ['kea', 'Camarade Katia · holo', true],
  ['ping', 'Ping · holo', true],
  ['puntatore', 'Don Puntatore · holo', true],
  ['neko', 'Néko-chan · holo', true],
  ['systeme', '// Système', false],
  ['systeme', 'Borne holo', true],
  ['systeme', 'Simulateur de bond', false],
  ['systeme', 'Butin', false],
  ['systeme', 'Sas de la tour', false]
];

/* L’horloge des dessins, à 30 images par seconde au plus, et seulement tant que l’élément est à l’écran. */
function useHorloge<T extends Element>() {
  const ref = useRef<T>(null),
    [visible, setVisible] = useState(false),
    [t, setT] = useState(() => performance.now()),
    dernier = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useImage(
    now => {
      if (now - dernier.current > 33) {
        dernier.current = now;
        setT(now);
      }
    },
    5,
    visible && !RM
  );
  return [ref, t] as const;
}

/* Un personnage qui vit (clignement, respiration, hologramme) quand il est visible. */
function Vivant({ className, ...p }: Omit<PropsPerso, 't'>) {
  const [ref, t] = useHorloge<HTMLSpanElement>();
  return (
    <span ref={ref} className={'vivant ' + (className || '')}>
      <Perso {...p} t={t} />
    </span>
  );
}

/* Une rangée de toute la troupe, à la taille de la carte ou des portraits. */
function Rang({ taille, mini, sil, label }: { taille: number; mini: boolean; sil?: boolean; label: string }) {
  const [ref, t] = useHorloge<HTMLDivElement>(),
    pas = taille * (mini ? 1.25 : 1.08);
  return (
    <div className="rang" ref={ref} role="img" aria-label={label}>
      <div className={'rang-ligne' + (mini && !sil ? ' carte' : '')} style={{ gap: pas - taille }}>
        {ORDRE.map(id => (
          <Perso
            key={id}
            id={id}
            t={t}
            mini={mini}
            sil={sil}
            sansCligne
            style={{ width: taille, height: taille }}
          />
        ))}
      </div>
    </div>
  );
}

/* Le décor de l’aperçu : une rue de Petit-Octet assombrie. */
function Fond() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current!;
    const peindre = () => {
      const W = c.clientWidth,
        H = c.clientHeight,
        dpr = devicePixelRatio || 1;
      c.width = W * dpr;
      c.height = H * dpr;
      const g = c.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = TOKENS.nuit.fond;
      g.fillRect(0, 0, W, H);
      const T = 44;
      let s = 7;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let x = 0; x < W; x += T)
        for (let y = 0; y < H; y += T) {
          g.fillStyle = (x / T + y / T) % 2 ? TOKENS.planche.case : TOKENS.planche.caseAlt;
          g.fillRect(x, y, T, T);
        }
      for (let i = 0; i < 9; i++) {
        const bx = Math.floor((rnd() * W) / T) * T,
          bw = T * (2 + Math.floor(rnd() * 3)),
          bh = T * (1 + Math.floor(rnd() * 2)),
          by = Math.floor((rnd() * (H * 0.55)) / T) * T;
        g.fillStyle = TOKENS.planche.decor;
        g.fillRect(bx, by, bw, bh);
        g.fillStyle = TOKENS.planche.decorClair;
        g.fillRect(bx, by, bw, 8);
        g.fillStyle = alpha(TOKENS.neon.glace, 0.28);
        for (let wx = bx + 8; wx < bx + bw - 8; wx += 12)
          for (let wy = by + 16; wy < by + bh - 6; wy += 12) if (rnd() > 0.35) g.fillRect(wx, wy, 5, 4);
      }
      g.fillStyle = alpha(TOKENS.neon.cyan, 0.18);
      g.fillRect(W * 0.62, 0, T * 2.2, H);
      g.fillStyle = alpha(TOKENS.nuit.profonde, 0.55);
      g.fillRect(0, 0, W, H);
    };
    const ro = new ResizeObserver(peindre);
    ro.observe(c.parentElement!);
    return () => ro.disconnect();
  }, []);
  return <canvas className="fond" ref={cv} aria-hidden="true"></canvas>;
}

/* Les répliques marquent les touches entre accolades ; la machine à écrire ne coupe jamais une touche en deux. */
function Replique({ txt, n }: { txt: string; n: number }) {
  const vis = txt.length <= n ? txt : txt.slice(0, n).replace(/\{[^}]*$/, '');
  return (
    <>
      {vis
        .split(/\{([^{}]+)\}/)
        .map((x, i) => (i % 2 ? [...x].map((c, j) => <kbd key={i + '-' + j}>{c}</kbd>) : x))}
    </>
  );
}

/* L’aperçu : le portrait en grand au-dessus de la vraie boîte de dialogue du jeu. */
function Apercu() {
  const [choix, setChoix] = useState('cursy'),
    [expr, setExpr] = useState(PERSOS.cursy.expr),
    [holo, setHolo] = useState(false);
  const [t0, setT0] = useState(() => performance.now());
  const [ref, t] = useHorloge<HTMLDivElement>();
  useEffect(() => setT0(performance.now()), [choix, expr, holo]);
  const p = PERSOS[choix];
  return (
    <>
      <div className={'apercu' + (holo ? ' holo' : '')} ref={ref} style={{ '--couleur-perso': p.c }}>
        <Fond />
        <Perso
          className="portrait"
          id={choix}
          t={t}
          expr={expr}
          seule
          holo={holo}
          titre={`Portrait de ${p.nom}`}
        />
        <div className="dlg">
          <b>{p.nom + (holo ? ' · holo' : '')}</b>
          <p>
            <Replique txt={p.ligne!} n={RM ? Infinity : Math.floor((t - t0) / 22)} />
          </p>
          <span className="suite">
            <kbd>j</kbd> ou <kbd>Entrée</kbd> ▾
          </span>
        </div>
      </div>
      <div className="commandes">
        <div className="groupe" role="group" aria-label="Personnage">
          {ORDRE.map(id => (
            <button
              key={id}
              type="button"
              aria-pressed={id === choix}
              onClick={() => {
                setChoix(id);
                setExpr(PERSOS[id].expr);
              }}
            >
              <Vivant id={id} mini compagne={false} />
              {PERSOS[id].nom.replace('Camarade ', '')}
            </button>
          ))}
        </div>
        <div className="groupe" role="group" aria-label="Expression">
          {EXPRS.map(([e, n]) => (
            <button
              key={e}
              type="button"
              aria-pressed={e === expr}
              disabled={choix === 'glitchs'}
              onClick={() => setExpr(e)}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="groupe">
          <button type="button" aria-pressed={holo} onClick={() => setHolo(!holo)}>
            Transmission holo
          </button>
        </div>
      </div>
    </>
  );
}

export default function Personnages() {
  usePage(
    'Personnages de Curseur',
    'Planche de character design de Curseur : Cursy, Root, Katia, Ping, Don Puntatore, Néko-chan et les glitchs.'
  );
  return (
    <div className="p-personnages">
      <Nav variante="jeu" />
      <section className="band">
        <div className="wrap">
          <div className="tete">
            <div>
              <h1>Personnages de Curseur</h1>
              <p>
                Chaque habitant de Vimopolis est un programme&nbsp;: un corps en bloc, un écran pour visage,
                un accessoire qu’on reconnaît à 44&nbsp;pixels. Le portrait de dialogue et le sprite de la
                carte sortent du même dessin.
              </p>
            </div>
          </div>
          <Apercu />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>Quatre règles du trait</h2>
          <div className="regles">
            <div className="regle">
              <h3>Un seul dessin</h3>
              <p>
                Le sprite de la carte est le portrait simplifié&nbsp;: même corps, même tête, même accessoire
                signature, traits plus épais. Bras, textures, bouche et décor n’apparaissent qu’en grand.
              </p>
            </div>
            <div className="regle">
              <h3>Une forme primaire</h3>
              <p>
                Chacun tient dans une forme simple, qui doit se reconnaître en aplat à 44&nbsp;px&nbsp;:
                rectangle (Cursy), cercle (Root), trapèze (Katia), ovale (Ping), flèche (Puntatore), triangle
                (Néko), grille (glitchs).
              </p>
            </div>
            <div className="regle">
              <h3>Une couleur de rôle</h3>
              <p>
                Le contour dit qui l’on est&nbsp;: cyan pour Cursy, violet pour les alliés, rouge pour la
                Famiglia, magenta pour les glitchs. Yeux et accessoires des alliés sont en glace. L’ambre
                (interactif) et le lime (réussite) appartiennent à l’interface&nbsp;: aucun personnage ne les
                porte.
              </p>
            </div>
            <div className="regle">
              <h3>Un visage en ASCII</h3>
              <p>
                Pas de peau&nbsp;: des caractères, posés sur une grille commune de 26&nbsp;×&nbsp;16, yeux au
                même tiers, même police pour tous. <code>o_o</code> neutre, <code>^_^</code> joie,{' '}
                <code>{'\\o n o/'}</code> colère, <code>O o O</code> surprise, <code>-u-</code> suffisant,{' '}
                <code>-_-</code> au clignement. Aucun écran&nbsp;: les caractères se posent directement sur le
                personnage. Sur la carte, seuls les deux yeux restent.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>Fiches</h2>
          <div className="fiches">
            {ORDRE.map(id => {
              const p = PERSOS[id];
              return (
                <article key={id} className="fiche" style={{ '--c': p.c }}>
                  <Vivant className="grand" id={id} titre={`Portrait de ${p.nom}`} />
                  <div>
                    <h3>{p.nom}</h3>
                    <div className="role">{p.role}</div>
                    <p>{p.essence}</p>
                    <ul>
                      {p.signes!.map(([a, b]) => (
                        <li key={a}>
                          <b>{a}</b> : {b}
                        </li>
                      ))}
                    </ul>
                    <div className="palette">
                      {p.palette!.map(([c, n]) => (
                        <span key={c}>
                          <i style={{ background: c }}></i>
                          {n} {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="echelles">
                    <div className="echelle">
                      <span className="boite">
                        <Vivant className="tuile" id={id} mini tuile titre={`${p.nom} sur la carte`} />
                      </span>
                      sur la carte
                    </div>
                    <div className="echelle">
                      <Vivant className="x3" id={id} mini titre={`${p.nom}, version carte agrandie`} />
                      carte ×2
                    </div>
                    <div className="echelle">
                      <Vivant className="x3" id={id} mini sil titre={`Silhouette de ${p.nom}`} />
                      silhouette
                    </div>
                    {id !== 'glitchs' && (
                      <div className="expr">
                        {EXPRS.map(([e, n]) => (
                          <div key={e} className="echelle">
                            <Vivant id={id} expr={e} titre={`${p.nom}, ${n.toLowerCase()}`} />
                            {n}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>En transmission</h2>
          <p className="legende">
            Quand un personnage intervient à distance, au milieu du dialogue d’un autre, il apparaît en
            hologramme&nbsp;: même dessin, mais teinté de sa couleur, traversé de lignes de balayage et d’une
            bande lumineuse, avec un scintillement, des tranches qui sautent comme un signal perturbé, un
            faisceau et un socle de projecteur. La boîte de dialogue passe en pointillés. Néko-chan est déjà
            un hologramme&nbsp;: elle garde son rendu. Les voix sans visage parlent par un moniteur, projeté
            lui aussi quand c’est une borne holo.
          </p>
          <div className="holos">
            {HOLOS.map(([id, nom, h]) => (
              <div key={nom} className={'holo-carte' + (h ? '' : ' plein')} style={{ '--c': PERSOS[id].c }}>
                <Vivant id={id} holo={h} nom={nom} titre={nom} />
                <b>{nom}</b>
                {h ? 'transmission' : 'voix du système'}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>La troupe à l’échelle</h2>
          <div className="troupe">
            <Rang taille={44} mini label="Tous les personnages à la taille de la carte" />
            <p className="legende">
              À la taille réelle d’une case de la carte (44&nbsp;px). Root déborde de sa case, Cursy est le
              plus petit et le seul en inverse vidéo.
            </p>
            <Rang taille={44} mini sil label="Toutes les silhouettes à la taille de la carte" />
            <p className="legende">
              Le test des formes primaires&nbsp;: en aplat, à 44&nbsp;px, chacun doit se lire seul. Rectangle,
              cercle à casque, trapèze à chapka, ovale à sac à dos, flèche à feutre, triangle à oreilles,
              grille de pixels.
            </p>
            <Rang taille={140} mini={false} label="Tous les personnages à la taille des portraits" />
            <p className="legende">Les mêmes, à la taille des portraits de dialogue.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
