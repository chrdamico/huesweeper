// Checks that every rule matters in every puzzle of the fixed game modes.
//   npm run check-rules            campaign + gallery + two years of daily puzzles
//   npm run check-rules -- 30      also samples 30 Endless puzzles per rule (informative)
// "Matters" = with the rule's information removed, at least NEED of the player's
// cells can no longer be solved (see ruleNeeds in public/js/generator.js).
import { CAMPAIGN, GALLERY } from '../public/js/levels-data.js';
import { WORLDS } from '../public/js/campaign.js';
import { ruleNeeds, generatePuzzle, NEED } from '../public/js/generator.js';
import { dailyParams } from '../public/js/daily.js';

export const DAILY_FROM = '2026-12-20';
export const DAILY_DAYS = 742;

export function dailyKeys(from = DAILY_FROM, days = DAILY_DAYS) {
  const [y, m, d] = from.split('-').map(Number);
  return Array.from({ length: days }, (_, k) => new Date(Date.UTC(y, m - 1, d + k)).toISOString().slice(0, 10));
}

export function weak(p) {
  const out = ruleNeeds(p).filter((r) => r.share < NEED).map((r) => `${r.rule} ${(r.share * 100).toFixed(0)}%`);
  if (new Set(p.sol).size !== (p.c || 2)) out.push('a colour is never used');
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const stats = {};
  const bad = [];
  const see = (mode, name, p) => {
    for (const r of ruleNeeds(p)) ((stats[mode] ||= {})[r.rule] ||= []).push(r.share);
    const w = weak(p);
    if (w.length) bad.push(`${mode} ${name}: ${w.join(', ')}`);
  };
  WORLDS.forEach((W, w) => CAMPAIGN[w].forEach((p) => see('campaign', `${W.name} ${p.id}`, p)));
  GALLERY.forEach((p) => see('gallery', p.id, p));
  for (const key of dailyKeys()) see('daily', key, generatePuzzle(dailyParams(key).opts));
  const hard = bad.length;
  const n = +process.argv[2] || 0;
  if (n) {
    const mechs = { mirror: { sym: 'mirror' }, rot: { sym: 'rot' }, silent: { silent: true }, masks: { mystery: true }, contrast: { contrast: true }, wrap: { wrap: true }, shapes: { nb: 'mixed' }, tally: { tally: true }, regions: { regions: true }, no22: { no22: true }, conn: { conn: true }, range: { range: true }, twins: { twins: true } };
    for (const [id, o] of Object.entries(mechs)) for (let k = 0; k < n; k++) see('endless (sample)', `${id} #${k}`, generatePuzzle({ w: 7 + (k % 3), h: 7 + (k % 3), c: 2, diff: 1 + (k % 3), ...o, seed: 1000 + k * 31, attempts: 6 }));
  }
  for (const [mode, rules] of Object.entries(stats)) {
    console.log(`\n${mode}`);
    for (const [rule, a] of Object.entries(rules)) {
      a.sort((x, y) => x - y);
      const pct = (x) => `${(x * 100).toFixed(0)}%`.padStart(4);
      console.log(`  ${rule.padEnd(9)} puzzles ${String(a.length).padStart(4)} | below ${pct(NEED)}: ${String(a.filter((x) => x < NEED).length).padStart(3)} | lowest ${pct(a[0])} | median ${pct(a[a.length >> 1])}`);
    }
  }
  console.log(`\n${hard ? 'FAILED' : 'OK'}: ${hard} campaign/gallery/daily puzzles with a weak rule` + (bad.length > hard ? `; ${bad.length - hard} weak in the Endless sample (allowed)` : ''));
  for (const b of bad.slice(0, 40)) console.log('  ', b);
  process.exit(hard ? 1 : 0);
}
