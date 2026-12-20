import { useEffect, useRef, useState } from 'react';
import { Nav } from '../../commun/Nav';
import { usePage } from '../../commun/page';
import { EcouterTheme, useArretApercu } from '../../commun/Ecouter';
import { RM } from '../../commun/mouvement';
import { PERSOS } from '../../jeu/assets/personnages';
import { Perso, type PropsPerso } from '../../jeu/affichage/personnages/Perso';
import { useImage } from '../../jeu/affichage/rendu/boucle';
import { TOKENS, alpha } from '../../design/tokens';
import { Trans, useTranslation } from 'react-i18next';
import './personnages.css';

const ORDRE = ['cursy', 'root', 'kea', 'ping', 'puntatore', 'neko', 'glitchs'];
/* Les expressions ; leur nom : personnages.expressions.<expression>. */
const EXPRS = ['neutre', 'joie', 'colere', 'surprise', 'suffisant'];
/* [personnage, qui parle (sa voix dans le jeu, et la clé de son nom : personnages.holos.<qui>), en hologramme] */
const HOLOS: [string, string, boolean][] = [
  ['root', 'root-holo', true],
  ['kea', 'katia-holo', true],
  ['ping', 'ping', true],
  ['puntatore', 'puntatore-holo', true],
  ['neko', 'neko-holo', true],
  ['systeme', 'systeme', false],
  ['systeme', 'terminal-root', false],
  ['systeme', 'borne', true],
  ['systeme', 'simulateur', false],
  ['systeme', 'butin', false],
  ['systeme', 'sas', false]
];

/* Les textes de la fiche d’un personnage (personnages.fiches.<id>). */
interface Fiche {
  nom: string;
  court: string;
  forme: string;
  role: string;
  essence: string;
  signes: [string, string][];
  palette: string[];
  ligne: string;
}
function useFiches() {
  const { t } = useTranslation();
  return (id: string) => t(`personnages.fiches.${id}`, { returnObjects: true }) as unknown as Fiche;
}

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
  const { t: tr } = useTranslation(),
    fiche = useFiches();
  const [choix, setChoix] = useState('cursy'),
    [expr, setExpr] = useState(PERSOS.cursy.expr),
    [holo, setHolo] = useState(false);
  const [t0, setT0] = useState(() => performance.now());
  const [ref, t] = useHorloge<HTMLDivElement>();
  useEffect(() => setT0(performance.now()), [choix, expr, holo]);
  const p = PERSOS[choix],
    f = fiche(choix);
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
          titre={tr('personnages.portraitDe', { nom: f.nom })}
        />
        <div className="dlg">
          <b>{f.nom + (holo ? tr('personnages.holo') : '')}</b>
          <p>
            <Replique txt={f.ligne} n={RM ? Infinity : Math.floor((t - t0) / 22)} />
          </p>
          <span className="suite">
            <Trans i18nKey="personnages.Apercu.1" components={{ kbd: <kbd /> }} />
          </span>
        </div>
      </div>
      <div className="commandes">
        <div className="groupe" role="group" aria-label={tr('personnages.groupePersonnage')}>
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
              {fiche(id).court}
            </button>
          ))}
        </div>
        <div className="groupe" role="group" aria-label={tr('personnages.groupeExpression')}>
          {EXPRS.map(e => (
            <button
              key={e}
              type="button"
              aria-pressed={e === expr}
              disabled={choix === 'glitchs'}
              onClick={() => setExpr(e)}
            >
              {tr('personnages.expressions.' + e)}
            </button>
          ))}
        </div>
        <div className="groupe">
          <button type="button" aria-pressed={holo} onClick={() => setHolo(!holo)}>
            {tr('personnages.Apercu.2')}
          </button>
        </div>
      </div>
    </>
  );
}

