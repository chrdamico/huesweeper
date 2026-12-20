// Checks that in every picture each paint colour can be told apart from the
// other paint colours, and a painted tile from an empty cell, in both themes.
//   node tools/art/palette-check.mjs
import { PICTURES } from '../../public/js/pictures.js';
import { PALETTES, colourDistance, rimOf } from '../../public/js/palettes.js';

export const THEMES = { dark: { blank: '#2B2B38', bg: '#14141B' }, light: { blank: '#E4DFD4', bg: '#F4F1EA' } };
export const MIN_PAIR = 18;
export const MIN_BLANK = 20;
export const MIN_RIM = 16;

// A painted tile must stand out from an empty cell either by its colour or,
// failing that, by its rim.
export function paletteProblems(id, colors) {
  const out = [];
  colors.forEach((c, i) => colors.forEach((d, j) => {
    if (j > i && colourDistance(c, d) < MIN_PAIR) out.push(`${id}: colours ${i + 1} and ${j + 1} are too alike (${colourDistance(c, d).toFixed(0)})`);
  }));
  for (const [theme, t] of Object.entries(THEMES)) {
    colors.forEach((c, i) => {
      if (colourDistance(c, t.blank) < MIN_BLANK && colourDistance(rimOf(c), t.blank) < MIN_RIM) out.push(`${id}: colour ${i + 1} ${c} and its rim ${rimOf(c)} both vanish on an empty cell in the ${theme} theme`);
    });
  }
  return out;
}

export function allPaletteProblems() {
  const out = PICTURES.flatMap((p) => paletteProblems(p.id, p.palette));
  for (const [id, p] of Object.entries(PALETTES)) for (const n of [2, 3, 4]) out.push(...paletteProblems(`palette ${id} (${n} colours)`, p.colors.slice(0, n)));
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = allPaletteProblems();
  console.log(all.join('\n') || 'all palettes fine');
  process.exit(all.length ? 1 : 0);
}
