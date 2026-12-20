import { mulberry32, shuffle, randInt } from './rng.js';
import { prepare, symPartner, monoBlocks, colourGroups, isEditable, buildNeighbors } from './board.js';
import { buildModel, solve } from './solver.js';

export function randomSolution(w, h, c, sym, rng, clump = 0.3) {
  const N = w * h;
  const minCount = Math.max(2, Math.floor((0.55 * N) / c));
  for (let attempt = 0; ; attempt++) {
    const s = new Uint8Array(N);
    for (let i = 0; i < N; i++) s[i] = randInt(rng, c);
    const order = shuffle([...Array(N).keys()], rng);
    for (const i of order) {
      if (rng() >= clump) continue;
      const x = i % w;
      const y = (i / w) | 0;
      const opts = [];
      if (x > 0) opts.push(i - 1);
      if (x < w - 1) opts.push(i + 1);
      if (y > 0) opts.push(i - w);
      if (y < h - 1) opts.push(i + w);
      s[i] = s[opts[randInt(rng, opts.length)]];
    }
    if (sym) {
      for (let i = 0; i < N; i++) {
        const j = symPartner(i, w, h, sym);
        if (j > i) s[j] = s[i];
      }
    }
    const counts = new Array(c).fill(0);
    for (let i = 0; i < N; i++) counts[s[i]]++;
    if (counts.every((n) => n >= minCount) || attempt > 50) return s;
  }
}

function fixBlocks(s, w, h, c, sym, rng) {
  for (let pass = 0; pass < 40; pass++) {
    const bad = monoBlocks(s, w, h);
    if (!bad.length) return true;
    for (const i of bad) {
      const cells = [i, i + 1, i + w, i + w + 1];
      const v = s[i];
      if (!cells.every((j) => s[j] === v)) continue;
      const j = cells[randInt(rng, 4)];
      s[j] = (v + 1 + randInt(rng, c - 1)) % c;
      if (sym) s[symPartner(j, w, h, sym)] = s[j];
    }
  }
  return false;
}

function fixConnected(s, w, h, c, rng) {
  const groups = colourGroups(s, w, h, 0).sort((a, b) => b.length - a.length);
  for (const g of groups.slice(1)) for (const j of g) s[j] = 1 + randInt(rng, c - 1);
}

function specialSolution(w, h, c, sym, rng, clump, no22, conn) {
  for (let attempt = 0; attempt < 300; attempt++) {
    const s = randomSolution(w, h, c, sym, rng, conn ? Math.max(clump, 0.45) : clump);
    if (conn) fixConnected(s, w, h, c, rng);
    if (no22 && !fixBlocks(s, w, h, c, sym, rng)) continue;
    if (conn && colourGroups(s, w, h, 0).length !== 1) continue;
    if (sym && s.some((v, i) => s[symPartner(i, w, h, sym)] !== v)) continue;
    const zero = s.filter((v) => v === 0).length;
    if (zero < (w * h) / (c + 2) || zero > w * h - 3) continue;
    return s;
  }
  return null;
}

function randomRegions(w, h, rng) {
  const N = w * h;
  const R = Math.max(2, Math.min(70, Math.round(N / 5)));
  const reg = new Int32Array(N).fill(-1);
  const seeds = shuffle([...Array(N).keys()], rng).slice(0, R);
  seeds.forEach((i, r) => (reg[i] = r));
  const frontier = seeds.slice();
  while (frontier.length) {
    const t = randInt(rng, frontier.length);
    const i = frontier[t];
    const x = i % w;
    const open = [];
    if (x > 0 && reg[i - 1] < 0) open.push(i - 1);
    if (x < w - 1 && reg[i + 1] < 0) open.push(i + 1);
    if (i >= w && reg[i - w] < 0) open.push(i - w);
    if (i < N - w && reg[i + w] < 0) open.push(i + w);
    if (!open.length) {
      frontier[t] = frontier[frontier.length - 1];
      frontier.pop();
      continue;
    }
    const j = open[randInt(rng, open.length)];
    reg[j] = reg[i];
    frontier.push(j);
  }
  return String.fromCharCode(...Array.from(reg, (r) => 48 + r));
}

