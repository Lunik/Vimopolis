/* Le décor fixe de la ville, case par case : sol, rues, murs, toits, façades, flux, portes, bornes…
   Chaque case est dessinée selon son code (voir logique/ville/carte.ts) et ses voisines.
   T : le côté d’une case, en pixels. */

import { hash } from '../../../commun/hash';
import { eteindre, lueur, rectArrondi } from './outils';
import { COULEURS_VILLE, policeMono } from './palette';
import { JEU, zoneCourante } from '../../logique';

/* Les cases qui se dessinent comme une rue. */
const estUneRue = ch => ch === ',' || ch === 'o' || ch === 'E' || ch === 'L' || ch === '=';

export function dessinerTuile(g: CanvasRenderingContext2D, t: string, r: number, c: number, T: number) {
  const x = c * T,
    y = r * T,
    h = hash(r, c),
    M = JEU.M;
  /* L’ombre portée par un mur, un toit, une porte ou la tour juste au nord. */
  const ombre = () => {
    if ('T#DW'.includes(M[r - 1]?.[c] ?? '.')) {
      g.fillStyle = COULEURS_VILLE.void;
      g.globalAlpha = 0.45;
      g.fillRect(x, y, T, T * 0.22);
      g.globalAlpha = 1;
    }
  };

  const sol = () => {
    g.fillStyle = COULEURS_VILLE.floor;
    g.fillRect(x, y, T, T);
    g.strokeStyle = COULEURS_VILLE.grid;
    g.lineWidth = 1;
    g.strokeRect(x + 0.5, y + 0.5, T - 1, T - 1);
    if (h % 9 === 0) {
      g.fillStyle = COULEURS_VILLE.window;
      g.globalAlpha = 0.2;
      g.fillRect(x + T * 0.46, y + T * 0.46, 2, 2);
      g.globalAlpha = 1;
    }

    ombre();
  };

  const rue = (bord = COULEURS_VILLE.magenta) => {
    g.fillStyle = COULEURS_VILLE.street;
    g.fillRect(x, y, T, T);
    g.fillStyle = COULEURS_VILLE.amber;
    g.globalAlpha = 0.35;
    g.fillRect(x + T * 0.47, y + T * 0.47, T * 0.06, T * 0.06);
    g.globalAlpha = 1;
    ombre();
    g.strokeStyle = bord;
    g.lineWidth = 1.5;
    lueur(g, bord, 6);
    g.beginPath();
    if (!estUneRue(M[r - 1]?.[c] ?? 'T')) {
      g.moveTo(x, y + 1);
      g.lineTo(x + T, y + 1);
    }

    if (!estUneRue(M[r + 1]?.[c] ?? 'T')) {
      g.moveTo(x, y + T - 1);
      g.lineTo(x + T, y + T - 1);
    }

    if (!estUneRue(M[r]?.[c - 1] ?? 'T')) {
      g.moveTo(x + 1, y);
      g.lineTo(x + 1, y + T);
    }

    if (!estUneRue(M[r]?.[c + 1] ?? 'T')) {
      g.moveTo(x + T - 1, y);
      g.lineTo(x + T - 1, y + T);
    }

    g.stroke();
    eteindre(g);
  };

  /* n rangées de fenêtres, plus ou moins allumées (dens), dans les couleurs données. */
  const fenetres = (n, dens, couleurs) => {
    const p = T / (n + 1);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const k = hash(r * 31 + i, c * 17 + j) % 10;
        if (k >= dens) continue;
        g.fillStyle = couleurs[k % couleurs.length];
        g.globalAlpha = 0.75;
        g.fillRect(x + p * (j + 0.7), y + p * (i + 0.7), Math.max(1.5, p * 0.6), Math.max(1.5, p * 0.6));
      }
    g.globalAlpha = 1;
  };

  switch (t) {
    /* Le sol ; la case du relais (zone 2) devient une dalle cyan. */
    case '.':
      sol();
      if (zoneCourante().relais && r === zoneCourante().relais![0] && c === zoneCourante().relais![1]) {
        g.clearRect(x, y, T, T);
        g.fillStyle = COULEURS_VILLE.flux;
        g.globalAlpha = 0.5;
        g.fillRect(x, y, T, T);
        g.globalAlpha = 1;
        g.fillStyle = COULEURS_VILLE.bldg2;
        rectArrondi(g, x + T * 0.12, y + T * 0.12, T * 0.76, T * 0.76, 3);
        g.fill();
        g.strokeStyle = COULEURS_VILLE.cyan;
        g.lineWidth = 1.5;
        lueur(g, COULEURS_VILLE.cyan, 10);
        g.stroke();
        eteindre(g);
      }
      break;
    /* Une caisse de souris invendues (Marché des Opérateurs) : bois sombre, ruban magenta de la Famiglia,
       une souris au pochoir. */
    case '=': {
      /* Pas deux caisses pareilles : le ruban court en long ou en large, la souris est d’un côté ou de l’autre,
         certaines sont deux petites caisses empilées. Le cadre ambré reste discret, pour ne pas crier sur toute l’allée. */
      rue();
      const v = hash(r, c),
        large = v % 2 === 0,
        gauche = (v >> 1) % 2 === 0,
        double = (v >> 2) % 3 === 0;
      g.fillStyle = COULEURS_VILLE.bldg2;
      rectArrondi(g, x + T * 0.1, y + T * 0.12, T * 0.8, T * 0.76, 3);
      g.fill();
      g.strokeStyle = COULEURS_VILLE.amber;
      g.lineWidth = 1.5;
      g.globalAlpha = 0.75;
      lueur(g, COULEURS_VILLE.amber, 3);
      g.stroke();
      eteindre(g);
      g.globalAlpha = 1;
      g.strokeStyle = COULEURS_VILLE.edge;
      g.lineWidth = 1;
      g.beginPath();
      if (double) {
        g.moveTo(x + T * 0.5, y + T * 0.12);
        g.lineTo(x + T * 0.5, y + T * 0.88);
      } else {
        g.moveTo(x + T * 0.1, y + T * 0.5);
        g.lineTo(x + T * 0.9, y + T * 0.5);
      }
      g.stroke();
      g.fillStyle = COULEURS_VILLE.magenta;
      g.globalAlpha = 0.75;
      if (large) g.fillRect(x + T * 0.1, y + T * 0.44, T * 0.8, T * 0.12);
      else g.fillRect(x + T * 0.44, y + T * 0.12, T * 0.12, T * 0.76);
      g.globalAlpha = 0.9;
      const sx = gauche ? 1 : -1,
        mx = x + T * (gauche ? 0.27 : 0.73),
        my = y + T * (large ? 0.28 : 0.33);
      g.fillStyle = COULEURS_VILLE.red;
      g.beginPath();
      g.ellipse(mx, my, T * 0.09, T * 0.06, 0, 0, 7);
      g.arc(mx - sx * T * 0.06, my - T * 0.06, T * 0.03, 0, 7);
      g.fill();
      g.strokeStyle = COULEURS_VILLE.red;
      g.beginPath();
      g.moveTo(mx + sx * T * 0.09, my);
      g.quadraticCurveTo(mx + sx * T * 0.15, my + T * 0.09, mx + sx * T * 0.11, my + T * 0.11);
      g.stroke();
      g.globalAlpha = 1;
      break;
    }
    /* Une enseigne du Quartier Visuel, rallumée en MAJUSCULES, un caisson ambré qui retient Cursy. */
    case 'G': {
      sol();
      g.fillStyle = COULEURS_VILLE.bldg;
      g.fillRect(x + T * 0.08, y + T * 0.14, T * 0.84, T * 0.72);
      g.strokeStyle = COULEURS_VILLE.amber;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.amber, 8);
      g.strokeRect(x + T * 0.1, y + T * 0.16, T * 0.8, T * 0.68);
      g.font = policeMono(T * 0.56);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = COULEURS_VILLE.amber;
      lueur(g, COULEURS_VILLE.amber, 14);
      g.fillText(JEU.lettres[r + ',' + c] || '', x + T / 2, y + T * 0.53);
      eteindre(g);
      break;
    }
    /* La même enseigne, éteinte : en minuscules, posée à plat, on marche dessus. */
    case 'g': {
      sol();
      g.font = policeMono(T * 0.5);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = COULEURS_VILLE.amber;
      g.globalAlpha = 0.35;
      g.fillText(JEU.lettres[r + ',' + c] || '', x + T / 2, y + T * 0.53);
      g.globalAlpha = 1;
      break;
    }
    /* Un pan d’immeuble mobile : un toit comme les autres, mais découpé, ses bords marqués de cyan. */
    case 'Q': {
      dessinerTuile(g, 'R', r, c, T);
      g.strokeStyle = COULEURS_VILLE.cyan;
      g.lineWidth = 1.5;
      g.globalAlpha = 0.7;
      g.setLineDash([3, 3]);
      g.beginPath();
      if (M[r - 1]?.[c] !== 'Q') {
        g.moveTo(x, y + 1.5);
        g.lineTo(x + T, y + 1.5);
      }
      if (M[r + 1]?.[c] !== 'Q') {
        g.moveTo(x, y + T - 1.5);
        g.lineTo(x + T, y + T - 1.5);
      }
      if (M[r]?.[c - 1] !== 'Q') {
        g.moveTo(x + 1.5, y);
        g.lineTo(x + 1.5, y + T);
      }
      if (M[r]?.[c + 1] !== 'Q') {
        g.moveTo(x + T - 1.5, y);
        g.lineTo(x + T - 1.5, y + T);
      }
      g.stroke();
      g.setLineDash([]);
      g.globalAlpha = 1;
      break;
    }
    /* Une dalle CLIC de la Famiglia : posée sur le vide, rouge, et piégée. */
    case 'C': {
      dessinerTuile(g, ' ', r, c, T);
      g.fillStyle = COULEURS_VILLE.void;
      g.globalAlpha = 0.85;
      g.fillRect(x + T * 0.06, y + T * 0.14, T * 0.88, T * 0.72);
      g.globalAlpha = 1;
      g.strokeStyle = COULEURS_VILLE.red;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.red, 10);
      g.strokeRect(x + T * 0.06, y + T * 0.14, T * 0.88, T * 0.72);
      g.font = policeMono(T * 0.5);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = COULEURS_VILLE.red;
      g.fillText(JEU.lettres[r + ',' + c] || 'C', x + T / 2, y + T * 0.52);
      eteindre(g);
      break;
    }
    /* Un casier piégé de la Famiglia : sur la rue, rouge, des chevrons qui retiennent. */
    case 'X': {
      dessinerTuile(g, ',', r, c, T);
      g.fillStyle = COULEURS_VILLE.void;
      g.globalAlpha = 0.8;
      g.fillRect(x + T * 0.1, y + T * 0.1, T * 0.8, T * 0.8);
      g.globalAlpha = 1;
      g.strokeStyle = COULEURS_VILLE.red;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.red, 8);
      g.strokeRect(x + T * 0.1, y + T * 0.1, T * 0.8, T * 0.8);
      g.beginPath();
      for (const dy of [0.3, 0.55]) {
        g.moveTo(x + T * 0.26, y + T * dy);
        g.lineTo(x + T * 0.5, y + T * (dy + 0.16));
        g.lineTo(x + T * 0.74, y + T * dy);
      }
      g.stroke();
      eteindre(g);
      break;
    }
    /* Un coffre nommé : sa lettre, cyan quand il garde quelque chose. */
    case 'K': {
      dessinerTuile(g, ',', r, c, T);
      const nom = JEU.lettres[r + ',' + c] || '',
        plein = !!JEU.regs?.[nom]?.length,
        couleur = plein ? COULEURS_VILLE.cyan : COULEURS_VILLE.grid;
      g.fillStyle = COULEURS_VILLE.void;
      g.globalAlpha = 0.85;
      g.fillRect(x + T * 0.12, y + T * 0.22, T * 0.76, T * 0.62);
      g.globalAlpha = 1;
      g.strokeStyle = couleur;
      g.lineWidth = 1.5;
      if (plein) lueur(g, couleur, 10);
      g.strokeRect(x + T * 0.12, y + T * 0.22, T * 0.76, T * 0.62);
      g.beginPath();
      g.moveTo(x + T * 0.12, y + T * 0.42);
      g.lineTo(x + T * 0.88, y + T * 0.42);
      g.stroke();
      g.font = policeMono(T * 0.4);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = couleur;
      g.fillText(nom, x + T / 2, y + T * 0.64);
      eteindre(g);
      break;
    }
    /* Un auvent d’étal du marché, rayé, sur la façade ; sur le comptoir, des touches en vrac. */
    case 'M': {
      dessinerTuile(g, 'T', r, c, T);
      const couleurs = [
        COULEURS_VILLE.magenta,
        COULEURS_VILLE.amber,
        COULEURS_VILLE.cyan,
        COULEURS_VILLE.lime
      ];
      const col = couleurs[(hash(r, c >> 1) >> 2) % couleurs.length];
      const haut = estUneRue(M[r - 1]?.[c]) || M[r - 1]?.[c] === '.';
      const y0 = haut ? y : y + T * 0.45;
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i % 2 ? COULEURS_VILLE.bldg : col;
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
      /* Sur le comptoir, une touche à vendre : une vraie touche claire, assez grande pour se lire. */
      const touches = 'dcyp.wbe',
        cy = haut ? y + T * 0.74 : y + T * 0.22;
      g.fillStyle = COULEURS_VILLE.window;
      rectArrondi(g, x + T * 0.29, cy - T * 0.17, T * 0.42, T * 0.34, 2);
      g.fill();
      g.fillStyle = COULEURS_VILLE.roof2;
      g.fillRect(x + T * 0.29, cy + T * 0.13, T * 0.42, T * 0.04);
      g.font = policeMono(T * 0.3);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = COULEURS_VILLE.bldg;
      g.fillText(touches[hash(c, r) % 8], x + T / 2, cy - T * 0.01);
      break;
    }
    /* Un réverbère : un mât courbé, une lanterne, et la flaque de lumière qu’elle pose au sol. */
    case 'F': {
      sol();
      const cx = x + T * (0.3 + (h % 3) * 0.1),
        sy = y + T * 0.82;
      const flaque = g.createRadialGradient(cx + T * 0.16, sy, 0, cx + T * 0.16, sy, T * 0.46);
      flaque.addColorStop(0, COULEURS_VILLE.amber);
      flaque.addColorStop(1, 'transparent');
      g.fillStyle = flaque;
      g.globalAlpha = 0.4;
      g.beginPath();
      g.ellipse(cx + T * 0.16, sy, T * 0.46, T * 0.2, 0, 0, 7);
      g.fill();
      g.globalAlpha = 1;
      g.strokeStyle = COULEURS_VILLE.edge;
      g.lineWidth = Math.max(1.5, T / 16);
      g.beginPath();
      g.moveTo(cx, sy);
      g.lineTo(cx, y + T * 0.3);
      g.quadraticCurveTo(cx, y + T * 0.18, cx + T * 0.16, y + T * 0.2);
      g.stroke();
      g.fillStyle = COULEURS_VILLE.amber;
      lueur(g, COULEURS_VILLE.amber, 10);
      g.fillRect(cx + T * 0.1, y + T * 0.2, T * 0.14, T * 0.07);
      eteindre(g);
      break;
    }
    /* Une rue ; le bloc corrompu (« o ») pose son sol de rue, il s’anime par-dessus. */
    case ',':
    case 'o':
      rue();
      break;
    case ' ': {
      /* Une ligne vide, comme après la fin d’un fichier dans Vim : un « ~ » en tête de ligne. */
      g.clearRect(x, y, T, T);
      /* Un voile violet très léger : la ligne attend qu’on l’écrive, elle n’est pas un trou du décor. */
      g.fillStyle = COULEURS_VILLE.violet;
      g.globalAlpha = 0.07;
      g.fillRect(x, y, T, T);
      g.strokeStyle = COULEURS_VILLE.violet;
      g.globalAlpha = 0.55;
      g.setLineDash([3, 4]);
      g.lineWidth = 1;
      if (M[r - 1]?.[c] !== ' ') {
        g.beginPath();
        g.moveTo(x, y + 0.5);
        g.lineTo(x + T, y + 0.5);
        g.stroke();
      }

      if (M[r + 1]?.[c] !== ' ') {
        g.beginPath();
        g.moveTo(x, y + T - 0.5);
        g.lineTo(x + T, y + T - 0.5);
        g.stroke();
      }

      g.setLineDash([]);
      g.globalAlpha = 1;
      if (M[r][c - 1] !== ' ') {
        g.font = policeMono(T * 0.85);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = COULEURS_VILLE.violet;
        lueur(g, COULEURS_VILLE.violet, 10);
        g.fillText('~', x + T * 0.4, y + T * 0.5);
        eteindre(g);
      }
      break;
    }
    case 'V': {
      /* La faille du Marché : un vide trop profond pour qu’on y écrive. Pas de « ~ » en tête : ce n’est pas une
         ligne à écrire. Ses bords se fendent en rouge, et des éclats de pixels y tombent. */
      g.clearRect(x, y, T, T);
      g.fillStyle = COULEURS_VILLE.void;
      g.fillRect(x, y, T, T);
      const bord = (rr: number, cc: number) => M[rr]?.[cc] !== 'V';
      /* Une fêlure plutôt qu’une scie : moins de dents, plus basses, irrégulières, et un trait moins vif. */
      g.strokeStyle = COULEURS_VILLE.red;
      g.lineWidth = 1.2;
      g.globalAlpha = 0.8;
      lueur(g, COULEURS_VILLE.red, 4);
      const zigzag = (x0: number, y0: number, x1: number, y1: number) => {
        g.beginPath();
        for (let i = 0; i <= 4; i++) {
          const k = i / 4,
            d = ((hash(r * 5 + i, c * 3 + x0 + y0) % 5) - 2) * T * 0.012,
            hz = y0 === y1;
          g.lineTo(x0 + (x1 - x0) * k + (hz ? 0 : d), y0 + (y1 - y0) * k + (hz ? d : 0));
        }
        g.stroke();
      };
      if (bord(r - 1, c)) zigzag(x, y + T * 0.06, x + T, y + T * 0.06);
      if (bord(r + 1, c)) zigzag(x, y + T * 0.94, x + T, y + T * 0.94);
      if (bord(r, c - 1)) zigzag(x + T * 0.06, y, x + T * 0.06, y + T);
      if (bord(r, c + 1)) zigzag(x + T * 0.94, y, x + T * 0.94, y + T);
      eteindre(g);
      g.globalAlpha = 1;
      /* Quelques éclats, toujours aux mêmes endroits pour une case donnée. */
      g.fillStyle = COULEURS_VILLE.violet;
      for (let i = 0; i < 3; i++) {
        const h = Math.sin(r * 12.9898 + c * 78.233 + i * 37.719) * 43758.5453,
          f = h - Math.floor(h);
        g.globalAlpha = 0.25 + 0.3 * ((f * 7) % 1);
        g.fillRect(x + T * (0.2 + 0.6 * f), y + T * (0.2 + 0.6 * ((f * 13) % 1)), T * 0.06, T * 0.06);
      }
      g.globalAlpha = 1;
      break;
    }
    case 'L': {
      /* Une dalle écrite en mode Insertion : la lettre tapée reste gravée dessus. */
      rue(COULEURS_VILLE.lime);
      const ch = JEU.lettres[r + ',' + c] || '';
      if (ch.trim()) {
        g.font = policeMono(T * 0.58);
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = COULEURS_VILLE.lime;
        lueur(g, COULEURS_VILLE.lime, 8);
        g.fillText(ch, x + T / 2, y + T * 0.54);
        eteindre(g);
      } else {
        g.fillStyle = COULEURS_VILLE.lime;
        g.globalAlpha = 0.6;
        g.fillRect(x + T * 0.3, y + T * 0.72, T * 0.4, 1.5);
        g.globalAlpha = 1;
      }
      break;
    }
    case 'T': {
      /* Vue de trois quarts : un toit, et une façade côté sud quand la case du dessous est libre. */
      const bat = ch => ch === undefined || ch === 'T';
      const nord = bat(M[r - 1]?.[c]),
        sud = bat(M[r + 1]?.[c]),
        ouest = bat(M[r]?.[c - 1]),
        est = bat(M[r]?.[c + 1]);
      const fh = sud ? 0 : Math.round(T * 0.5),
        rh = T - fh;
      g.fillStyle = COULEURS_VILLE.roof;
      g.fillRect(x, y, T, rh);
      /* Les grands toits se découpent en immeubles : chacun son ton, et un joint entre deux voisins. */
      const ici = immeuble(r, c);
      if (ici % 3 !== 2) {
        g.fillStyle = ici % 3 ? COULEURS_VILLE['roof-hl'] : COULEURS_VILLE.roof2;
        g.globalAlpha = 0.16;
        g.fillRect(x, y, T, rh);
        g.globalAlpha = 1;
      }

      if (!surLEnceinte(r, c)) {
        g.fillStyle = COULEURS_VILLE.roof2;
        if (est && !surLEnceinte(r, c + 1) && immeuble(r, c + 1) !== ici) g.fillRect(x + T - 1.5, y, 1.5, rh);
        if (sud && !surLEnceinte(r + 1, c) && immeuble(r + 1, c) !== ici) g.fillRect(x, y + T - 1.5, T, 1.5);
      }

      g.strokeStyle = COULEURS_VILLE['roof-hl'];
      g.lineWidth = Math.max(1.5, T / 14);
      g.beginPath();
      const i = g.lineWidth / 2;
      if (!nord) {
        g.moveTo(x, y + i);
        g.lineTo(x + T, y + i);
      }

      if (!ouest) {
        g.moveTo(x + i, y);
        g.lineTo(x + i, y + rh);
      }

      if (!est) {
        g.moveTo(x + T - i, y);
        g.lineTo(x + T - i, y + rh);
      }

      if (fh) {
        g.moveTo(x, y + rh - i);
        g.lineTo(x + T, y + rh - i);
      }

      g.stroke();
      if (rh > T * 0.6 && !surLEnceinte(r, c)) equipementDeToit(g, x, y, T, h % 11);

      if (fh) {
        g.fillStyle = COULEURS_VILLE.facade;
        g.fillRect(x, y + rh, T, fh);
        if (!ouest) g.fillRect(x, y + rh, 1, fh);
        /* Chaque immeuble a sa lumière : la plupart blanche, certains ambrés ou bleutés. */
        const lumiere = [
          COULEURS_VILLE.window,
          COULEURS_VILLE.amber,
          COULEURS_VILLE.window,
          COULEURS_VILLE.ice
        ][hash(c, r >> 1) % 4];
        const fw = T * 0.16,
          fhh = Math.max(2, fh * 0.24);
        for (let ligne = 0; ligne < 2; ligne++)
          for (let col = 0; col < 3; col++) {
            const allume = hash(r * 7 + ligne, c * 5 + col) % 10 < 6;
            g.fillStyle = allume ? lumiere : COULEURS_VILLE.roof2;
            g.globalAlpha = allume ? 0.8 : 1;
            g.fillRect(x + T * (0.11 + col * 0.31), y + rh + fh * (0.2 + ligne * 0.42), fw, fhh);
          }
        g.globalAlpha = 1;
        g.fillStyle = COULEURS_VILLE.void;
        g.fillRect(x, y + T - 1.5, T, 1.5);
        /* Une enseigne verticale au coin de quelques façades. */
        if (!ouest && M[r][c] === 'T' && hash(r, c) % 3 === 0) {
          const neon = [COULEURS_VILLE.magenta, COULEURS_VILLE.cyan, COULEURS_VILLE.lime][hash(c, r) % 3];
          g.fillStyle = COULEURS_VILLE.void;
          g.fillRect(x + T * 0.02, y + rh - T * 0.1, T * 0.18, fh * 0.96);
          g.fillStyle = neon;
          lueur(g, neon, 8);
          for (let i = 0; i < 3; i++)
            g.fillRect(x + T * 0.05, y + rh - T * 0.06 + i * fh * 0.3, T * 0.12, fh * 0.22);
          eteindre(g);
        }
      }

      /* Une antenne sur le bord nord d’un toit, jamais sur l’enceinte de la carte : un mât, et son feu rouge au bout. */
      if (!nord && h % 7 === 0 && !surLEnceinte(r, c)) antenne(g, x + T * 0.5, y + T * 0.42, T);
      break;
    }
    /* Le flux de données (le courant est animé par-dessus). */
    case '~': {
      g.fillStyle = COULEURS_VILLE.flux;
      g.globalAlpha = 0.5;
      g.fillRect(x, y, T, T);
      g.globalAlpha = 1;
      g.strokeStyle = COULEURS_VILLE.cyan;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.cyan, 8);
      g.beginPath();
      if (M[r][c - 1] !== '~') {
        g.moveTo(x + 1, y);
        g.lineTo(x + 1, y + T);
      }

      if (M[r][c + 1] !== '~') {
        g.moveTo(x + T - 1, y);
        g.lineTo(x + T - 1, y + T);
      }

      g.stroke();
      eteindre(g);
      break;
    }
    /* Un toit. */
    case 'R': {
      g.fillStyle = COULEURS_VILLE.bldg2;
      g.fillRect(x, y, T, T);
      g.fillStyle = COULEURS_VILLE.bldg;
      for (let i = 1; i < 3; i++) g.fillRect(x, y + (i * T) / 3 - 1, T, 1);
      /* Le néon ne court qu’au bas d’un toit, là où il surplombe la rue : un toit sur plusieurs rangées n’en a qu’un.
         Chaque maison a sa couleur ; le long d’un grand toit, seule une enseigne au milieu s’allume, le reste n’est
         qu’une corniche. */
      const [debut, fin] = rangee(r, c, 'R');
      if (M[r + 1]?.[c] !== 'R') {
        const col = [
          COULEURS_VILLE.violet,
          COULEURS_VILLE.cyan,
          COULEURS_VILLE.amber,
          COULEURS_VILLE.magenta
        ][(debut + r) % 4];
        const milieu = (debut + fin) / 2,
          enseigne = fin - debut < 3 || Math.abs(c - milieu) <= Math.floor((fin - debut + 1) / 6);
        g.fillStyle = col;
        g.globalAlpha = enseigne ? 1 : 0.3;
        if (enseigne) lueur(g, col, 10);
        g.fillRect(x, y + T * 0.7, T, enseigne ? Math.max(2, T * 0.12) : Math.max(1, T * 0.05));
        eteindre(g);
        g.globalAlpha = 1;
      }

      /* Une antenne au milieu du faîte : une par toit, pas une par case. */
      if (M[r - 1]?.[c] !== 'R' && c === (debut + fin) >> 1) antenne(g, x + T * 0.5, y + T * 0.5, T);
      break;
    }
    /* Une façade. */
    case '#':
      g.fillStyle = COULEURS_VILLE.facade;
      g.fillRect(x, y, T, T);
      fenetres(2, 7, [COULEURS_VILLE.window]);
      g.fillStyle = COULEURS_VILLE.void;
      g.fillRect(x, y + T - 1.5, T, 1.5);
      break;
    /* Une porte. */
    case 'D':
      g.fillStyle = COULEURS_VILLE.bldg;
      g.fillRect(x, y, T, T);
      g.fillStyle = COULEURS_VILLE.amber;
      lueur(g, COULEURS_VILLE.amber, 12);
      g.fillRect(x + T * 0.3, y + T * 0.3, T * 0.4, T * 0.7);
      eteindre(g);
      g.fillStyle = COULEURS_VILLE.void;
      g.fillRect(x + T * 0.36, y + T * 0.36, T * 0.28, T * 0.64);
      break;
    /* Une borne holo (son écran est animé). */
    /* Une borne holo, ou un panneau d’affichage : tous les panneaux ont le même écran bleu (animé à part). */
    case 'B':
    case 'P':
      sol();
      g.fillStyle = COULEURS_VILLE.edge;
      g.fillRect(x + T * 0.46, y + T * 0.55, T * 0.08, T * 0.38);
      g.fillStyle = COULEURS_VILLE.bldg2;
      g.fillRect(x + T * 0.3, y + T * 0.86, T * 0.4, T * 0.08);
      break;
    /* Le Simulateur de bond (son anneau est animé). */
    case 'S':
      sol();
      g.fillStyle = COULEURS_VILLE.bldg2;
      g.beginPath();
      g.arc(x + T / 2, y + T / 2, T * 0.42, 0, 7);
      g.fill();
      break;
    /* La tour de la Famiglia. */
    case 'W': {
      g.fillStyle = COULEURS_VILLE.bldg;
      g.fillRect(x, y, T, T);
      g.strokeStyle = COULEURS_VILLE.red;
      g.lineWidth = 1.5;
      lueur(g, COULEURS_VILLE.red, 10);
      g.beginPath();
      const W = ch => ch === 'W';
      if (!W(M[r - 1]?.[c])) {
        g.moveTo(x, y + 1);
        g.lineTo(x + T, y + 1);
      }

      if (!W(M[r]?.[c - 1])) {
        g.moveTo(x + 1, y);
        g.lineTo(x + 1, y + T);
      }

      if (!W(M[r]?.[c + 1])) {
        g.moveTo(x + T - 1, y);
        g.lineTo(x + T - 1, y + T);
      }

      g.stroke();
      eteindre(g);
      g.fillStyle = COULEURS_VILLE.red;
      g.globalAlpha = 0.45;
      for (let i = 0; i < 3; i++) g.fillRect(x + T * 0.2, y + T * (0.25 + i * 0.22), T * 0.6, 1);
      g.globalAlpha = 1;
      break;
    }
    /* Le sas : rouge fermé, vert ouvert. */
    case 'E': {
      rue();
      g.fillStyle = COULEURS_VILLE.bldg;
      g.fillRect(x, y, T, T * 0.45);
      const col = zoneCourante().sasFerme() ? COULEURS_VILLE.red : COULEURS_VILLE.lime;
      g.fillStyle = COULEURS_VILLE.void;
      g.fillRect(x + T * 0.22, y + T * 0.08, T * 0.56, T * 0.8);
      g.strokeStyle = col;
      g.lineWidth = 2;
      lueur(g, col, 12);
      g.strokeRect(x + T * 0.22, y + T * 0.08, T * 0.56, T * 0.8);
      eteindre(g);
      g.fillStyle = col;
      g.globalAlpha = 0.7;
      g.fillRect(x + T * 0.3, y + T * 0.44, T * 0.4, 2);
      g.globalAlpha = 1;
      break;
    }
  }
}

