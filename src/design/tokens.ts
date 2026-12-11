/* Généré par design/generer.ts depuis design/tokens : ne pas modifier à la main. */

export const TOKENS = {
  "neon": {
    "cyan": "#2ef2ff",
    "magenta": "#ff2bd6",
    "rose": "#ff4fe0",
    "violet": "#a970ff",
    "lime": "#b6ff3b",
    "ambre": "#ffc23d",
    "rouge": "#ff3b5c",
    "glace": "#e6f2ff"
  },
  "nuit": {
    "profonde": "#05061a",
    "fond": "#06071a",
    "terminal": "#0c0e2c",
    "surface": "#0d0f2c",
    "filet": "#232861",
    "texte": "#e6ebff",
    "attenue": "#9aa2cc",
    "noir": "#000000"
  },
  "jour": {
    "fond": "#eef0f7",
    "surface": "#f8f9fd",
    "texte": "#0f1130",
    "attenue": "#4c5175",
    "filet": "#d0d4e8",
    "accent": "#b80d86",
    "accent2": "#006d8c"
  },
  "terminal": {
    "texte": "#e3eaff",
    "attenue": "#8f98c9"
  },
  "ville": {
    "sol": "#0b0d28",
    "grille": "#1a2168",
    "rue": "#141944",
    "immeuble": "#0c0f30",
    "immeubleClair": "#181d50",
    "arete": "#2b3496",
    "flux": "#071f5c",
    "fluxClair": "#0d3db0",
    "toit": "#232a72",
    "toitReflet": "#3c47b0",
    "toitSombre": "#171c55",
    "facade": "#0e1240",
    "fenetre": "#a9b8ff",
    "lointain": {
      "fond": "#02030f",
      "grille": "#0a0f38",
      "immeuble": "#080b2c",
      "toit": "#10154a"
    }
  },
  "perso": {
    "corps": "#1b1e52",
    "corpsClair": "#2c3178",
    "fourrure": "#3a3f86",
    "tablier": "#22265e",
    "costume": "#1a0f2e",
    "feutre": "#2a1530",
    "cigare": "#8a5a3c",
    "rougeSombre": "#3a0f1f",
    "magentaSombre": "#7a1d6b",
    "ecran": "#071430",
    "portrait": "#10123a"
  },
  "planche": {
    "fond": "#0e1034",
    "cadre": "#141640",
    "case": "#0b0d2a",
    "caseAlt": "#0d0f30",
    "decor": "#1a1d4a",
    "decorClair": "#262a63"
  },
  "concept": {
    "allie": "#8a4fe0",
    "ennemi": "#e0284a"
  },
  "police": {
    "titre": "\"Chakra Petch\", \"Segoe UI\", system-ui, sans-serif",
    "texte": "\"Atkinson Hyperlegible\", system-ui, -apple-system, \"Segoe UI\", sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, \"SFMono-Regular\", Menlo, Consolas, monospace",
    "dessin": "\"JetBrains Mono\", monospace"
  }
} as const;

/* Une couleur de la palette avec une transparence : alpha(TOKENS.neon.cyan, 0.4) donne « rgba(46,242,255,0.4) ». */
export function alpha(couleur: string, opacite: number) {
  const canal = (i: number) => parseInt(couleur.slice(i, i + 2), 16);
  return `rgba(${canal(1)},${canal(3)},${canal(5)},${opacite})`;
}

/* Les couleurs d’interface de chaque thème (les --ui-* du CSS). */
export const THEMES = {
  "clair": {
    "fond": "#eef0f7",
    "surface": "#f8f9fd",
    "texte": "#0f1130",
    "attenue": "#4c5175",
    "filet": "#d0d4e8",
    "accent": "#b80d86",
    "accent2": "#006d8c",
    "surAccent": "#f8f9fd",
    "neonTitre": "2px 0 0 rgba(184, 13, 134, 0.35)",
    "lueurCarte": "none"
  },
  "sombre": {
    "fond": "#06071a",
    "surface": "#0d0f2c",
    "texte": "#e6ebff",
    "attenue": "#9aa2cc",
    "filet": "#232861",
    "accent": "#ff4fe0",
    "accent2": "#2ef2ff",
    "surAccent": "#06071a",
    "neonTitre": "0 0 6px rgba(46, 242, 255, 0.85), 0 0 24px rgba(46, 242, 255, 0.45), 3px 0 0 rgba(255, 43, 214, 0.6)",
    "lueurCarte": "0 0 0 1px rgba(46, 242, 255, 0.08), 0 0 24px rgba(46, 242, 255, 0.06)"
  }
} as const;
