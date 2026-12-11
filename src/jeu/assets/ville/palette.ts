/* Les couleurs de la ville (les --g-* du CSS), et la police des touches et des étiquettes. */

export const COULEURS_VILLE: Record<string, string> = {
  void: '#05061a',
  floor: '#0b0d28',
  grid: '#1a2168',
  street: '#141944',
  bldg: '#0c0f30',
  bldg2: '#181d50',
  edge: '#2b3496',
  cyan: '#2ef2ff',
  magenta: '#ff2bd6',
  violet: '#a970ff',
  lime: '#b6ff3b',
  amber: '#ffc23d',
  red: '#ff3b5c',
  ice: '#e6f2ff',
  flux: '#071f5c',
  flux2: '#0d3db0',
  roof: '#232a72',
  'roof-hl': '#3c47b0',
  roof2: '#171c55',
  facade: '#0e1240',
  window: '#a9b8ff'
};

export const policeMono = (px: number) => `700 ${Math.round(px)}px "JetBrains Mono", monospace`;
