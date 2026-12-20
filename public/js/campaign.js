const L = (w, h, diff, extra = {}) => ({ w, h, diff, ...extra });

const CH = (w, h, extra = {}) => L(w, h, 3, { ch: true, ...extra });
const CHALLENGE = [CH(9, 10), CH(10, 12)];

const again = (first8, challenge = CHALLENGE) => [...first8, ...first8.slice(1, 7), ...challenge];

const GENTLE = [
  L(5, 5, 1), L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2), L(7, 7, 3),
  L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2), L(8, 8, 3),
  ...CHALLENGE,
];

const MIXED = [
  L(5, 5, 1), L(5, 5, 1), L(6, 6, 1), L(6, 6, 1), L(6, 6, 2), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2),
  L(7, 7, 2), L(7, 7, 2), L(7, 7, 3), L(8, 8, 2), L(8, 8, 3), L(8, 8, 3),
  ...CHALLENGE,
];

const cycle = (levels, mixes) => levels.map((l, i) => ({ ...l, ...mixes[i % mixes.length] }));

export const GROUPS = { rules: '', mixed: 'Mixed worlds' };

export const WORLDS = [
  {
    key: 1,
    id: 'basics',
    group: 'rules',
    name: 'First Light',
    tagline: 'Two colours, eight neighbours',
    rules: {},
    levels: again([L(4, 4, 1), L(5, 5, 1), L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2), L(8, 8, 2)]),
    tips: [
      'Each number counts how many of its 8 neighbours share its colour. Colour every empty cell to match all the numbers.',
      'Tap a number to see which cells it counts. Pick a colour below, then tap or drag over empty cells.',
      'If a number already sees enough of its own colour, every other neighbour must be the other colour.',
      'If a number needs every empty neighbour to reach its count, they all share its colour.',
      'Stuck? The bulb shows one cell you can prove, and why.',
      'Compare two numbers that share cells. What one of them needs often settles the other.',
    ],
  },
  {
    key: 2,
    id: 'mirror',
    group: 'rules',
    name: 'Mirror',
    tagline: 'The picture is symmetric',
    rules: { sym: 'mirror' },
    intro: 'The solution is mirror-symmetric: every cell matches its twin across the dotted line. Later boards use point symmetry around the centre instead.',
    levels: again(
      [L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2, { sym: 'rot' }), L(8, 8, 2), L(8, 8, 3), L(9, 9, 3, { sym: 'rot' })],
      [CH(9, 10), CH(10, 12, { sym: 'rot' })],
    ),
  },
  {
    key: 3,
    id: 'trio',
    group: 'rules',
    name: 'Trio',
    tagline: 'Three colours',
    rules: { c: 3 },
    intro: 'Now there are three colours. A number still counts only neighbours of its own colour; the others can be either of the remaining two.',
    levels: again([L(4, 4, 1), L(5, 5, 1), L(5, 5, 2), L(6, 6, 2), L(6, 6, 2), L(7, 7, 3), L(7, 7, 3), L(8, 8, 3)]),
  },
  {
    key: 6,
    id: 'cross',
    group: 'rules',
    name: 'Crossroads',
    tagline: 'Only four neighbours',
    rules: { nb: 'cross' },
    intro: 'Numbers now count only the 4 cells directly above, below, left and right. Diagonals do not count.',
    levels: again([L(5, 5, 1), L(5, 5, 1), L(6, 6, 2), L(6, 6, 2), L(7, 7, 2), L(7, 7, 3), L(8, 8, 3), L(8, 8, 3)]),
  },
  {
    key: 11,
    id: 'diag',
    group: 'rules',
    name: 'Diagonals',
    tagline: 'Only the four corners',
    rules: { nb: 'diag' },
    intro: 'Numbers count only the 4 diagonal neighbours. The cells directly beside a number do not count. Look for the small × mark.',
    levels: GENTLE,
  },
  {
    key: 4,
    id: 'hush',
    group: 'rules',
    name: 'Hush',
    tagline: 'Some givens keep quiet',
    rules: { silent: true },
    intro: 'Some coloured cells show no number. Their colour still counts for their neighbours, but they give no count of their own.',
    levels: again([L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2), L(8, 8, 3), L(8, 8, 3), L(9, 9, 3)]),
  },
  {
    key: 5,
    id: 'masks',
    group: 'rules',
    name: 'Masks',
    tagline: 'Numbers with hidden colours',
    rules: { mystery: true },
    intro: 'Striped numbered cells hide their colour. The number counts neighbours that share the hidden colour. Work out the colour and paint it.',
    levels: again([L(5, 5, 1), L(6, 6, 1), L(6, 6, 2), L(7, 7, 2), L(7, 7, 2), L(8, 8, 3), L(8, 8, 3), L(9, 9, 3)]),
  },
  {
    key: 12,
    id: 'contrast',
    group: 'rules',
    name: 'Contrast',
    tagline: 'Count the odd ones out',
    rules: { contrast: true },
    intro: 'Numbers with a <b class="ne"></b>mark count the neighbours that have a DIFFERENT colour from their own cell. Plain numbers still count the same colour.',
    levels: GENTLE,
  },
  {
    key: 7,
    id: 'wrap',
    group: 'rules',
    name: 'Wraparound',
    tagline: 'The edges connect',
    rules: { wrap: true },
    intro: 'The board wraps around: the left edge touches the right edge, and the top touches the bottom. Every number has 8 neighbours.',
    levels: again([L(5, 5, 1), L(5, 5, 1), L(6, 6, 2), L(6, 6, 2), L(7, 7, 2), L(7, 7, 3), L(8, 8, 3), L(8, 8, 3)]),
  },
  {
    key: 8,
    id: 'knight',
    group: 'rules',
    name: 'Knight',
    tagline: 'Count like a chess knight',
    rules: { nb: 'knight' },
    intro: 'Numbers count the cells a chess knight could jump to: two steps one way, one step to the side. Tap a number to see its cells.',
    levels: again([L(5, 5, 1), L(5, 5, 1), L(6, 6, 2), L(6, 6, 2), L(7, 7, 2), L(7, 7, 3), L(8, 8, 3), L(8, 8, 3)]),
  },
  {
    key: 9,
    id: 'quartet',
    group: 'rules',
    name: 'Quartet',
    tagline: 'Four colours',
    rules: { c: 4 },
    intro: 'Four colours. Use notes to track which colours a cell can still be.',
    levels: again([L(4, 4, 1), L(5, 5, 1), L(5, 5, 2), L(6, 6, 2), L(6, 6, 2), L(7, 7, 3), L(7, 7, 3), L(8, 8, 3)]),
  },
  {
    key: 13,
    id: 'shapes',
    group: 'rules',
    name: 'Shapeshifter',
    tagline: 'Every number counts its own way',
    rules: { nb: 'mixed' },
    intro: 'Each number has its own counting shape, shown by the mark in its corner: + the 4 sides, × the 4 diagonals, L knight jumps, no mark all 8 around. Tap a number to check.',
    levels: GENTLE,
  },
  {
    key: 14,
    id: 'tally',
    group: 'rules',
    name: 'Tallies',
    tagline: 'Rows and columns keep count',
    rules: { tally: true },
    intro: 'Numbers outside the board tell how many cells of the first colour are in that row or column. Mix them with the clues on the board.',
    levels: GENTLE,
  },
  {
    key: 15,
    id: 'hall',
    group: 'mixed',
    name: 'Hall of Mirrors',
    tagline: 'Symmetry meets masks',
    rules: {},
    intro: 'Symmetric boards with masked and silent cells. A hidden colour often shows up on the other side of the mirror.',
    levels: cycle(MIXED, [{ sym: 'mirror', mystery: true }, { sym: 'rot', mystery: true }, { sym: 'mirror', silent: true }, { sym: 'rot', silent: true, mystery: true }]),
  },
  {
    key: 16,
    id: 'torus',
    group: 'mixed',
    name: 'Knight’s Torus',
    tagline: 'Knight jumps on a wrapping board',
    rules: {},
    intro: 'Knight-move numbers on a board whose edges connect. Every number reaches 8 cells, wherever it sits.',
    levels: cycle(MIXED, [{ nb: 'knight', wrap: true }, { nb: 'knight', wrap: true, sym: 'rot' }, { nb: 'knight', wrap: true, c: 3 }]),
  },
  {
    key: 17,
    id: 'prism',
    group: 'mixed',
    name: 'Prism',
    tagline: 'Many colours, odd counts',
    rules: {},
    intro: 'Three and four colours with contrast numbers and diagonal counting.',
    levels: cycle(MIXED, [{ c: 3, contrast: true }, { c: 3, nb: 'diag' }, { c: 3, contrast: true, nb: 'diag' }, { c: 4, contrast: true }]),
  },
  {
    key: 18,
    id: 'ledger',
    group: 'mixed',
    name: 'Ledger',
    tagline: 'Tallies with a twist',
    rules: {},
    intro: 'Row and column tallies together with symmetry, a third colour, masks or wrapping edges.',
    levels: cycle(MIXED, [{ tally: true, sym: 'mirror' }, { tally: true, c: 3 }, { tally: true, mystery: true }, { tally: true, wrap: true }]),
  },
  {
    key: 19,
    id: 'chimera',
    group: 'mixed',
    name: 'Chimera',
    tagline: 'Shapes, contrast and masks',
    rules: {},
    intro: 'Every number has its own shape, some count differences, and some hide their colour.',
    levels: cycle(MIXED, [{ nb: 'mixed', contrast: true }, { nb: 'mixed', mystery: true }, { nb: 'mixed', contrast: true, silent: true }, { nb: 'mixed', wrap: true, contrast: true }]),
  },
  {
    key: 10,
    id: 'finale',
    group: 'mixed',
    name: 'Grand Mix',
    tagline: 'Everything at once',
    rules: {},
    intro: 'Every board here mixes two or more rules. Check the rule chips above the board.',
    levels: [
      L(7, 7, 2, { c: 3, sym: 'mirror' }),
      L(7, 7, 2, { silent: true, mystery: true }),
      L(6, 6, 2, { nb: 'knight', wrap: true }),
      L(7, 7, 3, { c: 3, nb: 'cross' }),
      L(7, 7, 3, { c: 3, mystery: true }),
      L(8, 8, 3, { wrap: true, sym: 'rot' }),
      L(7, 7, 3, { c: 4, silent: true }),
      L(9, 9, 3, { c: 3, sym: 'mirror', mystery: true }),
      L(6, 6, 2, { nb: 'mixed', tally: true }),
      L(7, 7, 2, { c: 3, contrast: true }),
      L(7, 7, 2, { nb: 'diag', mystery: true }),
      L(7, 7, 2, { tally: true, sym: 'mirror' }),
      L(7, 7, 3, { nb: 'knight', contrast: true }),
      L(8, 8, 3, { c: 3, nb: 'mixed' }),
      CH(9, 10, { tally: true, contrast: true, mystery: true }),
      CH(10, 12, { c: 3, nb: 'mixed', wrap: true, contrast: true }),
    ],
  },
  {
    key: 20,
    id: 'regions',
    group: 'rules',
    name: 'Districts',
    tagline: 'Outlined areas with their own totals',
    rules: { regions: true },
    intro: 'The board is cut into outlined areas. A small coloured number in an area\u2019s corner says exactly how many cells of that colour the area holds.',
    levels: GENTLE,
  },
  {
    key: 21,
    id: 'sight',
    group: 'rules',
    name: 'Lighthouse',
    tagline: 'Numbers look along their row and column',
    rules: { nb: 'sight' },
    intro: 'A number looks up, down, left and right. It counts the cells of its own colour it can see in a straight line before another colour blocks the view.',
    levels: GENTLE,
  },
  {
    key: 22,
    id: 'no22',
    group: 'rules',
    name: 'No Squares',
    tagline: 'No 2\u00d72 block of one colour',
    rules: { no22: true },
    intro: 'One extra rule for the whole board: no 2\u00d72 square may be a single colour. Three in a corner force the fourth.',
    levels: GENTLE,
  },
  {
    key: 23,
    id: 'conn',
    group: 'rules',
    name: 'Mainland',
    tagline: 'One colour stays in one piece',
    rules: { conn: true },
    intro: 'All cells of the first colour must form one connected piece, touching side to side. No islands, and no cutting the piece in two.',
    levels: GENTLE,
  },
  {
    key: 24,
    id: 'range',
    group: 'rules',
    name: 'Roughly',
    tagline: 'Some numbers give a range',
    rules: { range: true },
    intro: 'Some clues show a range such as 2\u20134. The true count is somewhere in that range, ends included.',
    levels: GENTLE,
  },
  {
    key: 25,
    id: 'twins',
    group: 'rules',
    name: 'Twins',
    tagline: 'Lettered pairs match or differ',
    rules: { twins: true },
    intro: 'Two cells with the same letter are linked. A round badge with = means they have the same colour. A square badge with \u2260 means their colours must differ.',
    levels: GENTLE,
  },
  {
    key: 26,
    id: 'workshop',
    group: 'mixed',
    name: 'Workshop',
    tagline: 'The newer rules, mixed',
    rules: {},
    intro: 'Boards that combine areas, sight lines, no-squares, ranges, twins and the connected colour.',
    levels: cycle(MIXED, [{ regions: true, no22: true }, { nb: 'sight', twins: true }, { range: true, conn: true }, { regions: true, twins: true, c: 3 }, { no22: true, range: true }, { nb: 'sight', regions: true }]),
  },
  {
    key: 27,
    id: 'census',
    group: 'mixed',
    name: 'Census',
    tagline: 'Areas counted twice',
    rules: {},
    intro: 'Area totals together with row and column tallies, a third colour or silent cells. Few numbers, lots of counting.',
    levels: cycle(MIXED, [{ regions: true, tally: true }, { regions: true, silent: true }, { regions: true, c: 3 }, { regions: true, tally: true, mystery: true }]),
  },
  {
    key: 28,
    id: 'quilt',
    group: 'mixed',
    name: 'Quilt',
    tagline: 'No squares, in patterns',
    rules: {},
    intro: 'The no-squares rule on symmetric boards, with three colours or with twins.',
    levels: cycle(MIXED, [{ no22: true, sym: 'mirror' }, { no22: true, sym: 'rot' }, { no22: true, c: 3 }, { no22: true, twins: true }]),
  },
  {
    key: 29,
    id: 'rivers',
    group: 'mixed',
    name: 'Rivers',
    tagline: 'One piece, odd counting',
    rules: {},
    intro: 'The first colour stays in one piece while numbers count sides, knight jumps, areas or tallies.',
    levels: cycle(MIXED, [{ conn: true, nb: 'cross' }, { conn: true, nb: 'knight' }, { conn: true, regions: true }, { conn: true, tally: true }]),
  },
  {
    key: 30,
    id: 'haze',
    group: 'mixed',
    name: 'Haze',
    tagline: 'Ranges on top of everything',
    rules: {},
    intro: 'Range clues combined with contrast, per-number shapes, masks or a third colour.',
    levels: cycle(MIXED, [{ range: true, contrast: true }, { range: true, nb: 'mixed' }, { range: true, mystery: true }, { range: true, c: 3 }]),
  },
  {
    key: 31,
    id: 'fog',
    group: 'mixed',
    name: 'Fog',
    tagline: 'Sight lines with less to see',
    rules: {},
    intro: 'Sight-line numbers with masks, a third colour, silent cells or a mirrored board.',
    levels: cycle(MIXED, [{ nb: 'sight', mystery: true }, { nb: 'sight', c: 3 }, { nb: 'sight', silent: true }, { nb: 'sight', sym: 'mirror' }]),
  },
];