function randomTwins(w, h, rng) {
  const N = w * h;
  const K = Math.max(2, Math.min(12, Math.round(N / 9)));
  const order = shuffle([...Array(N).keys()], rng);
  const used = new Set();
  const pairs = [];
  for (const a of order) {
    if (pairs.length >= K) break;
    if (used.has(a)) continue;
    const b = order.find((j) => !used.has(j) && j !== a && Math.max(Math.abs((j % w) - (a % w)), Math.abs(((j / w) | 0) - ((a / w) | 0))) >= 2);
    if (b === undefined) continue;
    used.add(a);
    used.add(b);
    pairs.push([a, b]);
  }
  return pairs;
}

function randomRanges(N, rng, rate = 0.55) {
  let out = '';
  for (let i = 0; i < N; i++) out += rng() < rate ? String(1 + randInt(rng, 5)) : '.';
  return out;
}

function carve(prep, opts, rng) {
  const { N, w, h } = prep;
  const { diff, silent, mystery } = opts;
  const tally = !!prep.tally;
  const kind = new Array(N).fill('g');
  const tl = tally ? new Array(h + w).fill('1') : null;
  // With a what-if budget the board is first carved so it needs no what-if at
  // all; a second pass (below) then removes a few more clues within the budget.
  const cap = opts.maxTrials;
  const capped = cap != null && diff >= 3;
  let lvl = capped ? 2 : diff;
  let budget = Infinity;
  const ok = () => solve(buildModel(prep, kind, tl), { maxLevel: lvl, maxTrials: budget }).solved;
  const nLines = tally ? h + w : 0;
  const nReg = prep.regions ? prep.regions.length : 0;
  const order = shuffle([...Array(N + nLines + nReg).keys()], rng);
  const pm = opts.mysteryRate ?? 0.7;
  const ps = opts.silentRate ?? 0.7;
  for (const i of order) {
    if (i >= N + nLines) {
      if (rng() < 0.3) continue;
      const R = prep.regions[i - N - nLines];
      R.shown = false;
      if (!ok()) R.shown = true;
      continue;
    }
    if (i >= N) {
      if (rng() < 0.45) continue;
      tl[i - N] = '0';
      if (!ok()) tl[i - N] = '1';
      continue;
    }
    if (silent && rng() < 0.2) {
      kind[i] = 'p';
      if (ok()) continue;
    }
    if (mystery && rng() < 0.12) {
      kind[i] = 'm';
      if (ok()) continue;
    }
    kind[i] = '.';
    if (ok()) continue;
    if (mystery && rng() < pm) {
      kind[i] = 'm';
      if (ok()) continue;
    }
    if (silent && rng() < ps) {
      kind[i] = 'p';
      if (ok()) continue;
    }
    kind[i] = 'g';
  }
  if (capped && cap > 0) {
    lvl = 3;
    budget = cap;
    for (const i of shuffle([...Array(N).keys()], rng)) {
      if (kind[i] !== 'g') continue;
      kind[i] = '.';
      if (!ok()) kind[i] = 'g';
    }
  }
  return { kind, tl };
}

function stats(kind) {
  const s = { blank: 0, g: 0, p: 0, m: 0 };
  for (const k of kind) {
    if (k === '.') s.blank++;
    else s[k]++;
  }
  return s;
}

const SHAPE_WEIGHTS = [['k', 0.35], ['c', 0.25], ['d', 0.25], ['n', 0.15]];

function randomShapes(N, rng) {
  let out = '';
  for (let i = 0; i < N; i++) {
    let r = rng();
    let code = 'k';
    for (const [k, wgt] of SHAPE_WEIGHTS) {
      if (r < wgt) {
        code = k;
        break;
      }
      r -= wgt;
    }
    out += code;
  }
  return out;
}

function randomInv(N, rng, rate = 0.45) {
  let out = '';
  for (let i = 0; i < N; i++) out += rng() < rate ? '1' : '0';
  return out;
}

// A rule counts as meaningful when at least this share of the player's cells
// cannot be solved without it (see ruleNeeds below).
export const NEED = 0.2;

export function weakestRule(p) {
  let worst = { rule: null, share: 1 };
  for (const r of ruleNeeds(p)) if (r.share < worst.share) worst = r;
  return worst;
}

