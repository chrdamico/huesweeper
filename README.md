# Huesweeper

A colour logic puzzle for the phone, inspired by *ColorSweeper*. Installable as a PWA, works offline, no build step.

**Play:** https://chrdamico.github.io/huesweeper/

Each number counts how many of its neighbours share the number's own colour. Colour every empty cell so all numbers are right. Every puzzle has exactly one solution and never needs a guess.

## Content

- **Campaign**: 26 worlds × 60 levels (1,560). Each world is one list sorted from easiest to hardest, from 4×4 up to 15×15. Rules: mirror / point symmetry, 3 and 4 colours, silent givens, masks (hidden colour), contrast (count different colours), cross, diagonal, knight, per-number shapes, row/column tallies, wraparound, plus 6 mixed worlds. A second group adds outlined areas with totals, sight lines, no 2×2 squares, a connected colour, range clues and twin cells, plus one mixed world; it opens after 3 solves in the first world. Each world has a *Next unsolved* button and an unsolved-only filter. Worlds unlock after 3 solves; Settings can unlock everything.
- **Daily**: one seeded puzzle per day (same for everyone), a rule theme per weekday that alternates weekly, streaks, share text.
- **Endless**: *Quick mix* (difficulty + allowed rules) or *Custom* (exact size up to 15×15, and rules).
- **Gallery**: 32 picture puzzles that reveal pixel art.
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
