/* Maquette de la zone 3 : la carte brouillon dessinée par le vrai rendu des tuiles, plus les éléments nouveaux. */
import './i18n';
import { JEU, REGLES, HAUTEUR_CARTE, LARGEUR_CARTE } from './jeu/logique';
import { dessinerTuile, dessinerLogoPuntatore } from './jeu/assets/ville/tuiles';
import { dessinerTuileAnimee } from './jeu/assets/ville/tuiles-animees';
import { COULEURS_VILLE as K, policeMono } from './jeu/assets/ville/palette';
import { eteindre, lueur, rectArrondi } from './jeu/assets/ville/outils';
import { scene } from './jeu/assets/personnages/scene';
import { TOKENS } from './design/tokens';
import { hash } from './commun/hash';

const CARTE = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T,E,,,,,,CCCC,,CCCC,,,,,,T',
  'T.....MMMMTTTTTTTMMMMMTT,T',
  'TTTTTTTTTTTTTTTTTTTTTTTT,T',
  'TP,,,,LLLL,,    ,,,,,,,,,T',
  'TT,TTTMMMMTTTTTMMMMTTTTTTT',
  'T,,,S,,,,,,,,,====,,,,,,,T',
  'T.F..,,,,,,,,,====,,,,,,,T',
  'T.F.F,,,,,,,,,====,,,,,,,T',
  'TD,,,,,,===,==,===,,,,,,,T',
  'TTMMMMTTTTMMMMMMTTTTTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT'
];
const PONT = 'PONT';
const GLITCHS = [
  { id: 'swap', r: 12, c: 20, s: 1 },
  { id: 'usurpateur', r: 7, c: 21, s: 1.1 },
  { id: 'botnet', r: 4, c: 7, s: 1.1 },
  { id: 'repetiteur', r: 4, c: 4, s: 1.6 }
];
const PNJ = [
  { r: 12, c: 3, genre: 'kea' },
  { r: 9, c: 5, genre: 'ping' }
];
const CURSY = { r: 12, c: 2 };

/* Ce que la maquette ajoute : motifs des glitchs (même grammaire que les glitchs existants). */
const MOTIFS: Record<string, [string[], number, number[]]> = {
  swap: [['110011', '111111', '011110', '111111', '110011'], 1, [1, 4]],
  usurpateur: [['0111110', '1111111', '1010101', '1111111', '0110110', '0100010'], 2, [2, 4]],
  botnet: [['1010101', '0111110', '1101011', '0111110', '1010101'], 2, [2, 4]],
  repetiteur: [
    [
      '000111000',
      '001111100',
      '011111110',
      '110101011',
      '111111111',
      '011111110',
      '010111010',
      '110000011',
      '100000001'
    ],
    3,
    [3, 5]
  ]
};

function glitch(g, x, y, s, id, phase) {
  const [P, ey, xs] = MOTIFS[id];
  const w = P[0].length,
    px = s / (w + 1),
    oy = y - (px * P.length) / 2,
    ox = x - (px * w) / 2,
    dx = ((hash(phase, 3) % 3) - 1) * px * 0.3 + px * 0.2;
  for (const [col, off, a] of [
    [TOKENS.perso.magentaSombre, -dx, 0.9],
    [K.magenta, dx, 1]
  ] as [string, number, number][]) {
    g.fillStyle = col;
    g.globalAlpha = a;
    if (a === 1) lueur(g, K.magenta, s * 0.22);
    g.beginPath();
    P.forEach((row, i) => {
      for (let j = 0; j < w; j++)
        if (row[j] === '1') g.rect(ox + j * px + off, oy + i * px, px - 0.6, px - 0.6);
    });
    g.fill();
    eteindre(g);
  }
  g.globalAlpha = 1;
  g.fillStyle = TOKENS.neon.glace;
  lueur(g, TOKENS.neon.glace, s * 0.1);
  g.beginPath();
  xs.forEach(j => g.rect(ox + j * px + px * 0.2 + dx, oy + ey * px + px * 0.2, px * 0.6, px * 0.6));
  g.fill();
  eteindre(g);
}

