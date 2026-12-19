export const NEIGHBORHOODS = {
  king: [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]],
  cross: [[0, -1], [-1, 0], [1, 0], [0, 1]],
  knight: [[1, -2], [2, -1], [2, 1], [1, 2], [-1, 2], [-2, 1], [-2, -1], [-1, -2]],
  diag: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
};

export const SHAPE_OF_CODE = { k: 'king', c: 'cross', n: 'knight', d: 'diag' };
export const CODE_OF_SHAPE = { king: 'k', cross: 'c', knight: 'n', diag: 'd', sight: 's' };
export const DIRS4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export function shapeAt(p, i) {
  if (p.nb === 'mixed') return SHAPE_OF_CODE[p.shapes[i]] || 'king';
  return p.nb || 'king';
}

export function buildNeighbors(w, h, nb = 'king', wrap = false, shapes = null) {
  const out = new Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const offs = NEIGHBORHOODS[shapes ? SHAPE_OF_CODE[shapes[i]] || 'king' : nb];
      const set = new Set();
      for (const [dx, dy] of offs) {
        let nx = x + dx;
        let ny = y + dy;
        if (wrap) {
          nx = (nx + w) % w;
          ny = (ny + h) % h;
        } else if (nx < 0 || ny < 0 || nx >= w || ny >= h) {
          continue;
        }
        const j = ny * w + nx;
        if (j !== i) set.add(j);
      }
      out[i] = Int32Array.from(set);
    }
  }
  return out;
}

export function symPartner(i, w, h, sym) {
  const x = i % w;
  const y = (i / w) | 0;
  if (sym === 'mirror') return y * w + (w - 1 - x);
  if (sym === 'rot') return (h - 1 - y) * w + (w - 1 - x);
  return i;
}

export function parseSol(sol) {
  const out = new Uint8Array(sol.length);
  for (let i = 0; i < sol.length; i++) out[i] = sol.charCodeAt(i) - 48;
  return out;
}

export function clueNumbers(sol, nbs, inv = null) {
  const out = new Uint8Array(sol.length);
  for (let i = 0; i < sol.length; i++) {
    let n = 0;
    for (const j of nbs[i]) if (sol[j] === sol[i]) n++;
    out[i] = inv && inv[i] === '1' ? nbs[i].length - n : n;
  }
  return out;
}

export function tallyTotals(sol, w, h, colour = 0) {
  const rows = new Uint8Array(h);
  const cols = new Uint8Array(w);
  for (let i = 0; i < w * h; i++) {
    if (sol[i] !== colour) continue;
    rows[(i / w) | 0]++;
    cols[i % w]++;
  }
  return { rows, cols };
}

export function rayCells(w, h, i, dir) {
  const out = [];
  let x = (i % w) + dir[0];
  let y = ((i / w) | 0) + dir[1];
  while (x >= 0 && y >= 0 && x < w && y < h) {
    out.push(y * w + x);
    x += dir[0];
    y += dir[1];
  }
  return out;
}

export function sightCount(vals, w, h, i) {
  let n = 0;
  for (const d of DIRS4) {
    for (const j of rayCells(w, h, i, d)) {
      if (vals[j] !== vals[i]) break;
      n++;
    }
  }
  return n;
}

export const RANGE_SPANS = { 1: [0, 1], 2: [-1, 0], 3: [-1, 1], 4: [0, 2], 5: [-2, 0] };

export function monoBlocks(vals, w, h) {
  const out = [];
  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w - 1; x++) {
      const i = y * w + x;
      const v = vals[i];
      if (v >= 0 && vals[i + 1] === v && vals[i + w] === v && vals[i + w + 1] === v) out.push(i);
    }
  }
  return out;
}

export function colourGroups(vals, w, h, colour = 0) {
  const N = w * h;
  const seen = new Uint8Array(N);
  const groups = [];
  for (let s = 0; s < N; s++) {
    if (seen[s] || vals[s] !== colour) continue;
    const g = [s];
    seen[s] = 1;
    for (let t = 0; t < g.length; t++) {
      const i = g[t];
      const x = i % w;
      const nb = [];
      if (x > 0) nb.push(i - 1);
      if (x < w - 1) nb.push(i + 1);
      if (i >= w) nb.push(i - w);
      if (i < N - w) nb.push(i + w);
      for (const j of nb) {
        if (!seen[j] && vals[j] === colour) {
          seen[j] = 1;
          g.push(j);
        }
      }
    }
    groups.push(g);
  }
  return groups;
}

