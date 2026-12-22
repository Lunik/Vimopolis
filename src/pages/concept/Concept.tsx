import { Link } from 'react-router-dom';
import { usePage } from '../../commun/page';
import { Nav } from '../../commun/Nav';
import { TOKENS } from '../../design/tokens';
import { Trans, useTranslation } from 'react-i18next';
import './concept.css';

export default function Concept() {
  const { t } = useTranslation();
  usePage('concept.page');
  return (
    <div className="p-concept">
      <Nav variante="jeu" />
      <main className="page">
        <header className="hero">
          <p className="cmdline">
            <Trans i18nKey="concept.Concept.1" components={{ b: <b /> }} />
          </p>
          <h1>
            <Trans
              i18nKey="concept.Concept.2"
              components={{ span: <span className="bloc" aria-hidden="true" /> }}
            />
          </h1>
          <p className="accroche">{t('concept.Concept.3')}</p>
          <p className="lead">
            <Trans i18nKey="concept.Concept.4" components={{ em: <em />, strong: <strong /> }} />
          </p>
          <div className="fiche">
            <div>
              <Trans i18nKey="concept.Concept.5" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="concept.Concept.6" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="concept.Concept.7" components={{ b: <b /> }} />
            </div>
            <div>
              <Trans i18nKey="concept.Concept.8" components={{ b: <b /> }} />
            </div>
          </div>
          <div className="actions">
            <Link to="/jeu/" className="btn plein">
              {t('concept.Concept.9')}
            </Link>
            <a className="btn" href="https://github.com/Lunik/Vimopolis/tree/main/docs">
              {t('concept.Concept.10')}
            </a>
          </div>
          <div className="horizon" aria-hidden="true">
            <div></div>
          </div>
        </header>

        {/* ============ DÉMO ============ */}
        <section className="section" aria-labelledby="h-demo">
          <h2 id="h-demo">{t('concept.Concept.11')}</h2>
          <p className="intro">
            <Trans i18nKey="concept.Concept.12" components={{ kbd: <kbd /> }} />
          </p>
          <p>
            <Link to="/jeu/" className="btn">
              {t('concept.Concept.13')}
            </Link>
          </p>
        </section>

        {/* ============ LORE ============ */}
        <section className="section" aria-labelledby="h-histoire">
          <h2 id="h-histoire">{t('concept.Concept.14')}</h2>
          <div className="deux">
            <p className="intro">
              <Trans i18nKey="concept.Concept.15" components={{ strong: <strong /> }} />
            </p>
            <p className="intro">
              <Trans i18nKey="concept.Concept.16" components={{ strong: <strong /> }} />
            </p>
          </div>
          <div className="grille">
            <div className="carte">
              <span className="role">{t('concept.Concept.17')}</span>
              <b>{t('concept.Concept.18')}</b>
              <p>{t('concept.Concept.19')}</p>
              <span className="ex">{t('concept.Concept.20')}</span>
            </div>
            <div className="carte allie">
              <span className="role">{t('concept.Concept.21')}</span>
              <b>{t('concept.Concept.22')}</b>
              <p>{t('concept.Concept.23')}</p>
              <span className="ex">{t('concept.Concept.24')}</span>
            </div>
            <div className="carte allie">
              <span className="role">{t('concept.Concept.25')}</span>
              <b>{t('concept.Concept.26')}</b>
              <p>{t('concept.Concept.27')}</p>
              <span className="ex">{t('concept.Concept.28')}</span>
            </div>
            <div className="carte allie">
              <span className="role">{t('concept.Concept.29')}</span>
              <b>{t('concept.Concept.30')}</b>
              <p>{t('concept.Concept.31')}</p>
              <span className="ex">{t('concept.Concept.32')}</span>
            </div>
            <div className="carte ennemi">
              <span className="role">{t('concept.Concept.33')}</span>
              <b>{t('concept.Concept.34')}</b>
              <p>{t('concept.Concept.35')}</p>
              <span className="ex">{t('concept.Concept.36')}</span>
            </div>
          </div>
        </section>

        {/* ============ BOUCLE ============ */}
        <section className="section" aria-labelledby="h-boucle">
          <h2 id="h-boucle">{t('concept.Concept.37')}</h2>
          <ol className="boucle">
            <li>
              <b>{t('concept.Concept.38')}</b>
              <p>{t('concept.Concept.39')}</p>
            </li>
            <li>
              <b>{t('concept.Concept.40')}</b>
              <p>
                <Trans i18nKey="concept.Concept.41" components={{ kbd: <kbd /> }} />
              </p>
            </li>
            <li>
              <b>{t('concept.Concept.42')}</b>
              <p>{t('concept.Concept.43')}</p>
            </li>
            <li>
              <b>{t('concept.Concept.44')}</b>
              <p>{t('concept.Concept.45')}</p>
            </li>
          </ol>
        </section>

        {/* ============ COMBATS ============ */}
        <section className="section" aria-labelledby="h-combats">
          <h2 id="h-combats">{t('concept.Concept.46')}</h2>
          <div className="deux">
            <div className="bloc-texte">
              <h3>{t('concept.Concept.47')}</h3>
              <ul>
                <li>{t('concept.Concept.48')}</li>
                <li>{t('concept.Concept.49')}</li>
                <li>
                  <Trans i18nKey="concept.Concept.50" components={{ kbd: <kbd /> }} />
                </li>
                <li>
                  <Trans i18nKey="concept.Concept.51" components={{ kbd: <kbd /> }} />
                </li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>{t('concept.Concept.52')}</h3>
              <ul>
                <li>{t('concept.Concept.53')}</li>
                <li>{t('concept.Concept.54')}</li>
                <li>
                  <Trans i18nKey="concept.Concept.55" components={{ code: <code /> }} />
                </li>
                <li>{t('concept.Concept.56')}</li>
              </ul>
            </div>
          </div>
          <div className="grille">
            <div className="carte glitch">
              <b>{t('concept.Concept.57')}</b>
              <span className="cmd">
                <Trans i18nKey="concept.Concept.58" components={{ kbd: <kbd /> }} />
              </span>
              <p>{t('concept.Concept.59')}</p>
              <span className="ex">{t('concept.Concept.60')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.61')}</b>
              <span className="cmd">
                <kbd>d</kbd>
                <kbd>w</kbd>
              </span>
              <p>{t('concept.Concept.62')}</p>
              <span className="ex">{t('concept.Concept.63')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.64')}</b>
              <span className="cmd">
                <kbd>i</kbd> · <kbd>a</kbd> · <kbd>{t('concept.Concept.65')}</kbd>
              </span>
              <p>{t('concept.Concept.66')}</p>
              <span className="ex">{t('concept.Concept.67')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.68')}</b>
              <span className="cmd">
                <kbd>{t('concept.Concept.69')}</kbd>+<kbd>i</kbd> · <kbd>{t('concept.Concept.70')}</kbd>+
                <kbd>a</kbd>
              </span>
              <p>{t('concept.Concept.71')}</p>
              <span className="ex">{t('concept.Concept.72')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.73')}</b>
              <span className="cmd">
                <kbd>x</kbd>
                <kbd>p</kbd>
              </span>
              <p>{t('concept.Concept.74')}</p>
              <span className="ex">{t('concept.Concept.75')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.76')}</b>
              <span className="cmd">
                <kbd>c</kbd>
                <kbd>w</kbd> · <kbd>c</kbd>
                <kbd>i</kbd>
                <kbd>w</kbd>
              </span>
              <p>{t('concept.Concept.77')}</p>
              <span className="ex">{t('concept.Concept.78')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.79')}</b>
              <span className="cmd">
                <kbd>~</kbd>
              </span>
              <p>{t('concept.Concept.80')}</p>
              <span className="ex">{t('concept.Concept.81')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.82')}</b>
              <span className="cmd">
                <kbd>.</kbd> · <kbd>q</kbd>
                <kbd>a</kbd>…<kbd>@</kbd>
                <kbd>a</kbd>
              </span>
              <p>{t('concept.Concept.83')}</p>
              <span className="ex">{t('concept.Concept.84')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.170')}</b>
              <span className="cmd">
                <kbd>2</kbd>
                <kbd>d</kbd>
                <kbd>d</kbd> · <kbd>p</kbd>
              </span>
              <p>{t('concept.Concept.171')}</p>
              <span className="ex">{t('concept.Concept.172')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.173')}</b>
              <span className="cmd">
                <kbd>2</kbd>
                <kbd>y</kbd>
                <kbd>y</kbd> · <kbd>{t('concept.Concept.174')}</kbd>+<kbd>p</kbd>
              </span>
              <p>{t('concept.Concept.175')}</p>
              <span className="ex">{t('concept.Concept.176')}</span>
            </div>
            <div className="carte glitch">
              <b>{t('concept.Concept.177')}</b>
              <span className="cmd">
                <kbd>&quot;</kbd>
                <kbd>0</kbd>
                <kbd>p</kbd>
              </span>
              <p>{t('concept.Concept.178')}</p>
              <span className="ex">{t('concept.Concept.179')}</span>
            </div>
          </div>
        </section>

        {/* ============ ÉNIGMES ============ */}
        <section className="section" aria-labelledby="h-enigmes">
          <h2 id="h-enigmes">{t('concept.Concept.85')}</h2>
          <p className="intro">{t('concept.Concept.86')}</p>
          <div className="grille">
            <div className="carte allie">
              <b>{t('concept.Concept.87')}</b>
              <span className="cmd">
                <kbd>w</kbd> · <kbd>b</kbd> · <kbd>e</kbd> · <kbd>{t('concept.Concept.88')}</kbd>+<kbd>w</kbd>
              </span>
              <p>{t('concept.Concept.89')}</p>
            </div>
            <div className="carte allie">
              <b>{t('concept.Concept.90')}</b>
              <span className="cmd">
                <kbd>i</kbd> · <kbd>v</kbd> · <kbd>y</kbd> · <kbd>p</kbd>
              </span>
              <p>
                <Trans i18nKey="concept.Concept.91" components={{ kbd: <kbd /> }} />
              </p>
            </div>
            <div className="carte allie">
              <b>{t('concept.Concept.92')}</b>
              <span className="cmd">
                <Trans i18nKey="concept.Concept.93" components={{ kbd: <kbd /> }} />
              </span>
              <p>{t('concept.Concept.94')}</p>
            </div>
            <div className="carte allie">
              <b>{t('concept.Concept.95')}</b>
              <span className="cmd">{t('concept.Concept.96')}</span>
              <p>{t('concept.Concept.97')}</p>
            </div>
            <div className="carte allie">
              <b>{t('concept.Concept.98')}</b>
              <span className="cmd">{t('concept.Concept.99')}</span>
              <p>{t('concept.Concept.100')}</p>
            </div>
            <div className="carte allie">
              <b>{t('concept.Concept.101')}</b>
              <span className="cmd">
                <kbd>/</kbd> · <kbd>n</kbd> · <kbd>*</kbd> · <kbd>%</kbd>
              </span>
              <p>{t('concept.Concept.102')}</p>
            </div>
          </div>
        </section>

        {/* ============ VILLE ============ */}
        <section className="section" aria-labelledby="h-monde">
          <h2 id="h-monde">{t('concept.Concept.103')}</h2>
          <p className="intro">{t('concept.Concept.104')}</p>
          <div className="tableau">
            <table>
              <thead>
                <tr>
                  <th>{t('concept.Concept.105')}</th>
                  <th>{t('concept.Concept.106')}</th>
                  <th>{t('concept.Concept.107')}</th>
                  <th>{t('concept.Concept.108')}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="ici">
                  <td>{t('concept.Concept.109')}</td>
                  <td>
                    <Trans i18nKey="concept.Concept.110" components={{ kbd: <kbd /> }} />
                  </td>
                  <td>{t('concept.Concept.111')}</td>
                  <td>{t('concept.Concept.112')}</td>
                </tr>
                <tr className="ici">
                  <td>{t('concept.Concept.113')}</td>
                  <td>
                    <kbd>i</kbd> <kbd>a</kbd> <kbd>{t('concept.Concept.114')}</kbd>+<kbd>a</kbd>{' '}
                    <kbd>{t('concept.Concept.115')}</kbd>+<kbd>i</kbd> <kbd>o</kbd>,{' '}
                    <kbd>{t('concept.Concept.116')}</kbd>
                  </td>
                  <td>{t('concept.Concept.117')}</td>
                  <td>{t('concept.Concept.118')}</td>
                </tr>
                <tr className="ici">
                  <td>{t('concept.Concept.119')}</td>
                  <td>
                    <Trans i18nKey="concept.Concept.120" components={{ kbd: <kbd /> }} />
                  </td>
                  <td>{t('concept.Concept.121')}</td>
                  <td>{t('concept.Concept.122')}</td>
                </tr>
                <tr className="ici">
                  <td>{t('concept.Concept.123')}</td>
                  <td>
                    <kbd>v</kbd> <kbd>{t('concept.Concept.124')}</kbd>+<kbd>v</kbd>{' '}
                    <kbd>{t('concept.Concept.125')}</kbd>+<kbd>v</kbd>, <kbd>~</kbd>, <kbd>&gt;</kbd>{' '}
                    <kbd>&lt;</kbd>
                  </td>
                  <td>{t('concept.Concept.126')}</td>
                  <td>{t('concept.Concept.127')}</td>
                </tr>
                <tr className="ici">
                  <td>{t('concept.Concept.128')}</td>
                  <td>
                    <Trans i18nKey="concept.Concept.129" components={{ kbd: <kbd /> }} />
                  </td>
                  <td>{t('concept.Concept.130')}</td>
                  <td>{t('concept.Concept.131')}</td>
                </tr>
                <tr>
                  <td>{t('concept.Concept.132')}</td>
                  <td>
                    <kbd>/</kbd>, <code>:s</code>, <code>:g</code>, <code>{t('concept.Concept.133')}</code>
                  </td>
                  <td>{t('concept.Concept.134')}</td>
                  <td>{t('concept.Concept.135')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ============ IDENTITÉ ============ */}
        <section className="section" aria-labelledby="h-identite">
          <h2 id="h-identite">{t('concept.Concept.136')}</h2>
          <p className="intro">{t('concept.Concept.137')}</p>
          <div className="nuancier">
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-cyan)' }}></i>
              <div>
                <b>{t('concept.Concept.138')}</b>
                <span>{t('concept.Concept.139')}</span>
                <code>{TOKENS.neon.cyan}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-magenta)' }}></i>
              <div>
                <b>{t('concept.Concept.140')}</b>
                <span>{t('concept.Concept.141')}</span>
                <code>{TOKENS.neon.magenta}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-ambre)' }}></i>
              <div>
                <b>{t('concept.Concept.142')}</b>
                <span>{t('concept.Concept.143')}</span>
                <code>{TOKENS.neon.ambre}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-violet)' }}></i>
              <div>
                <b>{t('concept.Concept.144')}</b>
                <span>{t('concept.Concept.145')}</span>
                <code>{TOKENS.neon.violet}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-lime)' }}></i>
              <div>
                <b>{t('concept.Concept.146')}</b>
                <span>{t('concept.Concept.147')}</span>
                <code>{TOKENS.neon.lime}</code>
              </div>
            </div>
            <div className="teinte">
              <i style={{ '--c': 'var(--neon-rouge)' }}></i>
              <div>
                <b>{t('concept.Concept.148')}</b>
                <span>{t('concept.Concept.149')}</span>
                <code>{TOKENS.neon.rouge}</code>
              </div>
            </div>
          </div>
          <div className="deux">
            <div className="bloc-texte">
              <h3>{t('concept.Concept.150')}</h3>
              <ul>
                <li>{t('concept.Concept.151')}</li>
                <li>{t('concept.Concept.152')}</li>
                <li>{t('concept.Concept.153')}</li>
                <li>{t('concept.Concept.154')}</li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>{t('concept.Concept.155')}</h3>
              <ul>
                <li>{t('concept.Concept.156')}</li>
                <li>{t('concept.Concept.157')}</li>
                <li>{t('concept.Concept.158')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ PRODUCTION ============ */}
        <section className="section" aria-labelledby="h-prod">
          <h2 id="h-prod">{t('concept.Concept.159')}</h2>
          <div className="deux">
            <div className="bloc-texte">
              <h3>{t('concept.Concept.160')}</h3>
              <ul>
                <li>{t('concept.Concept.161')}</li>
                <li>{t('concept.Concept.162')}</li>
                <li>{t('concept.Concept.163')}</li>
                <li>{t('concept.Concept.164')}</li>
              </ul>
            </div>
            <div className="bloc-texte">
              <h3>{t('concept.Concept.165')}</h3>
              <ul>
                <li>{t('concept.Concept.166')}</li>
                <li>{t('concept.Concept.167')}</li>
                <li>{t('concept.Concept.168')}</li>
                <li>{t('concept.Concept.169')}</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