/* Le pointeur rouge de la Famiglia, en enseigne sur la tour. */
export function dessinerLogoPuntatore(g, x, y, s) {
  g.fillStyle = COULEURS_VILLE.red;
  lueur(g, COULEURS_VILLE.red, 14);
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x, y + s);
  g.lineTo(x + s * 0.28, y + s * 0.74);
  g.lineTo(x + s * 0.48, y + s * 1.12);
  g.lineTo(x + s * 0.62, y + s * 1.04);
  g.lineTo(x + s * 0.42, y + s * 0.68);
  g.lineTo(x + s * 0.76, y + s * 0.66);
  g.closePath();
  g.fill();
  eteindre(g);
}

/* L’enceinte : la rangée de cases qui borde la carte. */
const surLEnceinte = (r: number, c: number) =>
  r === 0 || c === 0 || r === JEU.M.length - 1 || c === JEU.M[0].length - 1;

/* Les colonnes de début et de fin de la suite de cases t qui passe par (r, c), sur sa ligne. */
function rangee(r: number, c: number, t: string): [number, number] {
  const L = JEU.M[r];
  let debut = c,
    fin = c;
  while (L[debut - 1] === t) debut--;
  while (L[fin + 1] === t) fin++;
  return [debut, fin];
}

/* Une antenne posée en (x, y) : un socle, un mât, un feu rouge qui luit à son sommet. */
function antenne(g: CanvasRenderingContext2D, x: number, y: number, T: number) {
  g.fillStyle = COULEURS_VILLE.roof2;
  g.fillRect(x - T * 0.09, y - T * 0.04, T * 0.18, T * 0.08);
  g.strokeStyle = COULEURS_VILLE['roof-hl'];
  g.lineWidth = Math.max(1, T / 24);
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x, y - T * 0.3);
  g.moveTo(x - T * 0.08, y - T * 0.18);
  g.lineTo(x + T * 0.08, y - T * 0.18);
  g.stroke();
  g.fillStyle = COULEURS_VILLE.red;
  lueur(g, COULEURS_VILLE.red, 8);
  g.beginPath();
  g.arc(x, y - T * 0.32, Math.max(1.4, T * 0.05), 0, 7);
  g.fill();
  eteindre(g);
}

