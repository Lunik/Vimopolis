import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import { EcouterSon, EcouterTheme, useArretApercu } from '../../commun/Ecouter';
import { TOKENS, alpha } from '../../design/tokens';
import { Trans, useTranslation } from 'react-i18next';
import './design.css';

export default function Design() {
  const { t } = useTranslation();
  usePage('design.page');
  useArretApercu();
  return (
    <div className="p-commun p-design">
      <Nav variante="site" />
      <main className="wrap">
        <header className="titre">
          <h1>{t('design.Design.1')}</h1>
          <p className="intro">{t('design.Design.2')}</p>
          <nav className="sommaire" aria-label={t('design.sommaire')}>
            <a href="#palette">{t('design.Design.3')}</a>
            <a href="#typo">{t('design.Design.4')}</a>
            <a href="#touches">{t('design.Design.5')}</a>
            <a href="#dialogues">{t('design.Design.6')}</a>
            <a href="#interface">{t('design.Design.7')}</a>
            <a href="#personnages">{t('design.Design.8')}</a>
            <a href="#mouvement">{t('design.Design.9')}</a>
            <a href="#son">{t('design.son.nav')}</a>
            <a href="#ecriture">{t('design.Design.10')}</a>
          </nav>
        </header>

        <section className="section" id="palette" aria-labelledby="h-palette">
          <h2 id="h-palette">{t('design.Design.11')}</h2>
          <p className="intro">{t('design.Design.12')}</p>
          <div className="nuancier">
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-cyan)' }}></i>
              <div>
                <b>{t('design.Design.13')}</b>
                <span>{t('design.Design.14')}</span>
                <code>{TOKENS.neon.cyan}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-magenta)' }}></i>
              <div>
                <b>{t('design.Design.15')}</b>
                <span>{t('design.Design.16')}</span>
                <code>{TOKENS.neon.magenta}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-ambre)' }}></i>
              <div>
                <b>{t('design.Design.17')}</b>
                <span>{t('design.Design.18')}</span>
                <code>{TOKENS.neon.ambre}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-violet)' }}></i>
              <div>
                <b>{t('design.Design.19')}</b>
                <span>{t('design.Design.20')}</span>
                <code>{TOKENS.neon.violet}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-lime)' }}></i>
              <div>
                <b>{t('design.Design.21')}</b>
                <span>{t('design.Design.22')}</span>
                <code>{TOKENS.neon.lime}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-rouge)' }}></i>
              <div>
                <b>{t('design.Design.23')}</b>
                <span>{t('design.Design.24')}</span>
                <code>{TOKENS.neon.rouge}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-glace)' }}></i>
              <div>
                <b>{t('design.Design.25')}</b>
                <span>{t('design.Design.26')}</span>
                <code>{TOKENS.neon.glace}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--nuit-profonde)' }}></i>
              <div>
                <b>{t('design.Design.27')}</b>
                <span>{t('design.Design.28')}</span>
                <code>{TOKENS.nuit.profonde}</code>
              </div>
            </div>
          </div>
          <p className="note">
            <Trans
              i18nKey="design.Design.29"
              values={{
                corps: TOKENS.perso.corps,
                corpsClair: TOKENS.perso.corpsClair,
                fourrure: TOKENS.perso.fourrure
              }}
              components={{ code: <code /> }}
            />
          </p>
        </section>

        <section className="section" id="typo" aria-labelledby="h-typo">
          <h2 id="h-typo">{t('design.Design.30')}</h2>
          <div className="grille2">
            <div className="specimen">
              <span className="nom">{t('design.Design.31')}</span>
              <span
                className="grand"
                style={{
                  fontFamily: 'var(--police-titre)',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '.04em'
                }}
              >
                {t('design.Design.32')}
              </span>
              <p className="legende">{t('design.Design.33')}</p>
            </div>
            <div className="specimen">
              <span className="nom">{t('design.Design.34')}</span>
              <span className="grand" style={{ fontFamily: 'var(--police-texte)' }}>
                {t('design.Design.35')}
              </span>
              <p className="legende">{t('design.Design.36')}</p>
            </div>
            <div className="specimen">
              <span className="nom">{t('design.Design.37')}</span>
              <span className="grand" style={{ fontFamily: 'var(--police-mono)' }}>
                o_o ^_^ -u-
              </span>
              <p className="legende">{t('design.Design.38')}</p>
            </div>
          </div>
        </section>

        <section className="section" id="touches" aria-labelledby="h-touches">
          <h2 id="h-touches">{t('design.Design.39')}</h2>
          <p className="intro">
            <Trans i18nKey="design.Design.40" components={{ kbd: <kbd /> }} />
          </p>
          <div className="ecran">
            <div className="grille2">
              <p>
                <kbd>6</kbd>
                <kbd>j</kbd> <span className="legende">{t('design.Design.41')}</span>
              </p>
              <p>
                <kbd>{t('design.Design.42')}</kbd> <span className="legende">{t('design.Design.43')}</span>
              </p>
              <p>
                <kbd>{t('design.Design.44')}</kbd>
                <kbd>k</kbd> <span className="legende">{t('design.Design.45')}</span>
              </p>
              <p>
                <kbd>d</kbd>
                <kbd>w</kbd> · <kbd>:</kbd>
                <kbd>q</kbd>
                <kbd>!</kbd> <span className="legende">{t('design.Design.46')}</span>
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="dialogues" aria-labelledby="h-dialogues">
          <h2 id="h-dialogues">{t('design.Design.47')}</h2>
          <p className="intro">
            <Trans i18nKey="design.Design.48" components={{ kbd: <kbd /> }} />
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
              <b>{t('design.Design.49')}</b>
              <Trans i18nKey="design.Design.50" components={{ kbd: <kbd /> }} />
              <span className="suite">
                <Trans i18nKey="design.Design.52" components={{ kbd: <kbd /> }} />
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
              <b>{t('design.Design.53')}</b>
              {t('design.Design.54')}
              <span className="suite">
                <Trans i18nKey="design.Design.55" components={{ kbd: <kbd /> }} />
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
              <b>{t('design.Design.56')}</b>
              {t('design.Design.57')}
              <span className="suite">
                <Trans i18nKey="design.Design.58" components={{ kbd: <kbd /> }} />
              </span>
            </div>
            <p className="legende">
              <Trans i18nKey="design.Design.59" components={{ code: <code /> }} />
            </p>
          </div>
        </section>

        <section className="section" id="interface" aria-labelledby="h-interface">
          <h2 id="h-interface">{t('design.Design.60')}</h2>
          <div className="ecran">
            <div className="hud">
              <span>
                <Trans i18nKey="design.Design.61" components={{ b: <b /> }} />
              </span>
              <span>
                <Trans
                  i18nKey="design.Design.62"
                  components={{ span: <span className="int" />, i: <i />, i2: <i className="vide" /> }}
                />
              </span>
              <span>
                <Trans i18nKey="design.Design.63" components={{ b: <b /> }} />
              </span>
              <span>
                <Trans i18nKey="design.Design.64" components={{ b: <b /> }} />
              </span>
            </div>
            <p className="legende">{t('design.Design.65')}</p>
            <div className="hud">
              <span>
                <Trans i18nKey="design.Design.112" components={{ b: <b /> }} />
              </span>
              <span>
                <Trans i18nKey="design.Design.113" components={{ b: <b /> }} />
              </span>
            </div>
            <p className="legende">{t('design.Design.114')}</p>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-cyan)' }}>
              <span className="m">{t('design.Design.66')}</span>
              <span className="pos">12,7</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-magenta)' }}>
              <span className="m">{t('design.Design.67')}</span>
              <span className="pos">{t('design.Design.68')}</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-lime)' }}>
              <span className="m">{t('design.Design.69')}</span>
              <span className="pos">1,4</span>
            </div>
            <div className="ligne-mode" style={{ '--c': 'var(--neon-ambre)' }}>
              <span className="m">{t('design.Design.70')}</span>
              <span className="pos">{t('design.Design.71')}</span>
            </div>
            <p className="legende">{t('design.Design.72')}</p>
            <div className="etoiles">
              <span>
                <Trans i18nKey="design.Design.73" components={{ span: <span className="et argent" /> }} />
              </span>
              <span>
                <Trans i18nKey="design.Design.74" components={{ span: <span className="et or" /> }} />
              </span>
              <span>
                <Trans i18nKey="design.Design.75" components={{ span: <span className="et" /> }} />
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
            <p className="legende">{t('design.Design.76')}</p>
          </div>
        </section>

        <section className="section" id="personnages" aria-labelledby="h-perso">
          <h2 id="h-perso">{t('design.Design.77')}</h2>
          <div className="regles">
            <div className="regle">
              <h3>{t('design.Design.78')}</h3>
              <p>{t('design.Design.79')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.80')}</h3>
              <p>{t('design.Design.81')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.82')}</h3>
              <p>{t('design.Design.83')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.84')}</h3>
              <p>
                <Trans i18nKey="design.Design.85" components={{ code: <code /> }} />
              </p>
            </div>
          </div>
          <p>
            <Link to="/personnages/">{t('design.Design.86')}</Link>
          </p>
        </section>

        <section className="section" id="mouvement" aria-labelledby="h-mouvement">
          <h2 id="h-mouvement">{t('design.Design.87')}</h2>
          <div className="tableau">
            <table>
              <thead>
                <tr>
                  <th>{t('design.Design.88')}</th>
                  <th>{t('design.Design.89')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('design.Design.90')}</td>
                  <td>{t('design.Design.91')}</td>
                </tr>
                <tr>
                  <td>{t('design.Design.92')}</td>
                  <td>{t('design.Design.93')}</td>
                </tr>
                <tr>
                  <td>{t('design.Design.94')}</td>
                  <td>{t('design.Design.95')}</td>
                </tr>
                <tr>
                  <td>{t('design.Design.96')}</td>
                  <td>{t('design.Design.97')}</td>
                </tr>
                <tr>
                  <td>{t('design.Design.98')}</td>
                  <td>{t('design.Design.99')}</td>
                </tr>
                <tr>
                  <td>{t('design.Design.100')}</td>
                  <td>{t('design.Design.101')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="son" aria-labelledby="h-son">
          <h2 id="h-son">{t('design.son.titre')}</h2>
          <p className="intro">{t('design.son.intro')}</p>
          <div className="regles">
            <div className="regle">
              <h3>{t('design.son.r1t')}</h3>
              <p>{t('design.son.r1d')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.son.r2t')}</h3>
              <p>{t('design.son.r2d')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.son.r3t')}</h3>
              <p>{t('design.son.r3d')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.son.r4t')}</h3>
              <p>{t('design.son.r4d')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.son.r5t')}</h3>
              <p>{t('design.son.r5d')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.son.r6t')}</h3>
              <p>{t('design.son.r6d')}</p>
            </div>
          </div>
          <h3>{t('design.son.ecouter.titre')}</h3>
          <p>{t('design.son.ecouter.intro')}</p>
          <div>
            <h4>{t('design.son.ecouter.themes')}</h4>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.menu')}</strong>
              <EcouterTheme theme="menu" couche="titre" label={t('design.son.ecouter.couches.titre')} />
              <EcouterTheme theme="menu" couche="menu" label={t('design.son.ecouter.couches.menu')} />
            </div>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.bas-tampon')}</strong>
              <EcouterTheme theme="bas-tampon" couche="ville" label={t('design.son.ecouter.couches.ville')} />
              <EcouterTheme
                theme="bas-tampon"
                couche="insertion"
                label={t('design.son.ecouter.couches.insertion')}
              />
              <EcouterTheme
                theme="bas-tampon"
                couche="combat"
                label={t('design.son.ecouter.couches.combat')}
              />
            </div>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.insertion')}</strong>
              <EcouterTheme theme="insertion" couche="ville" label={t('design.son.ecouter.couches.ville')} />
              <EcouterTheme
                theme="insertion"
                couche="insertion"
                label={t('design.son.ecouter.couches.insertion')}
              />
              <EcouterTheme
                theme="insertion"
                couche="combat"
                label={t('design.son.ecouter.couches.combat')}
              />
            </div>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.operateurs')}</strong>
              <EcouterTheme theme="operateurs" couche="ville" label={t('design.son.ecouter.couches.ville')} />
              <EcouterTheme
                theme="operateurs"
                couche="insertion"
                label={t('design.son.ecouter.couches.insertion')}
              />
              <EcouterTheme
                theme="operateurs"
                couche="combat"
                label={t('design.son.ecouter.couches.combat')}
              />
              <EcouterTheme theme="operateurs" couche="boss" label={t('design.son.ecouter.couches.boss')} />
            </div>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.visuel')}</strong>
              <EcouterTheme theme="visuel" couche="ville" label={t('design.son.ecouter.couches.ville')} />
              <EcouterTheme
                theme="visuel"
                couche="insertion"
                label={t('design.son.ecouter.couches.insertion')}
              />
              <EcouterTheme theme="visuel" couche="combat" label={t('design.son.ecouter.couches.combat')} />
              <EcouterTheme theme="visuel" couche="boss" label={t('design.son.ecouter.couches.boss')} />
            </div>
            <div className="rang-ecoute">
              <strong>{t('design.son.ecouter.registres')}</strong>
              <EcouterTheme theme="registres" couche="ville" label={t('design.son.ecouter.couches.ville')} />
              <EcouterTheme
                theme="registres"
                couche="insertion"
                label={t('design.son.ecouter.couches.insertion')}
              />
              <EcouterTheme
                theme="registres"
                couche="combat"
                label={t('design.son.ecouter.couches.combat')}
              />
              <EcouterTheme theme="registres" couche="boss" label={t('design.son.ecouter.couches.boss')} />
            </div>
            <h4>{t('design.son.ecouter.bruitages')}</h4>
            <div className="liste-ecoute">
              <EcouterSon son="pas" label={t('design.son.ecouter.sons.pas')} />
              <EcouterSon son="bond" label={t('design.son.ecouter.sons.bond')} />
              <EcouterSon son="mur" label={t('design.son.ecouter.sons.mur')} />
              <EcouterSon son="erreur" label={t('design.son.ecouter.sons.erreur')} />
              <EcouterSon son="dalle" label={t('design.son.ecouter.sons.dalle')} />
              <EcouterSon son="insEntree" label={t('design.son.ecouter.sons.insEntree')} />
              <EcouterSon son="insSortie" label={t('design.son.ecouter.sons.insSortie')} />
              <EcouterSon son="commande" label={t('design.son.ecouter.sons.commande')} />
              <EcouterSon son="eclat" label={t('design.son.ecouter.sons.eclat')} />
              <EcouterSon son="plouf" label={t('design.son.ecouter.sons.plouf')} />
              <EcouterSon son="coup" label={t('design.son.ecouter.sons.coup')} />
              <EcouterSon son="morsure" label={t('design.son.ecouter.sons.morsure')} />
              <EcouterSon son="fuite" label={t('design.son.ecouter.sons.fuite')} />
              <EcouterSon son="menu" label={t('design.son.ecouter.sons.menu')} />
              <EcouterSon son="choix" label={t('design.son.ecouter.sons.choix')} />
              <EcouterSon son="retour" label={t('design.son.ecouter.sons.retour')} />
              <EcouterSon son="replique" label={t('design.son.ecouter.sons.replique')} />
              <EcouterSon son="cle" label={t('design.son.ecouter.sons.cle')} />
              <EcouterSon son="niveau" label={t('design.son.ecouter.sons.niveau')} />
              <EcouterSon son="etoile" label={t('design.son.ecouter.sons.etoile')} />
              <EcouterSon son="etoileOr" label={t('design.son.ecouter.sons.etoileOr')} />
              <EcouterSon son="alerte" label={t('design.son.ecouter.sons.alerte')} />
              <EcouterSon son="frappe" label={t('design.son.ecouter.sons.frappe')} />
              <EcouterSon son="touche" label={t('design.son.ecouter.sons.touche')} />
            </div>
            <h4>{t('design.son.ecouter.jingles')}</h4>
            <div className="liste-ecoute">
              <EcouterSon jingle="zoneDebut" label={t('design.son.ecouter.jing.zoneDebut')} />
              <EcouterSon jingle="victoire" label={t('design.son.ecouter.jing.victoire')} />
              <EcouterSon jingle="defaite" label={t('design.son.ecouter.jing.defaite')} />
              <EcouterSon jingle="zoneFinie" label={t('design.son.ecouter.jing.zoneFinie')} />
              <EcouterSon jingle="titre" label={t('design.son.ecouter.jing.titre')} />
            </div>
          </div>
        </section>

        <section className="section" id="ecriture" aria-labelledby="h-ecriture">
          <h2 id="h-ecriture">{t('design.Design.102')}</h2>
          <div className="regles">
            <div className="regle">
              <h3>{t('design.Design.103')}</h3>
              <p>
                <Trans i18nKey="design.Design.104" components={{ code: <code /> }} />
              </p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.105')}</h3>
              <p>{t('design.Design.106')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.107')}</h3>
              <p>{t('design.Design.108')}</p>
            </div>
            <div className="regle">
              <h3>{t('design.Design.109')}</h3>
              <p>{t('design.Design.110')}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="pied">
        <div className="wrap">
          <Trans
            i18nKey="design.Design.111"
            components={{ lien: <Link to="/" />, a: <a href="https://github.com/Lunik/Vimopolis" /> }}
          />
        </div>
      </footer>
    </div>
  );
}
