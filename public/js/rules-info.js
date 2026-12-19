export const RULE_INFO = {
  classic: {
    label: 'Classic',
    desc: 'Each number counts how many of its 8 neighbours share its colour. Colour every empty cell so all numbers are right.',
  },
  c3: {
    label: '3 colours',
    desc: 'Three colours are in play. A number counts only neighbours of its own colour.',
  },
  c4: {
    label: '4 colours',
    desc: 'Four colours are in play. A number counts only neighbours of its own colour. Notes help you track what a cell can still be.',
  },
  mirror: {
    label: 'Mirror',
    desc: 'The solution is mirror-symmetric across the dotted line. Each cell has the same colour as its twin on the other side.',
  },
  rot: {
    label: 'Point symmetry',
    desc: 'The solution looks the same when you turn the board upside down. Each cell matches the cell opposite it through the centre.',
  },
  silent: {
    label: 'Silent',
    desc: 'Some given cells show a colour but no number. Their colour still counts for their neighbours.',
  },
  masks: {
    label: 'Masks',
    desc: 'Striped cells hide their colour but show a number. The number counts neighbours that share the hidden colour. Paint the cell once you know it.',
  },
  cross: {
    label: 'Cross',
    desc: 'Numbers count only the 4 cells directly above, below, left and right. Diagonals do not count.',
  },
  knight: {
    label: 'Knight',
    desc: 'Numbers count the cells a chess knight could jump to: two steps in one direction, then one step to the side.',
  },
  diag: {
    label: 'Diagonal',
    desc: 'Numbers count only the 4 diagonal neighbours (marked \u00d7). The cells directly beside them do not count.',
  },
  contrast: {
    label: 'Contrast',
    desc: 'Numbers with a <b class="ne"></b>mark count the neighbours that have a DIFFERENT colour from their own cell. Plain numbers still count the same colour.',
  },
  shapes: {
    label: 'Shapes',
    desc: 'Each number has its own counting shape, shown by its corner mark: + the 4 sides, \u00d7 the 4 diagonals, L knight jumps, no mark all 8 around.',
  },
  tally: {
    label: 'Tallies',
    desc: 'Numbers outside the board count the cells of the first colour in that row or column. Tap one to light up its line.',
  },
  regions: {
    label: 'Areas',
    desc: 'The board is cut into outlined areas. The small coloured number in an area\u2019s corner says exactly how many cells of that colour the area holds. Areas without a number can hold anything.',
  },
  sight: {
    label: 'Sight',
    desc: 'A number looks up, down, left and right. It counts the cells of its own colour it can see in a straight line before another colour blocks the view.',
  },
  no22: {
    label: 'No squares',
    desc: 'No 2\u00d72 square may be a single colour, anywhere on the board.',
  },
  conn: {
    label: 'Connected',
    desc: 'All cells of the first colour must form one connected piece, touching side to side (not diagonally).',
  },
  range: {
    label: 'Ranges',
    desc: 'Some clues show a range such as 2\u20134 instead of one number. The true count lies in that range, ends included.',
  },
  twins: {
    label: 'Twins',
    desc: 'Two cells with the same letter are linked. A round badge with = means they have the same colour. A square badge with \u2260 means their colours must differ.',
  },
  wrap: {
    label: 'Wrap',
    desc: 'The board wraps around. The left edge touches the right edge, and the top edge touches the bottom.',
  },
};

export function rulesOf(p) {
  const out = [];
  if (p.c === 3) out.push('c3');
  if (p.c === 4) out.push('c4');
  if (p.sym === 'mirror') out.push('mirror');
  if (p.sym === 'rot') out.push('rot');
  if (p.nb === 'cross') out.push('cross');
  if (p.nb === 'knight') out.push('knight');
  if (p.nb === 'diag') out.push('diag');
  if (p.nb === 'mixed') out.push('shapes');
  if (p.nb === 'sight') out.push('sight');
  if (p.reg && p.rc && /[0-9]/.test(p.rc)) out.push('regions');
  if (p.no22) out.push('no22');
  if (p.conn) out.push('conn');
  if (p.rg && [...p.kind].some((k, i) => (k === 'g' || k === 'm') && p.rg[i] !== '.')) out.push('range');
  if (p.tw) out.push('twins');
  if (p.wrap) out.push('wrap');
  if (p.tally && (!p.tl || p.tl.includes('1'))) out.push('tally');
  if (p.inv && [...p.kind].some((k, i) => (k === 'g' || k === 'm') && p.inv[i] === '1')) out.push('contrast');
  if (p.kind.includes('p')) out.push('silent');
  if (p.kind.includes('m')) out.push('masks');
  if (!out.length) out.push('classic');
  return out;
}

export const DIFF_NAMES = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