// Generates a puzzle and, unless a fixed picture is given, keeps trying nearby
// seeds until every rule in it is meaningful. If none of the tries gets there,
// the best one is returned (callers that must be strict check weakestRule).
export function generatePuzzle(opts) {
  const need = opts.need ?? NEED;
  if (opts.sol || need <= 0) return generateOnce(opts);
  const tries = opts.tries ?? (opts.w * opts.h > 144 ? 6 : 12);
  let best = null;
  for (let t = 0; t < tries; t++) {
    const p = generateOnce({ ...opts, seed: ((opts.seed ?? 1) + t * 7919) >>> 0 });
    const share = weakestRule(p).share;
    if (!best || share > best.share) best = { p, share };
    if (share >= need) break;
  }
  return best.p;
}

function generateOnce(opts) {
  const {
    w,
    h,
    c = 2,
    nb = 'king',
    wrap = false,
    sym = null,
    silent = false,
    mystery = false,
    contrast = false,
    tally = false,
    regions = false,
    range = false,
    twins = false,
    no22 = false,
    conn = false,
    diff = 2,
    seed = 1,
    sol = null,
    attempts = 4,
  } = opts;
  if (nb === 'sight' && (wrap || contrast)) return generateOnce({ ...opts, wrap: false, contrast: false });
  if (conn && sym) return generateOnce({ ...opts, sym: null });
  const rng = mulberry32(seed);
  let best = null;
  for (let a = 0; a < attempts; a++) {
    const special = !sol && (no22 || conn);
    const solArr = sol ? Uint8Array.from(sol) : special ? specialSolution(w, h, c, sym, rng, opts.clump ?? 0.3, no22, conn) : randomSolution(w, h, c, sym, rng, opts.clump ?? 0.3);
    if (!solArr) continue;
    const base = { w, h, c, nb, wrap, sym, sol: Array.from(solArr).join('') };
    if (no22) base.no22 = 1;
    if (conn) base.conn = 1;
    if (regions) {
      base.reg = randomRegions(w, h, rng);
      const nR = new Set(base.reg).size;
      base.rc = Array.from({ length: nR }, () => randInt(rng, c)).join('');
    }
    if (range && nb !== 'sight') base.rg = randomRanges(w * h, rng);
    if (twins) {
      const tw = new Array(w * h).fill('.');
      randomTwins(w, h, rng).forEach(([a, b], t) => {
        const ch = String.fromCharCode(97 + t);
        tw[a] = tw[b] = solArr[a] === solArr[b] ? ch : ch.toUpperCase();
      });
      base.tw = tw.join('');
    }
    if (nb === 'mixed') base.shapes = randomShapes(w * h, rng);
    if (contrast) base.inv = randomInv(w * h, rng);
    if (tally) base.tally = true;
    const prep = prepare(base);
    const { kind, tl } = carve(prep, { diff, silent, mystery, mysteryRate: opts.mysteryRate, silentRate: opts.silentRate, maxTrials: opts.maxTrials }, rng);
    const res = solve(buildModel(prep, kind, tl), { maxLevel: diff });
    if (!res.solved) continue;
    const st = stats(kind);
    const contrastUsed = !contrast || kind.some((k, i) => (k === 'g' || k === 'm') && base.inv[i] === '1');
    const tallyUsed = !tally || tl.includes('1');
    if (prep.regions) base.rc = prep.regions.map((R) => (R.shown ? R.k : '-')).join('');
    const regionUsed = !prep.regions || prep.regions.some((R) => R.shown);
    const rangeUsed = !base.rg || kind.some((k, i) => (k === 'g' || k === 'm') && prep.lo[i] !== prep.hi[i]);
    const featureOk = (!silent || st.p > 0) && (!mystery || st.m > 0) && contrastUsed && tallyUsed && regionUsed && rangeUsed;
    const levelOk = res.level === diff || (opts.maxTrials != null && diff >= 3 && res.level === 2);
    const score = (res.level === diff ? 10000 : res.level * 1000 + (levelOk ? 4000 : 0)) + (featureOk ? 5000 : 0) + st.blank * 10 + st.p + st.m;
    if (!best || score > best.score) best = { score, kind, tl, base, level: res.level, st, featureOk };
    if (levelOk && featureOk) break;
  }
  if (!best) return generateOnce({ ...opts, conn: false, no22: false, seed: seed + 1 });
  const p = { ...best.base, kind: best.kind.join(''), diff, level: best.level, seed };
  if (best.tl) p.tl = best.tl.join('');
  if (!p.wrap) delete p.wrap;
  if (!p.sym) delete p.sym;
  if (p.nb === 'king') delete p.nb;
  return p;
}