export default function Personnages() {
  usePage('personnages.page');
  useArretApercu();
  const { t: tr } = useTranslation(),
    fiche = useFiches();
  return (
    <div className="p-personnages">
      <Nav variante="jeu" />
      <section className="band">
        <div className="wrap">
          <div className="tete">
            <div>
              <h1>{tr('personnages.Personnages.1')}</h1>
              <p>{tr('personnages.Personnages.2')}</p>
            </div>
          </div>
          <Apercu />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>{tr('personnages.Personnages.3')}</h2>
          <div className="regles">
            <div className="regle">
              <h3>{tr('personnages.Personnages.4')}</h3>
              <p>{tr('personnages.Personnages.5')}</p>
            </div>
            <div className="regle">
              <h3>{tr('personnages.Personnages.6')}</h3>
              <p>{tr('personnages.Personnages.7')}</p>
            </div>
            <div className="regle">
              <h3>{tr('personnages.Personnages.8')}</h3>
              <p>{tr('personnages.Personnages.9')}</p>
            </div>
            <div className="regle">
              <h3>{tr('personnages.Personnages.10')}</h3>
              <p>
                <Trans i18nKey="personnages.Personnages.11" components={{ code: <code /> }} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>{tr('personnages.Personnages.12')}</h2>
          <div className="fiches">
            {ORDRE.map(id => {
              const p = PERSOS[id],
                f = fiche(id);
              return (
                <article key={id} className="fiche" style={{ '--c': p.c }}>
                  <Vivant className="grand" id={id} titre={tr('personnages.portraitDe', { nom: f.nom })} />
                  <div>
                    <h3>{f.nom}</h3>
                    <div className="role">{f.role}</div>
                    <p>{f.essence}</p>
                    <ul>
                      {f.signes.map(([a, b]) => (
                        <li key={a}>
                          <Trans
                            i18nKey="personnages.signe"
                            values={{ nom: a, texte: b }}
                            components={{ b: <b /> }}
                          />
                        </li>
                      ))}
                    </ul>
                    <div className="palette">
                      {p.palette!.map((c, i) => (
                        <span key={c}>
                          <i style={{ background: c }}></i>
                          {f.palette[i]} {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="echelles">
                    <div className="echelle">
                      <span className="boite">
                        <Vivant
                          className="tuile"
                          id={id}
                          mini
                          tuile
                          titre={tr('personnages.surLaCarteDe', { nom: f.nom })}
                        />
                      </span>
                      {tr('personnages.Personnages.13')}
                    </div>
                    <div className="echelle">
                      <Vivant
                        className="x3"
                        id={id}
                        mini
                        titre={tr('personnages.carteAgrandieDe', { nom: f.nom })}
                      />
                      {tr('personnages.Personnages.14')}
                    </div>
                    <div className="echelle">
                      <Vivant
                        className="x3"
                        id={id}
                        mini
                        sil
                        titre={tr('personnages.silhouetteDe', { nom: f.nom })}
                      />
                      {tr('personnages.Personnages.15')}
                    </div>
                    {id !== 'glitchs' && (
                      <div className="expr">
                        {EXPRS.map(e => (
                          <div key={e} className="echelle">
                            <Vivant
                              id={id}
                              expr={e}
                              titre={tr('personnages.expressionDe', {
                                nom: f.nom,
                                expression: tr('personnages.expressions.' + e).toLowerCase()
                              })}
                            />
                            {tr('personnages.expressions.' + e)}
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
          <h2>{tr('personnages.Personnages.16')}</h2>
          <p className="legende">{tr('personnages.Personnages.17')}</p>
          <div className="holos">
            {HOLOS.map(([id, locuteur, h]) => (
              <div
                key={locuteur}
                className={'holo-carte' + (h ? '' : ' plein')}
                style={{ '--c': PERSOS[id].c }}
              >
                <Vivant id={id} holo={h} qui={locuteur} titre={tr('personnages.holos.' + locuteur)} />
                <b>{tr('personnages.holos.' + locuteur)}</b>
                {tr(h ? 'personnages.transmission' : 'personnages.voixSysteme')}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>{tr('personnages.Personnages.18')}</h2>
          <div className="troupe">
            <Rang taille={44} mini label={tr('personnages.Personnages.19')} />
            <p className="legende">{tr('personnages.Personnages.20')}</p>
            <Rang taille={44} mini sil label={tr('personnages.Personnages.21')} />
            <p className="legende">{tr('personnages.Personnages.22')}</p>
            <Rang taille={140} mini={false} label={tr('personnages.Personnages.23')} />
            <p className="legende">{tr('personnages.Personnages.24')}</p>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <h2>{tr('personnages.son.titre')}</h2>
          <p className="legende">{tr('personnages.son.intro')}</p>
          <div className="regles">
            <div className="regle">
              <h3>{tr('personnages.son.noms.root')}</h3>
              <p>{tr('personnages.son.root')}</p>
              <EcouterTheme theme="perso:root" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.neko')}</h3>
              <p>{tr('personnages.son.neko')}</p>
              <EcouterTheme theme="perso:neko" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.katia')}</h3>
              <p>{tr('personnages.son.katia')}</p>
              <EcouterTheme theme="perso:katia" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.ping')}</h3>
              <p>{tr('personnages.son.ping')}</p>
              <EcouterTheme theme="perso:ping" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.puntatore')}</h3>
              <p>{tr('personnages.son.puntatore')}</p>
              <EcouterTheme theme="perso:puntatore" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.glitch')}</h3>
              <p>{tr('personnages.son.glitch')}</p>
              <EcouterTheme theme="perso:glitch" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
            <div className="regle">
              <h3>{tr('personnages.son.noms.systeme')}</h3>
              <p>{tr('personnages.son.systeme')}</p>
              <EcouterTheme theme="perso:systeme" couche="ville" label={tr('personnages.son.ecouter')} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