// Campaign order: gentle, easy-to-grasp rules first, the strange ones later,
// then the mixed worlds from mild to wild.
const ORDER = [
  1, 2, 22, 6, 11, 14, 25, 3, 20, 4, 23, 24, 5, 12, 21, 8, 7, 9, 13,
  15, 28, 18, 27, 26, 29, 16, 30, 31, 17, 19, 10,
];
WORLDS.sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));


export const BASE_LEVELS = 16;

const CH_SIZES = [[9, 11], [10, 12]];
const BIG = [
  [6, 6, 2], [7, 7, 2], [7, 7, 3], [8, 8, 2], [8, 8, 3], [8, 8, 3], [9, 9, 2], [9, 9, 2], [9, 9, 3], [9, 9, 3],
  [10, 10, 2], [10, 10, 2], [10, 10, 3], [10, 10, 3], [11, 11, 2], [11, 11, 3], [10, 12, 2], [11, 13, 2],
  [12, 12, 2], [12, 12, 3], [12, 14, 2], [13, 13, 2], [13, 13, 3], [12, 15, 2], [14, 14, 2], [14, 14, 3], [15, 15, 2], [15, 15, 3],
];
for (const W of WORLDS) {
  const base = W.levels;
  const regular = base.filter((l) => !l.ch).map((l) => ({ ...l, w: Math.max(5, l.w), h: Math.max(5, l.h) }));
  const challenges = base.filter((l) => l.ch).map((l, k) => ({ ...l, w: CH_SIZES[k][0], h: CH_SIZES[k][1] }));
  const mixes = [...new Map(base.map(({ w, h, diff, ch, ...rules }) => [JSON.stringify(rules), rules])).values()];
  const big = BIG.map(([w, h, diff], i) => ({ w, h, diff, ...mixes[i % mixes.length] }));
  W.levels = [...base, ...regular, ...challenges, ...big];
}

export const WORLD_UNLOCK = 3;

// What a level may ask of the player, by its place in its world's list.
//   first sixth   intro: every cell follows from one clue or one rule
//   up to 2/3     comparing two clues is allowed, never a what-if
//   last third    a few what-if steps ("suppose this were red...") at most
// maxLevel is the solver level (1 single, 2 pair, 3 what-if).
export function levelLimit(rank, total, cells) {
  if (rank < Math.round(total / 6)) return { maxLevel: 1, maxTrials: 0 };
  if (rank < Math.round((total * 2) / 3)) return { maxLevel: 2, maxTrials: 0 };
  return { maxLevel: 3, maxTrials: cells > 100 ? 3 : 2 };
}

export function levelId(key, l) {
  return `w${key}-${l + 1}`;
}
