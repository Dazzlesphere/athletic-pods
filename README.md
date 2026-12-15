# Ashcombe Athletics — website mockups

Presentation mockups for a university athletics website: **14 pages × 4 themes**, built with the same content throughout.

Live site (once GitHub Pages is on): `https://dazzlesphere.github.io/athletic-pods/`

| Theme | Character |
| --- | --- |
| **Stadium** | Bold and dark. Deep ink, signal orange, condensed display type. |
| **Heritage** | Classic collegiate. Navy and gold, slab serifs, pinstripes. |
| **Electric Glass** | Modern. Aurora gradients, frosted glass cards, volt accents. |
| **Linen** | Minimal and neutral. Sand and charcoal, tapered shadows, woven textures. |

**Pages:** Home, All sports, News, Article, Tickets, Facilities, Staff directory. Then a full set for Men's Basketball: Sport hub, Schedule, Roster, Player bio, Stats, Box score and Coach bio.

## Viewing

- `docs/index.html` is the landing page. Pick a theme or jump straight to any page.
- Each theme lives in its own folder (`docs/stadium/`, `docs/heritage/` …), so links always stay inside the theme you are viewing.
- The **presenter bar** at the bottom of every page switches theme on the same page, keeping roughly the same scroll position. It can also jump to any page or hide itself.
- The pages are responsive, so narrow the window or open them on a phone to see the mobile layouts.
- A few images are deliberately missing to show the designed "image unavailable" state.

## Section views

Some sections come in several views that share the same content, so each client can mix and match them. On Home, open **Views** in the presenter bar:

| Section | Views (first is the default) |
| --- | --- |
| Hero | Full-bleed · Preview rail · Split editorial |
| Scoreboard | Game cards · Spotlight · Results table |

Views switch live and work in every theme. The choice stays for the browser tab, and the page URL updates (for example `index.html?hero=rail&scores=table`) so you can share a link that opens with the same views.

How it works: one markup per section, laid out by CSS. A section takes a view from `data-view="…"` on itself (how the CMS should do it), or from `data-<section>-view="…"` on `<html>` (how the presenter bar does it). The views are listed in `VIEWS` in `build/build.mjs`, and their styles are in the "Section views" block at the end of `src/canvas/site.css`. They use theme tokens only, including `--display-k`, each theme's display-type scale.

## Repository layout

```
docs/            Built site, served by GitHub Pages
  assets/        site.css (all themes), photos, scripts
  <theme>/       14 pages per theme
  theme/         Theme tokens (JSON) and the Tailwind v4 bridge
src/canvas/      Source designs (.dc.html) from the Claude design canvas
src/photos/      Source photos
build/           Build scripts
tools/check/     Page checks: render and console errors, spacing, screenshots
```

## How the build works

The designs are authored as canvas components: an HTML template plus a small logic class each. `build/compile.mjs` turns each one into an ES module rendered with Preact. `build/build.mjs` then:

1. Renders every page to static HTML per theme, so the markup is visible in the page source.
2. Writes the theme folders, the landing page and the presenter bar.
3. Makes each page interactive in the browser (carousel, mega menu, tabs, filters, sorting and reveal animations).

Rebuilding:

```bash
npm install
npm run tokens   # optional: refresh docs/theme/tokens from site.css
npm run build    # writes docs/
npm run serve    # http://localhost:8080
npm run check    # every page renders, no console errors, section spacing (see tools/check/)
```

## Theme-builder notes

`docs/theme/` holds the bridge between these mockups and the CMS theme builder:

- each theme as data (`tokens` + `styles`)
- a Tailwind v4 `@theme` mapping onto the same CSS variables

See [`docs/theme/README.md`](docs/theme/README.md).

---

All names, teams, people and results are fictional. Photos are from Pexels.