/* Une caisse de souris invendues : bois sombre, ruban magenta de la Famiglia, une souris au pochoir. */
function caisse(g, r, c, T) {
  const x = c * T,
    y = r * T;
  dessinerTuile(g, ',', r, c, T);
  g.fillStyle = K.bldg2;
  rectArrondi(g, x + T * 0.1, y + T * 0.12, T * 0.8, T * 0.76, 3);
  g.fill();
  g.strokeStyle = K.amber;
  g.lineWidth = 1.5;
  lueur(g, K.amber, 6);
  g.stroke();
  eteindre(g);
  g.strokeStyle = K.edge;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(x + T * 0.1, y + T * 0.5);
  g.lineTo(x + T * 0.9, y + T * 0.5);
  g.stroke();
  g.fillStyle = K.magenta;
  g.globalAlpha = 0.8;
  g.fillRect(x + T * 0.44, y + T * 0.12, T * 0.12, T * 0.76);
  g.globalAlpha = 1;
  /* la souris : un œuf, deux oreilles, une queue */
  g.fillStyle = K.red;
  g.globalAlpha = 0.9;
  g.beginPath();
  g.ellipse(x + T * 0.27, y + T * 0.33, T * 0.09, T * 0.06, 0, 0, 7);
  g.arc(x + T * 0.21, y + T * 0.27, T * 0.03, 0, 7);
  g.fill();
  g.strokeStyle = K.red;
  g.beginPath();
  g.moveTo(x + T * 0.36, y + T * 0.33);
  g.quadraticCurveTo(x + T * 0.42, y + T * 0.42, x + T * 0.38, y + T * 0.44);
  g.stroke();
  g.globalAlpha = 1;
}

/* Une dalle CLIC de la Famiglia : posée sur le vide, rouge et piégée. */
function dalleClic(g, r, c, T, i) {
  const x = c * T,
    y = r * T;
  dessinerTuile(g, ' ', r, c, T);
  g.fillStyle = K.void;
  g.globalAlpha = 0.85;
  g.fillRect(x + T * 0.06, y + T * 0.14, T * 0.88, T * 0.72);
  g.globalAlpha = 1;
  g.strokeStyle = K.red;
  g.lineWidth = 1.5;
  lueur(g, K.red, 10);
  g.strokeRect(x + T * 0.06, y + T * 0.14, T * 0.88, T * 0.72);
  g.font = policeMono(T * 0.5);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = K.red;
  g.fillText('CLIC'[i % 4], x + T / 2, y + T * 0.52);
  eteindre(g);
}

/* Un auvent d’étal du marché, rayé, sur la façade. */
function auvent(g, r, c, T) {
  const x = c * T,
    y = r * T;
  dessinerTuile(g, 'T', r, c, T);
  const cols = [K.magenta, K.amber, K.cyan, K.lime];
  const col = cols[(hash(r, c >> 1) >> 2) % cols.length];
  const haut = CARTE[r - 1]?.[c] === ',' || CARTE[r - 1]?.[c] === '.';
  const y0 = haut ? y : y + T * 0.45;
  for (let i = 0; i < 4; i++) {
    g.fillStyle = i % 2 ? K.bldg : col;
    g.globalAlpha = i % 2 ? 1 : 0.85;
    g.fillRect(x + (i * T) / 4, y0, T / 4, T * 0.3);
  }
  g.globalAlpha = 1;
  g.fillStyle = col;
  lueur(g, col, 8);
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.arc(x + (i + 0.5) * (T / 4), y0 + T * 0.3, T / 8, 0, Math.PI);
    g.fill();
  }
  eteindre(g);
  /* les marchandises sur le comptoir : des touches en vrac */
  g.font = policeMono(T * 0.22);
  g.textAlign = 'center';
  g.fillStyle = K.window;
  g.globalAlpha = 0.85;
  const touches = 'dcyp.wbe';
  g.fillText(touches[hash(c, r) % 8], x + T * 0.3, haut ? y + T * 0.72 : y + T * 0.2);
  g.fillText(touches[hash(r, c + 3) % 8], x + T * 0.7, haut ? y + T * 0.72 : y + T * 0.2);
  g.globalAlpha = 1;
}

function preparerJeu() {
  REGLES.operateurs = {
    relais: null,
    sasFerme: () => true,
    logo: [2.2, 4.0],
    pnj: [],
    glitchs: []
  } as any;
  Object.assign(JEU, {
    zone: 'operateurs',
    M: CARTE.map(l => [...l]),
    lettres: Object.fromEntries([...PONT].map((ch, i) => [`7,${6 + i}`, ch])),
    vivants: {},
    cap: new Set()
  });
}