// How much does each rule of a puzzle matter? For every rule the puzzle shows,
// take that rule's information away and let the solver run as far as it can.
// `share` is the fraction of the player's cells that stay unsolved: 0 means the
// rule could be ignored, 0.3 means 30% of the board hangs on it.
//   - rules that add information (symmetry, tallies, areas, no 2x2 squares,
//     connected colour, twins) are simply deleted;
//   - rules that live on clues (ranges, contrast, wrap, masks, silent cells,
//     each counting shape of a mixed-shape board) lose those clues.
// A single counting shape or the number of colours cannot be taken away.
const dropNumber = (p, pick) => {
  const kind = [...p.kind];
  let n = 0;
  for (let i = 0; i < kind.length; i++) {
    if ((kind[i] !== 'g' && kind[i] !== 'm') || !pick(i)) continue;
    kind[i] = kind[i] === 'g' ? 'p' : '.';
    n++;
  }
  return n ? { ...p, kind: kind.join('') } : null;
};
const swapKind = (p, from, to) => (p.kind.includes(from) ? { ...p, kind: p.kind.replaceAll(from, to) } : null);

const ABLATE = {
  sym: (p) => p.sym && { ...p, sym: undefined },
  tally: (p) => p.tally && { ...p, tally: undefined, tl: undefined },
  regions: (p) => p.reg && p.rc && /[0-9]/.test(p.rc) && { ...p, reg: undefined, rc: undefined },
  no22: (p) => p.no22 && { ...p, no22: undefined },
  conn: (p) => p.conn && { ...p, conn: undefined },
  twins: (p) => p.tw && { ...p, tw: undefined },
  range: (p) => p.rg && p.nb !== 'sight' && dropNumber(p, (i) => p.rg[i] !== '.'),
  contrast: (p) => p.inv && dropNumber(p, (i) => p.inv[i] === '1'),
  wrap: (p) => {
    if (!p.wrap) return null;
    const nb = p.nb === 'mixed' ? 'king' : p.nb || 'king';
    const shapes = p.nb === 'mixed' ? p.shapes : null;
    const flat = buildNeighbors(p.w, p.h, nb, false, shapes);
    const round = buildNeighbors(p.w, p.h, nb, true, shapes);
    return dropNumber(p, (i) => round[i].length !== flat[i].length);
  },
  masks: (p) => swapKind(p, 'm', '.'),
  silent: (p) => swapKind(p, 'p', '.'),
};
for (const code of ['k', 'c', 'n', 'd']) {
  ABLATE[`shape-${code}`] = (p) => p.nb === 'mixed' && p.shapes && dropNumber(p, (i) => p.shapes[i] === code);
}

export function ruleNeeds(p) {
  const out = [];
  for (const [rule, ablate] of Object.entries(ABLATE)) {
    const q = ablate(p);
    if (!q) continue;
    const res = solve(buildModel(prepare(q), q.kind, q.tl), { maxLevel: 3 });
    let open = 0;
    let cells = 0;
    for (let i = 0; i < q.kind.length; i++) {
      if (!isEditable(q.kind[i])) continue;
      cells++;
      const d = res.dom[i];
      if (d & (d - 1)) open++;
    }
    out.push({ rule, share: cells ? open / cells : 0, open });
  }
  return out;
}

export function redundantRules(p) {
  return ruleNeeds(p).filter((r) => r.open === 0).map((r) => r.rule);
}

export function verifyPuzzle(p) {
  const prep = prepare(p);
  const res = solve(buildModel(prep, p.kind, p.tl), { maxLevel: 3 });
  if (!res.solved) return false;
  for (let i = 0; i < prep.N; i++) if (res.dom[i] !== 1 << prep.sol[i]) return false;
  return true;
}