/* L’immeuble auquel appartient une case de toit : des blocs de trois rangées sur quatre colonnes, décalés d’une
   rangée de blocs à l’autre, pour que les grands toits ne soient pas un seul aplat. */
const immeuble = (r: number, c: number) => {
  const bloc = Math.floor(r / 3);
  return hash(bloc, Math.floor((c + (bloc % 2) * 2) / 4));
};

/* Ce qui encombre un toit, selon k : un climatiseur, une verrière, deux cheminées d’aération, ou rien. */
function equipementDeToit(g: CanvasRenderingContext2D, x: number, y: number, T: number, k: number) {
  const ombre = COULEURS_VILLE.roof2,
    reflet = COULEURS_VILLE['roof-hl'];
  if (k === 0) {
    g.fillStyle = ombre;
    g.fillRect(x + T * 0.26, y + T * 0.3, T * 0.42, T * 0.34);
    g.fillStyle = reflet;
    g.fillRect(x + T * 0.26, y + T * 0.3, T * 0.42, 1.5);
    g.strokeStyle = reflet;
    g.lineWidth = 1;
    g.beginPath();
    g.arc(x + T * 0.47, y + T * 0.48, T * 0.11, 0, 7);
    g.moveTo(x + T * 0.36, y + T * 0.48);
    g.lineTo(x + T * 0.58, y + T * 0.48);
    g.stroke();
  } else if (k === 1) {
    g.fillStyle = ombre;
    g.fillRect(x + T * 0.2, y + T * 0.28, T * 0.56, T * 0.4);
    g.fillStyle = COULEURS_VILLE.window;
    g.globalAlpha = 0.22;
    for (let i = 0; i < 3; i++) g.fillRect(x + T * (0.24 + i * 0.17), y + T * 0.32, T * 0.13, T * 0.32);
    g.globalAlpha = 1;
  } else if (k === 2) {
    for (const dx of [0.32, 0.62]) {
      g.fillStyle = ombre;
      g.beginPath();
      g.arc(x + T * dx, y + T * 0.5, T * 0.09, 0, 7);
      g.fill();
      g.fillStyle = reflet;
      g.beginPath();
      g.arc(x + T * dx, y + T * 0.48, T * 0.045, 0, 7);
      g.fill();
    }
  }
}
