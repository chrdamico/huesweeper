# Huesweeper

A colour logic puzzle for the phone, inspired by *ColorSweeper*. Installable as a PWA, works offline, no build step.

**Play:** https://chrdamico.github.io/huesweeper/

Each number counts how many of its neighbours share the number's own colour. Colour every empty cell so all numbers are right. Every puzzle has exactly one solution and never needs a guess.

## Content

- **Campaign**: 31 worlds × 60 levels (1,860). Each world is one list sorted from easiest to hardest, from 4×4 up to 15×15. Rules: mirror / point symmetry, 3 and 4 colours, silent givens, masks (hidden colour), contrast (count different colours), cross, diagonal, knight, per-number shapes, row/column tallies, wraparound, plus 6 mixed worlds. Six more rules follow: outlined areas with totals, sight lines, no 2×2 squares, a connected colour, range clues and twin cells. The mixed worlds come last (12 of them). Each world has a *Next unsolved* button and an unsolved-only filter. Worlds unlock after 3 solves; Settings can unlock everything.
- **Daily**: one seeded puzzle per day (same for everyone), a rule theme per weekday that alternates weekly, streaks, share text.
- **Endless**: *Quick mix* (difficulty + allowed rules) or *Custom* (exact size up to 15×15, and rules).
- **Gallery**: 100 mystery pictures. The first 32 use plain counting with 2 to 4 colours; the other 68 each add a mix of rules (tallies, areas, twins, ranges, masks, sight lines, wraparound and more). Picture sources and a contact-sheet renderer are in `tools/art/`.
- **Progress safety**: saves only merge (an old window cannot erase progress), a backup copy in storage, and export/import backup codes.
- Pinch to zoom on the board (two fingers zoom and pan, one finger paints); hints scroll the zoomed board to the cell.
- Hints that explain the deduction, undo/redo, notes, mistake highlighting, colour-blind symbols, 6 palettes, light/dark theme, sound and haptics.

## Develop

```bash
npm run serve          # http://localhost:8080
npm test               # solver, generator and level tests
npm run levels         # regenerate public/js/levels-data.js after editing campaign.js or pictures.js
npm run icons          # regenerate icons (needs Python + Pillow)
```

`npm run levels` balances new small levels against the originals by solver effort (`tools/difficulty-report.mjs` prints the comparison). Progress is keyed by level id, so released levels must never change: `test/balance.test.mjs` checks every released level and picture against `test/fixtures/released-levels.json`. After a release, add the new ids to that fixture.

`public/` is the whole site. Engine: `board.js` (rules), `solver.js` (constraint propagation, pair reasoning, trial), `generator.js` (carves clues from a full board while the solver still finishes), `hint.js`.

## Deploy

Static hosting of `public/`. Both pipelines run the tests, stamp the service worker and `js/version.js` with the commit date and SHA (so installed apps update, and Settings shows the running version), and publish:

- **GitHub Pages**: `.github/workflows/pages.yml`. In the repo, set *Settings → Pages → Source* to *GitHub Actions*.
- **GitLab Pages**: `.gitlab-ci.yml` (`pages` job on the default branch).

## Install on a phone

Open the site. Android/Chrome: tap **Install app** on the home screen (or browser menu → *Install app*). iPhone/Safari: *Share → Add to Home Screen*.

Nunito font: SIL Open Font License. Not affiliated with ColorSweeper or its developers.

## Every rule has to matter

A puzzle is only accepted if each rule it shows is needed. For every rule the
check takes that rule's information away (deletes the symmetry, tallies, areas,
no-squares, connected or twins rule; or blanks the clues that carry ranges,
contrast, wraparound, masks, silent cells or one counting shape) and lets the
solver run. At least 20% of the player's cells must then stay unsolved, and
every colour must appear. See `ruleNeeds` in `public/js/generator.js`.

- `npm run check-rules` prints a table for the whole campaign, the gallery and
  two years of daily puzzles, and fails if any puzzle has a weak rule.
  `npm run check-rules -- 30` also samples Endless puzzles (informative only).
- `npm test` runs the same check on campaign, gallery and daily.
- `npm run levels` is incremental: existing levels that pass are kept byte for
  byte; only missing or failing levels are generated.
- Endless uses the same generator, which retries nearby seeds and returns its
  best attempt, so a weak rule is possible there but rare.

## What-if steps are rare and come late

Some puzzles need a what-if step: suppose a cell has a colour, see the clues
clash, conclude it has another colour. These are kept few (`levelLimit` in
`public/js/campaign.js`, `maxTrials` in the generator and solver):

- **Campaign**, by a level's place in its world: the first sixth are intros
  where every cell follows from one clue or one rule; up to two thirds may need
  comparing two clues but never a what-if; the last third may need at most 2
  what-if steps (3 on boards over 100 cells). `npm run levels` replaces any
  level that asks more than its place allows.
- **Gallery**: at most 3 per picture. **Daily** (from 2026-12-21) and
  **Endless** hard boards: at most 2.
- `npm test` checks all of this.

