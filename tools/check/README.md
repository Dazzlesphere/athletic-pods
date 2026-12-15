# Page checks

Scripts that load the built site in headless Chrome and check it, so a change can be proved before it is pushed. They find pages by scanning `docs/`, so new theme folders are picked up without edits.

Serve the site first:

```bash
npm run build
npm run serve          # http://localhost:8080, leave it running
```

## What's here

| Script | What it does |
| --- | --- |
| `npm run check` (`pages.mjs`) | Loads every page at 1440px and 390px. Fails if a page doesn't render (`.ath[data-ready]`) or logs an unexpected console error. Measures the visible gap between neighbouring blocks and lists tight gaps that involve a `<section>`. Writes `check-report.json`. |
| `compare.mjs` | Compares two reports and lists every gap that changed, to prove a change moved only what it meant to. |
| `npm run shots` (`shots.mjs`) | Screenshots whole pages or one section, settled and with the presenter bar hidden. |

Common options: `--filter stadium/,news` limits pages by path, `--widths 1440,390`, `--base http://localhost:8081` points at another server, and `--query hero=rail&scores=table` picks section views.

## Examples

```bash
# Everything, every width
npm run check

# Before/after spacing proof for one change
node tools/check/pages.mjs --out before.json   # old build
node tools/check/pages.mjs --out after.json    # after the change and a rebuild
node tools/check/compare.mjs before.json after.json

# Screenshots of Home's hero in the preview-rail view, all themes, both widths
node tools/check/shots.mjs --filter /index.html --selector .hero --query hero=rail --label rail

# Before/after shots: serve the old build on 8081, the new one on 8080
node tools/check/shots.mjs --filter news --base http://localhost:8081 --label before
node tools/check/shots.mjs --filter news --label after
```

A handy way to serve the old build: `git worktree add ../old HEAD` and `python3 -m http.server 8081 -d ../old/docs`.

## Things to know

- **Fonts.** Claude's cloud workspace can't reach Google Fonts, so font requests are answered from the `@fontsource` packages in `devDependencies`. A new theme font needs its package added there and an entry in `FONT_FILES` in `lib.mjs`. On a machine that can reach Google, `USE_GOOGLE_FONTS=1` loads the real ones.
- **Chrome.** The scripts use `CHROME_PATH` if set, then `/usr/bin/google-chrome`, then Playwright's own Chromium (`npx playwright install chromium` once).
- **Reduced motion.** Don't emulate it: the runtime then never sets `data-ready`. The scripts add `.motion-off` to `.ath` instead, so reveals settle.
- **Expected errors.** The three images broken on purpose return 404. Those are counted separately and don't fail a check.
- **Changing content.** The countdown on Home and the Sport hub, and the random facility spotlight on Home, differ between loads. Expect them in any pixel comparison.
- **Touching bands.** Full-bleed sections that meet on purpose measure 0px and aren't listed as tight.
