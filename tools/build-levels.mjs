import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { WORLDS, levelId, BASE_LEVELS } from '../public/js/campaign.js';
import { PICTURES, pictureSolution } from '../public/js/pictures.js';
import { generatePuzzle, verifyPuzzle, weakestRule, NEED } from '../public/js/generator.js';
import { hashString } from '../public/js/rng.js';
import { effort } from './difficulty-report.mjs';

const KEEP = ['w', 'h', 'c', 'nb', 'wrap', 'sym', 'shapes', 'inv', 'tally', 'sol', 'kind', 'tl', 'level', 'reg', 'rc', 'rg', 'tw', 'no22', 'conn'];
const pick = (p, extra) => Object.assign(Object.fromEntries(KEEP.filter((k) => p[k] !== undefined).map((k) => [k, p[k]])), extra);

// The build is incremental. A level that already exists and passes the checks
// is kept exactly as it is, so released puzzles never change by accident. Only
// missing levels, and levels where some rule is not meaningful (weakestRule
// below NEED), are generated.
const t0 = Date.now();
const file = fileURLToPath(new URL('../public/js/levels-data.js', import.meta.url));
let old = { CAMPAIGN: [], GALLERY: [] };
try {
  old = await import(`${file}?${Date.now()}`);
} catch {}
const existing = new Map([...old.CAMPAIGN.flat(), ...old.GALLERY].map((p) => [p.id, p]));

const colours = (p) => new Set(p.sol).size === (p.c || 2);
const good = (p) => verifyPuzzle(p) && colours(p) && weakestRule(p).share >= NEED;

function fresh(W, lv, id, target) {
  const found = [];
  for (let k = 0; k < 60 && found.length < 4; k++) {
    const p = generatePuzzle({ c: 2, ...W.rules, ...lv, seed: hashString(`${id}#fix${k}`), attempts: 24 });
    if (good(p)) found.push({ p, e: effort(p) });
  }
  if (!found.length) throw new Error(`no meaningful puzzle for ${id} (${JSON.stringify({ ...W.rules, ...lv })})`);
  if (target == null) return found[0];
  return found.sort((a, b) => Math.abs(Math.log((a.e + 5) / (target + 5))) - Math.abs(Math.log((b.e + 5) / (target + 5))))[0];
}

const replaced = [];
const campaign = WORLDS.map((W) => {
  const out = W.levels.map((lv, n) => {
    const id = levelId(W.key, n);
    const was = existing.get(id);
    if (was && good(was)) {
      const { id: _id, ...p } = was;
      return { p, e: effort(p), id };
    }
    replaced.push(was ? `${id} (${weakestRule(was).rule})` : `${id} (new)`);
    return { ...fresh(W, lv, id, was ? effort(was) : null), id };
  });
  const num = (o) => +o.id.split('-')[1];
  out.sort((a, b) => a.e - b.e || a.p.w * a.p.h - b.p.w * b.p.h || num(a) - num(b));
  console.log(W.name.padEnd(16), out.map((o) => `${o.p.w}x${o.p.h}:${o.e}`).join(' '));
  return out.map((o) => pick(o.p, { id: o.id }));
});

const gallery = PICTURES.map((pic) => {
  const id = `g-${pic.id}`;
  const was = existing.get(id);
  const sol = pictureSolution(pic);
  if (was && was.sol === sol.join('') && good(was)) return { ...was, title: pic.title, palette: pic.palette };
  replaced.push(`${id} (${was ? 'changed' : 'new'})`);
  for (let k = 0; k < 40; k++) {
    const p = generatePuzzle({
      w: pic.rows[0].length,
      h: pic.rows.length,
      c: pic.key.length,
      sol,
      diff: pic.diff,
      seed: hashString(k ? `${pic.id}#${k}` : pic.id),
      attempts: 16,
      ...(pic.rules || {}),
    });
    if (p.sol === sol.join('') && good(p) && (!pic.rules?.sym || p.sym)) return pick(p, { id, title: pic.title, palette: pic.palette });
  }
  throw new Error(`no meaningful puzzle for picture ${pic.id}`);
});

writeFileSync(file, `export const CAMPAIGN = ${JSON.stringify(campaign)};\nexport const GALLERY = ${JSON.stringify(gallery)};\n`);
console.log(`replaced or new: ${replaced.length}`, replaced.join(' '));
console.log('wrote', file, `${campaign.flat().length} levels, ${gallery.length} pictures, ${Date.now() - t0}ms`);