export function prepare(p) {
  const N = p.w * p.h;
  const { w, h } = p;
  const sol = parseSol(p.sol);
  const sight = p.nb === 'sight';
  let nbs;
  let nums;
  if (sight) {
    nbs = new Array(N);
    nums = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      nbs[i] = Int32Array.from(DIRS4.flatMap((d) => rayCells(w, h, i, d)));
      nums[i] = sightCount(sol, w, h, i);
    }
  } else {
    nbs = buildNeighbors(w, h, p.nb === 'mixed' ? 'king' : p.nb || 'king', !!p.wrap, p.nb === 'mixed' ? p.shapes : null);
    nums = clueNumbers(sol, nbs, p.inv);
  }
  const same = p.inv ? clueNumbers(sol, nbs) : nums;
  const inv = new Uint8Array(N);
  if (p.inv) for (let i = 0; i < N; i++) inv[i] = p.inv[i] === '1' ? 1 : 0;
  const partner = new Int32Array(N).fill(-1);
  if (p.sym) {
    for (let i = 0; i < N; i++) {
      const j = symPartner(i, w, h, p.sym);
      if (j !== i) partner[i] = j;
    }
  }
  const tally = p.tally ? tallyTotals(sol, w, h) : null;
  const lo = Uint8Array.from(nums);
  const hi = Uint8Array.from(nums);
  if (p.rg && !sight) {
    for (let i = 0; i < N; i++) {
      const span = RANGE_SPANS[p.rg[i]];
      if (!span) continue;
      lo[i] = Math.max(0, nums[i] + span[0]);
      hi[i] = Math.min(nbs[i].length, nums[i] + span[1]);
    }
  }
  let regions = null;
  if (p.reg) {
    regions = [];
    for (let i = 0; i < N; i++) {
      const r = p.reg.charCodeAt(i) - 48;
      (regions[r] ||= { cells: [], k: 0, n: 0, shown: false }).cells.push(i);
    }
    regions.forEach((R, r) => {
      const ch = p.rc ? p.rc[r] : '0';
      R.shown = ch !== '-' && ch !== undefined;
      R.k = R.shown ? +ch : 0;
      R.n = R.cells.filter((j) => sol[j] === R.k).length;
      R.cells = Int32Array.from(R.cells);
    });
  }
  let twins = null;
  if (p.tw) {
    const by = new Map();
    for (let i = 0; i < N; i++) {
      const ch = p.tw[i];
      if (ch === '.') continue;
      const key = ch.toLowerCase();
      if (!by.has(key)) by.set(key, { a: i, b: -1, same: ch === key, id: key.toUpperCase() });
      else by.get(key).b = i;
    }
    twins = [...by.values()].filter((t) => t.b >= 0);
  }
  let blocks = null;
  if (p.no22) {
    blocks = [];
    for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) blocks.push(Int32Array.of(y * w + x, y * w + x + 1, (y + 1) * w + x, (y + 1) * w + x + 1));
  }
  return { N, C: p.c, w, h, sol, nbs, nums, same, inv, partner, tally, sight, lo, hi, regions, twins, blocks, conn: !!p.conn };
}

export function clueLabel(prep, i) {
  return prep.lo[i] === prep.hi[i] ? String(prep.nums[i]) : `${prep.lo[i]}–${prep.hi[i]}`;
}

export function shownCount(prep, vals, i) {
  if (prep.sight) return sightCount(vals, prep.w, prep.h, i);
  let n = 0;
  for (const j of prep.nbs[i]) if (vals[j] === vals[i]) n++;
  return prep.inv[i] ? prep.nbs[i].length - n : n;
}

export function brokenRules(prep, kind, vals, tl = null) {
  const { N, w, h } = prep;
  const out = [];
  for (let i = 0; i < N; i++) {
    if (!hasClue(kind[i])) continue;
    const n = shownCount(prep, vals, i);
    if (n < prep.lo[i] || n > prep.hi[i]) {
      out.push('clue');
      break;
    }
  }
  for (let i = 0; i < N; i++) {
    if (prep.partner[i] >= 0 && vals[prep.partner[i]] !== vals[i]) {
      out.push('sym');
      break;
    }
  }
  if (prep.tally) {
    const t = tallyTotals(vals, w, h);
    let bad = false;
    for (let r = 0; r < h; r++) if ((!tl || tl[r] === '1') && t.rows[r] !== prep.tally.rows[r]) bad = true;
    for (let c = 0; c < w; c++) if ((!tl || tl[h + c] === '1') && t.cols[c] !== prep.tally.cols[c]) bad = true;
    if (bad) out.push('tally');
  }
  if (prep.regions && prep.regions.some((R) => R.shown && R.cells.filter((j) => vals[j] === R.k).length !== R.n)) out.push('region');
  if (prep.twins && prep.twins.some((t) => (vals[t.a] === vals[t.b]) !== t.same)) out.push('twin');
  if (prep.blocks && monoBlocks(vals, w, h).length) out.push('block');
  if (prep.conn && colourGroups(vals, w, h, 0).length > 1) out.push('conn');
  return out;
}

export function isEditable(kind) {
  return kind === '.' || kind === 'm';
}

export function hasClue(kind) {
  return kind === 'g' || kind === 'm';
}
