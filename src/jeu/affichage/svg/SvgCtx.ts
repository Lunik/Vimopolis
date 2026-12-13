/* SvgCtx : un contexte de dessin qui parle le sous-ensemble du canvas 2D utilisé par les personnages,
   et produit des nœuds SVG au lieu de pixels. Les dessins restent écrits une seule fois (assets/personnages),
   et deviennent des composants SVG vectoriels, nets à toutes les tailles et animables.

   Couvert : save/restore, translate/scale/rotate/setTransform, chemins (moveTo, lineTo, courbes,
   arc, ellipse, rect, roundRect), fill/stroke/fillRect/strokeRect, fillText, clip, globalAlpha,
   lueurs (shadowColor/shadowBlur, rendues par un filtre SVG), lineCap/lineJoin. */

import { TOKENS } from '../../../design/tokens';

export interface Noeud {
  t: string;
  a: Record<string, string | number | undefined>;
  e?: Noeud[];
  x?: string;
}
type Matrice = [number, number, number, number, number, number];

interface Etat {
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  globalAlpha: number;
  shadowColor: string;
  shadowBlur: number;
  lineCap: string;
  lineJoin: string;
  font: string;
  textAlign: string;
  textBaseline: string;
  m: Matrice;
  clip: string | null;
}

/* Matrices affines, comme celles du canvas : [a, b, c, d, e, f]. */
const ID: Matrice = [1, 0, 0, 1, 0, 0];
const mul = (a: Matrice, b: Matrice): Matrice => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4],
  a[1] * b[4] + a[3] * b[5] + a[5]
];

const n = (v: number) => Math.round(v * 1000) / 1000;
const P2 = Math.PI * 2;
export const FLOU = typeof devicePixelRatio === 'number' ? 1 / Math.min(2, devicePixelRatio || 1) : 1;

export class SvgCtx {
  private s: Etat = {
    fillStyle: TOKENS.nuit.noir,
    strokeStyle: TOKENS.nuit.noir,
    lineWidth: 1,
    globalAlpha: 1,
    shadowColor: 'transparent',
    shadowBlur: 0,
    lineCap: 'butt',
    lineJoin: 'miter',
    font: '10px sans-serif',
    textAlign: 'start',
    textBaseline: 'alphabetic',
    m: ID,
    clip: null
  };
  private pile: Etat[] = [];
  private d = '';
  private dm: Matrice = ID;
  /* Abscisse du dernier point du chemin : null tant que le chemin n’a pas commencé. */
  private px: number | null = null;
  private n = 0;
  private filtres = new Map<string, string>();
  readonly defs: Noeud[] = [];
  readonly sortie: Noeud[] = [];
  globalCompositeOperation = 'source-over';
  /* flou : les lueurs du canvas se mesuraient en pixels de l’écran ; on les ramène en pixels CSS. */
  constructor(
    private prefixe: string,
    private flou = FLOU,
    /* zone : le cadre [x, y, largeur, hauteur], dans le repère de la page, où les lueurs sont calculées. Plus il est serré,
       moins le navigateur floute de pixels : un personnage n’a besoin que de son portrait et d’une marge. */
    private zone?: [number, number, number, number]
  ) {}

  /* --- état --- */
  get fillStyle() {
    return this.s.fillStyle;
  }
  set fillStyle(v) {
    this.s.fillStyle = v;
  }
  get strokeStyle() {
    return this.s.strokeStyle;
  }
  set strokeStyle(v) {
    this.s.strokeStyle = v;
  }
  get lineWidth() {
    return this.s.lineWidth;
  }
  set lineWidth(v) {
    this.s.lineWidth = v;
  }
  get globalAlpha() {
    return this.s.globalAlpha;
  }
  set globalAlpha(v) {
    this.s.globalAlpha = v;
  }
  get shadowColor() {
    return this.s.shadowColor;
  }
  set shadowColor(v) {
    this.s.shadowColor = v;
  }
  get shadowBlur() {
    return this.s.shadowBlur;
  }
  set shadowBlur(v) {
    this.s.shadowBlur = v;
  }
  get lineCap() {
    return this.s.lineCap;
  }
  set lineCap(v) {
    this.s.lineCap = v;
  }
  get lineJoin() {
    return this.s.lineJoin;
  }
  set lineJoin(v) {
    this.s.lineJoin = v;
  }
  get font() {
    return this.s.font;
  }
  set font(v) {
    this.s.font = v;
  }
  get textAlign() {
    return this.s.textAlign;
  }
  set textAlign(v) {
    this.s.textAlign = v;
  }
  get textBaseline() {
    return this.s.textBaseline;
  }
  set textBaseline(v) {
    this.s.textBaseline = v;
  }

  save() {
    this.pile.push({ ...this.s });
  }

  restore() {
    const e = this.pile.pop();
    if (e) this.s = e;
  }

  setLineDash() {
    /* non utilisé par les personnages */
  }

  /* --- repère --- */
  translate(x: number, y: number) {
    this.s.m = mul(this.s.m, [1, 0, 0, 1, x, y]);
  }

