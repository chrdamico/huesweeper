export const PALETTES = {
  candy: { name: 'Candy', colors: ['#FF6B8B', '#4DA3FF', '#FFC43D', '#35C98A'] },
  sunset: { name: 'Sunset', colors: ['#FF7A45', '#7B61FF', '#FFD166', '#EF476F'] },
  ocean: { name: 'Lagoon', colors: ['#12B5CB', '#FF9F1C', '#9BE564', '#C77DFF'] },
  forest: { name: 'Forest', colors: ['#6A994E', '#E9C46A', '#BC4749', '#577590'] },
  contrast: { name: 'High contrast', colors: ['#E69F00', '#0072B2', '#F0E442', '#CC79A7'] },
  mono: { name: 'Ink', colors: ['#2E2A36', '#F7F5F0', '#9A95A6', '#D4B483'] },
};

export function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

export function textOn(hex) {
  return luminance(hex) > 0.36 ? '#1F1D2B' : '#FFFFFF';
}

export function paletteFor(puzzle, settings) {
  if (puzzle.palette) return puzzle.palette;
  return (PALETTES[settings.palette] || PALETTES.candy).colors;
}

function lab(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

// How different two colours look (CIE76; about 2 is just noticeable, 20+ is clear).
export function colourDistance(a, b) {
  const p = lab(a);
  const q = lab(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}

// Every painted tile carries a thin rim in its own text colour (light on dark
// paint, dark on light paint), so a painted cell never depends on its hue to
// stand out from an empty one. RIM is how strong that rim is.
export const RIM = 0.36;

export function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (sh) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t);
  return `#${[16, 8, 0].map((sh) => ch(sh).toString(16).padStart(2, '0')).join('')}`;
}

export const rimOf = (c) => mix(c, textOn(c), RIM);

export function applyPalette(el, colors) {
  colors.forEach((c, k) => {
    el.style.setProperty(`--c${k}`, c);
    el.style.setProperty(`--t${k}`, textOn(c));
    el.style.setProperty(`--e${k}`, rimOf(c));
  });
}
