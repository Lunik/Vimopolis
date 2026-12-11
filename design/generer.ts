/* Dérive le style de tout le site des jetons DTCG de design/tokens :
     src/design/tokens.css   les variables CSS (thème clair par défaut, thème sombre selon le système ou data-theme) ;
     src/design/tokens.ts    les mêmes valeurs pour le canvas et les dessins SVG ;
     public/*.svg            les icônes, depuis les modèles de design/icones.
   npm run tokens régénère ; npm run tokens:check échoue si un fichier généré n’est plus à jour. */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const RACINE = resolve(import.meta.dirname, '..');
const lire = (nom: string) => JSON.parse(readFileSync(resolve(RACINE, 'design/tokens', nom), 'utf8'));
const ENTETE = 'Généré par design/generer.ts depuis design/tokens : ne pas modifier à la main.';

/* ---- Lecture : un jeton = un chemin (neon.cyan), un type, une valeur ---- */

interface Jeton {
  chemin: string;
  type: string;
  valeur: unknown;
}

function aplatir(groupe: Record<string, any>, prefixe = '', typeHerite = ''): Jeton[] {
  const type = groupe.$type ?? typeHerite;
  return Object.entries(groupe).flatMap(([cle, enfant]) => {
    if (cle.startsWith('$')) return [];
    const chemin = prefixe ? `${prefixe}.${cle}` : cle;
    if (enfant && typeof enfant === 'object' && '$value' in enfant)
      return [{ chemin, type: enfant.$type ?? type, valeur: enfant.$value }];
    return aplatir(enfant, chemin, type);
  });
}

/* Les jetons communs aux deux thèmes, puis ceux de chaque thème. */
const communs = ['couleurs.tokens.json', 'typographie.tokens.json'].flatMap(f => aplatir(lire(f)));
const themes = {
  clair: aplatir(lire('theme.clair.tokens.json')),
  sombre: aplatir(lire('theme.sombre.tokens.json'))
};

const parChemin = new Map(communs.map(j => [j.chemin, j]));

/* Toute couleur doit venir de la palette : une ombre ne peut pas inventer sa teinte. */
const PALETTE = new Set<string>();
const alias = (v: unknown) => (typeof v === 'string' && /^\{[\w.-]+\}$/.test(v) ? v.slice(1, -1) : null);

/* Suit les alias jusqu’à une valeur. */
function resoudre(valeur: unknown, theme: Jeton[] = []): unknown {
  const cible = alias(valeur);
  if (!cible) return valeur;
  const jeton = theme.find(j => j.chemin === cible) ?? parChemin.get(cible);
  if (!jeton) throw new Error(`Alias inconnu : {${cible}}`);
  return resoudre(jeton.valeur, theme);
}

/* ---- Valeurs ---- */

interface Couleur {
  colorSpace: 'srgb';
  components: number[];
  alpha?: number;
  hex?: string;
}

const octet = (x: number) => Math.round(x * 255);
const hex = (c: Couleur) =>
  c.hex ?? '#' + c.components.map(x => octet(x).toString(16).padStart(2, '0')).join('');
const canaux = (c: Couleur) => c.components.map(octet).join(' ');
const couleurCss = (c: Couleur) =>
  c.alpha === undefined || c.alpha === 1 ? hex(c) : `rgba(${c.components.map(octet).join(', ')}, ${c.alpha})`;

const dimension = (d: { value: number; unit: string }) => (d.value === 0 ? '0' : d.value + d.unit);
function ombreCss(couches: any[]) {
  if (!couches.length) return 'none';
  return couches
    .map(o => {
      const parts = [o.offsetX, o.offsetY, o.blur].map(dimension);
      if (o.spread.value) parts.push(dimension(o.spread));
      const couleur = resoudre(o.color) as Couleur;
      if (!PALETTE.has(hex(couleur))) throw new Error(`Couleur d’ombre hors palette : ${hex(couleur)}`);
      return [...parts, couleurCss(couleur)].join(' ');
    })
    .join(', ');
}

/* Les familles génériques s’écrivent sans guillemets. */
const GENERIQUES = new Set([
  'system-ui',
  '-apple-system',
  'sans-serif',
  'serif',
  'monospace',
  'ui-monospace',
  'Menlo',
  'Consolas'
]);
const familles = (noms: string[], guillemet: string) =>
  noms.map(n => (GENERIQUES.has(n) ? n : guillemet + n + guillemet)).join(', ');

for (const j of communs) if (j.type === 'color' && !alias(j.valeur)) PALETTE.add(hex(j.valeur as Couleur));

/* ---- CSS ---- */

const nomCss = (chemin: string) => '--' + chemin.replace(/\./g, '-');