  scale(x: number, y: number) {
    this.s.m = mul(this.s.m, [x, 0, 0, y, 0, 0]);
  }

  rotate(a: number) {
    const c = Math.cos(a),
      s = Math.sin(a);
    this.s.m = mul(this.s.m, [c, s, -s, c, 0, 0]);
  }

  transform(a: number, b: number, c: number, d: number, e: number, f: number) {
    this.s.m = mul(this.s.m, [a, b, c, d, e, f]);
  }

  setTransform(a: number, b: number, c: number, d: number, e: number, f: number) {
    this.s.m = [a, b, c, d, e, f];
  }

  /* --- chemins (en coordonnées locales, posées avec le repère du beginPath) --- */
  beginPath() {
    this.d = '';
    this.dm = this.s.m;
    this.px = null;
  }

  moveTo(x: number, y: number) {
    if (!this.d) this.dm = this.s.m;
    this.d += `M${n(x)} ${n(y)}`;
    this.px = x;
  }

  lineTo(x: number, y: number) {
    if (this.px === null) return this.moveTo(x, y);
    this.d += `L${n(x)} ${n(y)}`;
    this.px = x;
  }

  bezierCurveTo(a: number, b: number, c: number, d: number, x: number, y: number) {
    if (this.px === null) this.moveTo(a, b);
    this.d += `C${n(a)} ${n(b)} ${n(c)} ${n(d)} ${n(x)} ${n(y)}`;
    this.px = x;
  }

  quadraticCurveTo(a: number, b: number, x: number, y: number) {
    if (this.px === null) this.moveTo(a, b);
    this.d += `Q${n(a)} ${n(b)} ${n(x)} ${n(y)}`;
    this.px = x;
  }

  closePath() {
    if (this.d) this.d += 'Z';
  }

  rect(x: number, y: number, w: number, h: number) {
    this.moveTo(x, y);
    this.d += `H${n(x + w)}V${n(y + h)}H${n(x)}Z`;
    this.px = x;
  }

  roundRect(x: number, y: number, w: number, h: number, r: number) {
    r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    if (!r) return this.rect(x, y, w, h);
    this.moveTo(x + r, y);
    this.d +=
      `H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}` +
      `H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z`;
    this.px = x + r;
  }

  arc(x: number, y: number, r: number, a0: number, a1: number, ccw = false) {
    this.ellipse(x, y, r, r, 0, a0, a1, ccw);
  }

  ellipse(x: number, y: number, rx: number, ry: number, rot: number, a0: number, a1: number, ccw = false) {
    const cr = Math.cos(rot),
      sr = Math.sin(rot);
    const pt = (a: number) => {
      const ex = rx * Math.cos(a),
        ey = ry * Math.sin(a);
      return [x + ex * cr - ey * sr, y + ex * sr + ey * cr];
    };

    let balaye = ccw ? a0 - a1 : a1 - a0;
    if (balaye >= P2) balaye = P2;
    else balaye = ((balaye % P2) + P2) % P2;
    const [sx, sy] = pt(a0);
    if (this.px === null) this.moveTo(sx, sy);
    else this.lineTo(sx, sy);
    const deg = n((rot * 180) / Math.PI),
      sens = ccw ? 0 : 1,
      dir = ccw ? -1 : 1;
    /* Un tour complet se dessine en deux demi-arcs : un arc SVG seul ne peut pas boucler. */
    const pas = balaye >= P2 - 1e-9 ? [Math.PI, Math.PI] : [balaye];
    let a = a0;
    for (const b of pas) {
      a += dir * b;
      const [ex, ey] = pt(a);
      this.d += `A${n(rx)} ${n(ry)} ${deg} ${b > Math.PI ? 1 : 0} ${sens} ${n(ex)} ${n(ey)}`;
      this.px = ex;
    }
  }

  /* --- peinture --- */
  fill() {
    if (this.d) this.peindre(this.d, this.dm, { fill: this.s.fillStyle });
  }

  stroke() {
    if (this.d) this.peindre(this.d, this.dm, this.trait());
  }

  fillRect(x: number, y: number, w: number, h: number) {
    this.peindre(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, this.s.m, { fill: this.s.fillStyle });
  }

  strokeRect(x: number, y: number, w: number, h: number) {
    this.peindre(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, this.s.m, this.trait());
  }

  clearRect() {
    /* le fond d’un SVG est déjà transparent */
  }

  fillText(texte: string, x: number, y: number) {
    const f = /(\d+)?\s*([\d.]+)px\s+(.*)/.exec(this.s.font);
    const ancre = { center: 'middle', right: 'end', end: 'end' }[this.s.textAlign] || 'start';
    const ligne =
      { middle: 'central', top: 'hanging', hanging: 'hanging', bottom: 'text-after-edge' }[
        this.s.textBaseline
      ] || 'alphabetic';
    this.poser(
      {
        t: 'text',
        a: {
          x: n(x),
          y: n(y),
          fill: this.s.fillStyle,
          fontWeight: f?.[1],
          fontSize: f ? n(+f[2]) : undefined,
          fontFamily: f?.[3],
          textAnchor: ancre,
          dominantBaseline: ligne
        },
        x: texte
      },
      this.s.m
    );
  }