function dessinerCarte(cv: HTMLCanvasElement, T: number, r0: number) {
  const DPR = 2;
  const W = LARGEUR_CARTE * T,
    H = (HAUTEUR_CARTE - r0) * T;
  cv.width = W * DPR;
  cv.height = H * DPR;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  const g = cv.getContext('2d')!;
  g.setTransform(DPR, 0, 0, DPR, 0, -r0 * T * DPR);
  g.fillStyle = K.void;
  g.fillRect(0, 0, W, HAUTEUR_CARTE * T);
  let iClic = 0;
  for (let r = 0; r < HAUTEUR_CARTE; r++)
    for (let c = 0; c < LARGEUR_CARTE; c++) {
      const t = CARTE[r][c];
      if (t === '=') caisse(g, r, c, T);
      else if (t === 'C') dalleClic(g, r, c, T, iClic++);
      else if (t === 'M') auvent(g, r, c, T);
      else dessinerTuile(g, t, r, c, T);
    }
  for (let r = 0; r < HAUTEUR_CARTE; r++)
    for (let c = 0; c < LARGEUR_CARTE; c++)
      if ('PS'.includes(CARTE[r][c])) dessinerTuileAnimee(g, CARTE[r][c], r, c, 1200, T);
  dessinerLogoPuntatore(g, 2.25 * T, 3.15 * T, T * 0.8);
  for (const m of GLITCHS) glitch(g, (m.c + 0.5) * T, (m.r + 0.5) * T, T * m.s, m.id, m.c);
  for (const p of [...PNJ, { ...CURSY, genre: 'cursy' }]) {
    g.save();
    g.translate(p.c * T, p.r * T);
    g.scale(T / 100, T / 100);
    scene(g, p.genre, { t: 1200, mini: true, fixe: true, k: T / 100, phase: p.c, decalCligne: p.c * 999 });
    g.restore();
  }
  /* étiquettes des lieux */
  const lieux: [number, number, string][] = [
    [4.95, 1.0, 'Halle aux enchères'],
    [4.95, 9.3, 'Allée des CLIC'],
    [7.95, 1.0, 'La Criée'],
    [7.95, 12.0, 'passerelle coupée'],
    [9.05, 6.1, 'Serre'],
    [9.05, 14.0, 'allée aux trois étals'],
    [12.95, 1.0, 'Ascenseur'],
    [12.95, 8.0, 'allée des caisses : d$']
  ];
  g.font = `600 ${Math.round(T * 0.26)}px ${TOKENS.police.dessin}`;
  g.textAlign = 'left';
  g.textBaseline = 'top';
  for (const [r, c, t] of lieux) {
    const w = g.measureText(t).width + T * 0.2;
    g.fillStyle = K.void;
    g.globalAlpha = 0.75;
    g.fillRect(c * T, r * T, w, T * 0.36);
    g.globalAlpha = 1;
    g.fillStyle = K.ice;
    g.fillText(t, c * T + T * 0.1, r * T + T * 0.05);
  }
}