function declarations(jetons: Jeton[], theme: Jeton[] = []) {
  return jetons.flatMap(j => {
    const v = nomCss(j.chemin);
    const cible = alias(j.valeur);
    if (j.type === 'color') {
      if (cible) return [`${v}: var(${nomCss(cible)});`, `${v}-rgb: var(${nomCss(cible)}-rgb);`];
      const c = resoudre(j.valeur, theme) as Couleur;
      return [`${v}: ${hex(c)};`, `${v}-rgb: ${canaux(c)};`];
    }
    if (j.type === 'shadow') return [`${v}: ${ombreCss(j.valeur as any[])};`];
    if (j.type === 'fontFamily') return [`${v}: ${familles(j.valeur as string[], "'")};`];
    throw new Error(`Type non géré : ${j.type} (${j.chemin})`);
  });
}

const bloc = (selecteur: string, lignes: string[], retrait = '') =>
  `${retrait}${selecteur} {\n${lignes.map(l => retrait + '  ' + l).join('\n')}\n${retrait}}`;

const css = [
  `/* ${ENTETE}\n   Chaque couleur a aussi sa variante -rgb (« 46 242 255 ») pour les transparences : rgb(var(--neon-cyan-rgb) / 0.4). */`,
  bloc(':root', [...declarations(communs), ...declarations(themes.clair, themes.clair)]),
  `@media (prefers-color-scheme: dark) {\n${bloc(":root:not([data-theme='light'])", declarations(themes.sombre, themes.sombre), '  ')}\n}`,
  bloc(":root[data-theme='dark']", declarations(themes.sombre, themes.sombre))
].join('\n\n');

/* ---- TypeScript : un objet imbriqué, comme les fichiers de jetons ---- */

function valeurTs(j: Jeton, theme: Jeton[] = []): string {
  const v = resoudre(j.valeur, theme);
  if (j.type === 'color') return hex(v as Couleur);
  if (j.type === 'shadow') return ombreCss(v as any[]);
  if (j.type === 'fontFamily') return familles(v as string[], '"');
  throw new Error(`Type non géré : ${j.type}`);
}

/* En TypeScript, les clés passent en camelCase : ville.immeuble-clair devient TOKENS.ville.immeubleClair. */
const camel = (cle: string) => cle.replace(/-(\w)/g, (_, l: string) => l.toUpperCase());

function arbre(jetons: Jeton[], theme: Jeton[] = []) {
  const racine: Record<string, any> = {};
  for (const j of jetons) {
    const cles = j.chemin.split('.').map(camel);
    let n = racine;
    for (const c of cles.slice(0, -1)) n = n[c] ??= {};
    n[cles.at(-1)!] = valeurTs(j, theme);
  }
  return racine;
}

const ts = [
  `/* ${ENTETE} */`,
  '',
  `export const TOKENS = ${JSON.stringify(arbre(communs), null, 2)} as const;`,
  '',
  '/* Une couleur de la palette avec une transparence : alpha(TOKENS.neon.cyan, 0.4) donne « rgba(46,242,255,0.4) ». */',
  'export function alpha(couleur: string, opacite: number) {',
  '  const canal = (i: number) => parseInt(couleur.slice(i, i + 2), 16);',
  '  return `rgba(${canal(1)},${canal(3)},${canal(5)},${opacite})`;',
  '}',
  '',
  '/* Les couleurs d’interface de chaque thème (les --ui-* du CSS). */',
  `export const THEMES = ${JSON.stringify({ clair: arbre(themes.clair, themes.clair).ui, sombre: arbre(themes.sombre, themes.sombre).ui }, null, 2)} as const;`,
  ''
].join('\n');

/* ---- Icônes : les {chemin} des modèles deviennent des couleurs ---- */

const icones = readdirSync(resolve(RACINE, 'design/icones')).map(nom => ({
  chemin: resolve(RACINE, 'public', nom),
  texte: readFileSync(resolve(RACINE, 'design/icones', nom), 'utf8').replace(/\{([\w.-]+)\}/g, (_, c) =>
    valeurTs(
      parChemin.get(c) ??
        (() => {
          throw new Error(`Jeton inconnu dans ${nom} : ${c}`);
        })()
    )
  )
}));

/* ---- Écriture, ou vérification ---- */

const sorties = [
  { chemin: resolve(RACINE, 'src/design/tokens.css'), texte: css + '\n' },
  { chemin: resolve(RACINE, 'src/design/tokens.ts'), texte: ts },
  ...icones
];

if (process.argv.includes('--verifier')) {
  const perimes = sorties.filter(s => {
    try {
      return readFileSync(s.chemin, 'utf8') !== s.texte;
    } catch {
      return true;
    }
  });
  if (perimes.length) {
    console.error(
      'Fichiers générés périmés (lancez npm run tokens) :\n' + perimes.map(s => '  ' + s.chemin).join('\n')
    );
    process.exit(1);
  }
  console.log('Jetons à jour.');
} else {
  for (const s of sorties) writeFileSync(s.chemin, s.texte);
  console.log(`${sorties.length} fichiers générés depuis ${communs.length + themes.clair.length} jetons.`);
}