  clip() {
    if (!this.d) return;
    const id = `${this.prefixe}c${this.n++}`;
    this.defs.push({
      t: 'clipPath',
      a: { id, clipPath: this.s.clip ? `url(#${this.s.clip})` : undefined },
      e: [{ t: 'path', a: { d: this.d, transform: this.matrice(this.dm) } }]
    });

    this.s.clip = id;
  }

  private trait() {
    return {
      fill: 'none',
      stroke: this.s.strokeStyle,
      strokeWidth: n(this.s.lineWidth),
      strokeLinecap: this.s.lineCap,
      strokeLinejoin: this.s.lineJoin
    };
  }
  private matrice(m: Matrice) {
    return m === ID || (m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && !m[4] && !m[5])
      ? undefined
      : `matrix(${m.map(n).join(' ')})`;
  }
  private peindre(d: string, m: Matrice, attrs: Record<string, string | number>) {
    this.poser({ t: 'path', a: { d, ...attrs } }, m);
  }
  private poser(noeud: Noeud, m: Matrice) {
    const s = this.s;
    if (s.globalAlpha <= 0) return;
    noeud.a.transform = this.matrice(m);
    if (s.globalAlpha < 1) noeud.a.opacity = n(s.globalAlpha);
    const lueur = s.shadowBlur > 0 && s.shadowColor !== 'transparent';
    const pose = s.clip ? { t: 'g', a: { clipPath: `url(#${s.clip})` }, e: [noeud] } : noeud;
    if (lueur && this.zone) {
      /* Les formes qui se suivent avec la même lueur partagent un seul filtre, posé sur un groupe : le flou se calcule
         une fois pour le groupe, pas une fois par forme. Le filtre vit alors dans le repère de la page, sans matrice. */
      const id = this.lueurGroupe(s.shadowColor, s.shadowBlur * this.flou);
      if (this.groupe && this.groupe.id === id) this.groupe.noeud.e!.push(pose);
      else {
        const noeudGroupe: Noeud = { t: 'g', a: { filter: `url(#${id})` }, e: [pose] };
        this.groupe = { id, noeud: noeudGroupe };
        this.sortie.push(noeudGroupe);
      }

      return;
    }

    this.groupe = null;
    if (lueur)
      noeud.a.filter = `url(#${this.lueur(s.shadowColor, (s.shadowBlur * this.flou) / Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 0, m)})`;
    /* La découpe vit dans le repère de la page : un groupe sans transformation la porte,
       sinon la transformation de la forme s’appliquerait aussi à la découpe. */
    this.sortie.push(pose);
  }
  private groupe: { id: string; noeud: Noeud } | null = null;
  /* Le filtre d’un groupe de formes : zone fixe de la page, flou en pixels de la page. */
  private lueurGroupe(couleur: string, flou: number) {
    return this.lueur(couleur, flou, ID);
  }
  /* La zone du filtre, dans le repère de la forme : celle de la page, ramenée par la matrice inverse. */
  private region(m: Matrice): [number, number, number, number] {
    const z = this.zone,
      det = m[0] * m[3] - m[1] * m[2];
    if (!z || !det) return [-200, -200, 500, 500];
    const xs: number[] = [],
      ys: number[] = [];
    for (const [px, py] of [
      [z[0], z[1]],
      [z[0] + z[2], z[1]],
      [z[0], z[1] + z[3]],
      [z[0] + z[2], z[1] + z[3]]
    ]) {
      const dx = px - m[4],
        dy = py - m[5];
      xs.push((m[3] * dx - m[2] * dy) / det);
      ys.push((m[0] * dy - m[1] * dx) / det);
    }

    const x = Math.min(...xs),
      y = Math.min(...ys);
    return [n(x), n(y), n(Math.max(...xs) - x), n(Math.max(...ys) - y)];
  }
  /* La lueur du canvas (shadowBlur, écart type = moitié du flou) devient un filtre : flou de la forme, teinté, sous la forme. */
  private lueur(couleur: string, flou: number, m: Matrice) {
    const r = this.region(m),
      cle = couleur + '|' + n(flou) + '|' + r.join(',');
    let id = this.filtres.get(cle);
    if (id) return id;
    id = `${this.prefixe}f${this.filtres.size}`;
    this.filtres.set(cle, id);
    this.defs.push({
      t: 'filter',
      a: {
        id,
        filterUnits: 'userSpaceOnUse',
        x: r[0],
        y: r[1],
        width: r[2],
        height: r[3],
        colorInterpolationFilters: 'sRGB'
      },
      e: [
        { t: 'feGaussianBlur', a: { in: 'SourceAlpha', stdDeviation: n(flou / 2), result: 'flou' } },
        { t: 'feFlood', a: { floodColor: couleur } },
        { t: 'feComposite', a: { in2: 'flou', operator: 'in', result: 'halo' } },
        {
          t: 'feMerge',
          a: {},
          e: [
            { t: 'feMergeNode', a: { in: 'halo' } },
            { t: 'feMergeNode', a: { in: 'SourceGraphic' } }
          ]
        }
      ]
    });

    return id;
  }
}