function page() {
  preparerJeu();
  const C = TOKENS;
  document.body.style.cssText = `margin:0;background:${K.void};color:${C.neon.glace};font-family:${C.police.dessin};`;
  const app = document.getElementById('app')!;
  app.innerHTML = `
  <style>
    .p{padding:28px 32px;max-width:1200px} h1{margin:0 0 4px;font-size:26px;color:${K.cyan};text-shadow:0 0 12px ${K.cyan}}
    h2{font-size:15px;letter-spacing:.12em;text-transform:uppercase;color:${K.amber};margin:28px 0 12px}
    .sous{opacity:.7;margin:0 0 18px;font-size:14px} .carte{border:1px solid ${K.grid};box-shadow:0 0 30px #000}
    .rang{display:flex;gap:18px;flex-wrap:wrap} figure{margin:0;text-align:center;background:${K.street};border:1px solid ${K.grid};border-radius:8px;padding:10px;width:170px}
    figcaption{font-size:12px;line-height:1.4;margin-top:6px;opacity:.9} figcaption b{color:${K.magenta}}
    .combat{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:${K.street};border:1px solid ${K.grid};border-radius:8px;padding:16px;max-width:760px}
    pre{margin:0;font-size:15px;line-height:1.5} .src{color:${K.magenta}} .tgt{color:${K.lime}} .t{font-size:11px;opacity:.7;text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px}
    .hud{grid-column:1/3;display:flex;gap:18px;font-size:13px;border-top:1px solid ${K.grid};padding-top:10px} .hud span b{color:${K.cyan}}
  </style>
  <div class="p">
    <h1>Marché des Opérateurs · zone 3</h1>
    <p class="sous">Maquette brouillon, dessinée avec le rendu du jeu. Du sud (ascenseur) au nord (Halle aux enchères).</p>
    <canvas id="carte" class="carte"></canvas>
    <h2>Éléments nouveaux</h2>
    <div class="rang" id="tuiles"></div>
    <h2>Les glitchs du quartier</h2>
    <div class="rang" id="glitchs"></div>
    <h2>Combat de boss · le Répétiteur</h2>
    <div class="combat">
      <div><div class="t">flux corrompu</div><pre class="src">etal("souris")
etal("souris")
etal("souris")
etal("souris")
fermer()</pre></div>
      <div><div class="t">code source sain</div><pre class="tgt">etal("clavier")
etal("clavier")
etal("clavier")
ouvrir()</pre></div>
      <div class="hud"><span>objectif <b>28 frappes</b></span><span>registre <b>"</b> etal("souris")</span><span>route : dd · ci"clavier⎋ · j. · j. · j0 · cwouvrir⎋</span></div>
    </div>
  </div>`;
  dessinerCarte(document.getElementById('carte') as HTMLCanvasElement, 44, 3);
  const tuiles = document.getElementById('tuiles')!;
  const glitchsEl = document.getElementById('glitchs')!;
  const ajoute = (el: HTMLElement, id: string, quoi: string) => {
    const f = document.createElement('figure');
    const cv = document.createElement('canvas');
    const S = 120;
    cv.width = cv.height = S * 2;
    cv.style.width = cv.style.height = S + 'px';
    const g = cv.getContext('2d')!;
    g.scale(2, 2);
    if (['caisse', 'clic', 'auvent', 'pont'].includes(id)) {
      const T = 60;
      g.translate(
        30 - (id === 'pont' ? 6 : id === 'auvent' ? 2 : 0) * T,
        30 - (id === 'auvent' ? 13 : 7) * T
      );
      if (id === 'caisse') caisse(g, 7, 0, T);
      if (id === 'clic') dalleClic(g, 7, 0, T, 0);
      if (id === 'auvent') auvent(g, 13, 2, T);
      if (id === 'pont') dessinerTuile(g, 'L', 7, 6, T);
    } else glitch(g, S / 2, S / 2, S * 0.72, id, 2);
    f.appendChild(cv);
    const cap = document.createElement('figcaption');
    cap.innerHTML = quoi;
    f.appendChild(cap);
    el.appendChild(f);
  };
  ajoute(
    tuiles,
    'caisse',
    '<b>Caisse de souris</b><br>une file = un mot : <code>dw</code><br>jusqu’au bout : <code>d$</code>'
  );
  ajoute(tuiles, 'clic', '<b>Dalle CLIC</b><br>posée sur le vide : <code>cw</code>, puis <code>.</code>');
  ajoute(tuiles, 'pont', '<b>Tronçon « PONT »</b><br>à copier : <code>yw</code>, puis <code>p</code>');
  ajoute(tuiles, 'auvent', '<b>Auvent d’étal</b><br>décor du marché');
  ajoute(glitchsEl, 'swap', '<b>Swap</b><br>le tarvail paie<br>objectif 4 · <code>xp</code>');
  ajoute(glitchsEl, 'usurpateur', '<b>Usurpateur</b><br>le mulot gagne<br>objectif 11 · <code>cw</code>');
  ajoute(glitchsEl, 'botnet', '<b>Botnet</b><br>clic ×4<br>objectif 8 · <code>.</code>');
  ajoute(glitchsEl, 'repetiteur', '<b>Le Répétiteur</b> (boss)<br>commissaire-priseur<br>objectif 28');
}
page();
