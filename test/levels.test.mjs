import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prepare, isEditable } from '../public/js/board.js';
import { buildModel } from '../public/js/solver.js';
import { findHint } from '../public/js/hint.js';
import { verifyPuzzle, generatePuzzle } from '../public/js/generator.js';
import { CAMPAIGN, GALLERY } from '../public/js/levels-data.js';
import { WORLDS } from '../public/js/campaign.js';
import { PICTURES, pictureSolution } from '../public/js/pictures.js';
import { dailyParams } from '../public/js/daily.js';

function playByHints(p) {
  const prep = prepare(p);
  const model = buildModel(prep, p.kind, p.tl);
  const board = new Int8Array(prep.N).fill(-1);
  for (let i = 0; i < prep.N; i++) if (!isEditable(p.kind[i])) board[i] = prep.sol[i];
  let steps = 0;
  while (board.some((v) => v < 0)) {
    const h = findHint(model, prep, board);
    assert.ok(h, `hint available in ${p.id}`);
    assert.notEqual(h.type, 'wrong');
    assert.equal(board[h.cell], -1);
    board[h.cell] = h.color;
    if (++steps > prep.N) throw new Error('too many steps');
  }
  assert.deepEqual(Array.from(board), Array.from(prep.sol));
}

test('campaign has every world and level, all uniquely solvable', () => {
  assert.equal(CAMPAIGN.length, WORLDS.length);
  CAMPAIGN.forEach((levels, w) => {
    assert.equal(levels.length, WORLDS[w].levels.length);
    for (const p of levels) {
      assert.ok(verifyPuzzle(p), p.id);
      playByHints(p);
    }
  });
});

test('gallery puzzles reproduce their pictures', () => {
  assert.equal(GALLERY.length, PICTURES.length);
  GALLERY.forEach((p, k) => {
    assert.equal(p.sol, pictureSolution(PICTURES[k]).join(''));
    assert.equal(p.palette.length, p.c);
    assert.ok(verifyPuzzle(p), p.id);
    playByHints(p);
  });
});

test('a week of daily puzzles generate and are solvable by hints', () => {
  for (let d = 1; d <= 7; d++) {
    const key = `2026-10-0${d}`;
    const { opts } = dailyParams(key);
    const p = generatePuzzle(opts);
    assert.ok(verifyPuzzle(p), key);
    playByHints({ ...p, id: key });
  }
});

test('hint flags a wrong cell first', () => {
  const p = CAMPAIGN[0][3];
  const prep = prepare(p);
  const model = buildModel(prep, p.kind, p.tl);
  const board = new Int8Array(prep.N).fill(-1);
  for (let i = 0; i < prep.N; i++) if (!isEditable(p.kind[i])) board[i] = prep.sol[i];
  const j = [...p.kind].lastIndexOf('.');
  board[j] = 1 - prep.sol[j];
  assert.deepEqual(findHint(model, prep, board), { type: 'wrong', cell: j });
});

import { weak, dailyKeys } from '../tools/check-rules.mjs';

test('campaign and gallery: every rule a puzzle shows carries a real part of it', () => {
  const bad = [];
  for (const p of [...CAMPAIGN.flat(), ...GALLERY]) {
    const w = weak(p);
    if (w.length) bad.push(`${p.id}: ${w.join(', ')}`);
  }
  assert.deepEqual(bad, []);
});

test('daily: every rule matters, for the next two years of puzzles', () => {
  const bad = [];
  for (const key of dailyKeys()) {
    const w = weak(generatePuzzle(dailyParams(key).opts));
    if (w.length) bad.push(`${key}: ${w.join(', ')}`);
  }
  assert.deepEqual(bad, []);
});

import { allPaletteProblems } from '../tools/art/palette-check.mjs';

test('every paint colour is clearly different from the others and from an empty cell, in both themes', () => {
  assert.deepEqual(allPaletteProblems(), []);
});

import { levelLimit } from '../public/js/campaign.js';
import { solve } from '../public/js/solver.js';

const demands = (p) => solve(buildModel(prepare(p), p.kind, p.tl), { maxLevel: 3 });

test('campaign: intro levels need one clue at a time, what-if steps come late and stay few', () => {
  const bad = [];
  CAMPAIGN.forEach((levels) => {
    levels.forEach((p, rank) => {
      const lim = levelLimit(rank, levels.length, p.w * p.h);
      const r = demands(p);
      if (r.level > lim.maxLevel || r.trials > lim.maxTrials) bad.push(`${p.id} at place ${rank + 1}: level ${r.level}, ${r.trials} what-ifs`);
    });
  });
  assert.deepEqual(bad, []);
});

test('daily: a hard daily needs at most two what-if steps', () => {
  for (let d = 21; d <= 31; d++) {
    const p = generatePuzzle(dailyParams(`2026-12-${d}`).opts);
    assert.ok(verifyPuzzle(p));
    assert.ok(demands(p).trials <= 2, `2026-12-${d}`);
  }
});

test('gallery: a picture needs at most three what-if steps', () => {
  assert.deepEqual(GALLERY.filter((p) => demands(p).trials > 3).map((p) => p.id), []);
});
