// Builds the static presentation site: a catalog of theme families. Each
// family is one layout with its own markup and four variations (themes) on it.
// Pages are server-rendered HTML that becomes interactive in the browser.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { h } from 'preact';
import { renderToString } from 'preact-render-to-string';
import { compileFile } from './compile.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const PHOTOS = path.join(ROOT, 'src/photos');
const OUT = path.join(ROOT, 'docs');
const NM = path.join(ROOT, 'node_modules');

export const THEMES = [
  { id: 'stadium', name: 'Stadium', tag: 'Bold & dark', blurb: 'Night-game energy: deep ink, signal orange, condensed display type and slow gradient orbs.', fonts: 'Barlow Condensed · Inter', swatch: ['#0D1117', '#FF5A1F', '#F3EFE6'] },
  { id: 'heritage', name: 'Heritage', tag: 'Classic collegiate', blurb: 'Navy and gold with slab serifs, pinstripes, double rules and squared corners.', fonts: 'Zilla Slab · Source Sans 3', swatch: ['#0F1C38', '#C9A44C', '#F5F0E3'] },
  { id: 'electric', name: 'Electric Glass', tag: 'Modern & trendy', blurb: 'Aurora gradients, frosted glass cards, volt accents and angled sections.', fonts: 'Archivo · Manrope', swatch: ['#070B22', '#C6FF3D', '#3A63FF'] },
  { id: 'linen', name: 'Linen', tag: 'Minimal & neutral', blurb: 'Quiet sand and charcoal, sentence-case type, tapered shadows and woven textures.', fonts: 'Inter Tight', swatch: ['#1F1E1B', '#D6CDBB', '#F2F0EB'] }
];

export const PAGES = [
  { src: 'Main', file: 'index.html', label: 'Home', group: 'Department' },
  { src: 'Sports', file: 'sports.html', label: 'All sports', group: 'Department' },
  { src: 'News', file: 'news.html', label: 'News', group: 'Department' },
  { src: 'Article', file: 'article.html', label: 'Article', group: 'Department' },
  { src: 'Tickets', file: 'tickets.html', label: 'Tickets', group: 'Department' },
  { src: 'Facilities', file: 'facilities.html', label: 'Facilities', group: 'Department' },
  { src: 'Staff', file: 'staff.html', label: 'Staff directory', group: 'Department' },
  { src: 'Sport', file: 'sport.html', label: 'Sport hub', group: "Men's Basketball" },
  { src: 'Schedule', file: 'schedule.html', label: 'Schedule', group: "Men's Basketball" },
  { src: 'Roster', file: 'roster.html', label: 'Roster', group: "Men's Basketball" },
  { src: 'Player', file: 'player.html', label: 'Player bio', group: "Men's Basketball" },
  { src: 'Stats', file: 'stats.html', label: 'Stats', group: "Men's Basketball" },
  { src: 'Game', file: 'game.html', label: 'Box score', group: "Men's Basketball" },
  { src: 'Coach', file: 'coach.html', label: 'Coach bio', group: "Men's Basketball" }
];

// Switchable section views per page, shown in the presenter bar. The first
// option of each is the default. A choice is kept for the browser tab and
// can be shared as ?hero=rail&scores=table on the page URL.
export const VIEWS = {
  'index.html': [
    { key: 'hero', label: 'Hero', options: [['classic', 'Full-bleed'], ['rail', 'Preview rail'], ['split', 'Split editorial']] },
    { key: 'scores', label: 'Scoreboard', options: [['cards', 'Game cards'], ['spotlight', 'Spotlight'], ['table', 'Results table']] },
    { key: 'standings', label: 'Standings', options: [['table', 'Table'], ['compact', 'Compact']] },
    { key: 'partners', label: 'Partners', options: [['grid', 'Grid'], ['scroll', 'Scroll']] },
    { key: 'logos', label: 'Logos', options: [['mono', 'One colour'], ['color', 'Full colour']] }
  ],
  'sport.html': [
    { key: 'standings', label: 'Standings', options: [['table', 'Table'], ['compact', 'Compact']] }
  ]
};

// Matchday's Home views follow the same contract and keys; the option sets differ.
export const MATCHDAY_VIEWS = {
  'index.html': [
    { key: 'hero', label: 'Hero', options: [['bento', 'Bento'], ['feature', 'Feature'], ['split', 'Split']] },
    { key: 'scores', label: 'Scores', options: [['rail', 'Rail'], ['table', 'Table'], ['spotlight', 'Spotlight']] },
    { key: 'standings', label: 'Standings', options: [['table', 'Table'], ['compact', 'Compact']] },
    { key: 'partners', label: 'Partners', options: [['grid', 'Grid'], ['scroll', 'Scroll']] },
    { key: 'logos', label: 'Logos', options: [['mono', 'One colour'], ['color', 'Full colour']] }
  ],
  'sport.html': [
    { key: 'standings', label: 'Standings', options: [['table', 'Table'], ['compact', 'Compact']] }
  ]
};

const FONTS_ARENA = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,800&family=Inter:wght@400;500;600;700&family=Zilla+Slab:wght@600;700&family=Source+Sans+3:wght@400;600;700&family=Archivo:ital,wdth,wght@0,62..125,700..900;1,62..125,700..900&family=Manrope:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600;700;800&display=swap';
const FONTS_MATCHDAY = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap';

export const MATCHDAY_VARIATIONS = [
  { id: 'floodlight', name: 'Floodlight', tag: 'Night game', blurb: 'Slate and signal red, LED-amber scores and tall condensed caps.', fonts: 'Big Shoulders Display · IBM Plex Sans', swatch: ['#0B0F14', '#FF3B30', '#FFC53D'] },
  { id: 'clubhouse', name: 'Clubhouse', tag: 'Warm & classic', blurb: 'Cream, forest green and brick, soft rounded tiles and a serif display.', fonts: 'Fraunces · Work Sans', swatch: ['#FAF6EE', '#1F5D3A', '#C2502E'] },
  { id: 'scorecard', name: 'Scorecard', tag: 'Swiss & data-first', blurb: 'White, black and cobalt on a hairline grid, square tiles, mono numbers.', fonts: 'Space Grotesk · IBM Plex Mono', swatch: ['#FFFFFF', '#0A0A0A', '#1446FF'] },
  { id: 'spirit', name: 'Spirit', tag: 'Student energy', blurb: 'Pale sky, hot pink and deep purple, pill shapes and sticker shadows.', fonts: 'Bricolage Grotesque · DM Sans', swatch: ['#E9F1FF', '#FF3D8B', '#24135F'] }
];

// A family is one layout with its own sources, stylesheet and fonts. `dir` is
// where its variation folders go under docs/ ('' keeps Arena's original URLs).
// A family appears in the catalog and presenter bar once it has pages.
export const FAMILIES = [
  { id: 'arena', name: 'Arena', tag: 'Full-bleed & editorial', blurb: 'A full-bleed hero carousel, a mega menu, scrolling bands and big condensed headlines.',
    dir: '', src: 'src/canvas', css: 'site.css', fonts: FONTS_ARENA, parts: ['SiteHeader', 'SiteFooter', 'SportNav', 'Standings'],
    variations: THEMES, pages: PAGES, views: VIEWS },
  { id: 'matchday', name: 'Matchday', tag: 'App-like & scores first', blurb: 'Scores up front, bento tiles, rails that scroll sideways and a tab bar on phones.',
    dir: 'matchday/', src: 'src/matchday', css: 'matchday.css', fonts: FONTS_MATCHDAY, parts: ['MdHeader', 'MdFooter', 'MdSportNav', 'MdStandings'],
    variations: MATCHDAY_VARIATIONS, pages: PAGES, views: MATCHDAY_VIEWS }
];
const live = () => FAMILIES.filter(f => f.pages.length);

// Applies the stored or linked views to <html> before first paint.
function viewsScript(views) {
  if (!views || !views.length) return '';
  const map = Object.fromEntries(views.map(v => [v.key, v.options.map(o => o[0])]));
  return `<script>(function(){var V=${JSON.stringify(map)},q=new URLSearchParams(location.search),d=document.documentElement;for(var k in V){var v=q.get(k);try{if(v)sessionStorage.setItem('pz-view-'+k,v);else v=sessionStorage.getItem('pz-view-'+k)}catch(e){}if(v&&v!==V[k][0]&&V[k].indexOf(v)>0)d.setAttribute('data-'+k+'-view',v)}})()</script>`;
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function copy(from, to) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); }

// Path from a page in this family back to docs/.
const up = fam => '../' + fam.dir.split('/').filter(Boolean).map(() => '../').join('');

function shell({ fam, theme, page, title, ssr }) {
  const views = fam.views[page.file] || [];
  const r = up(fam);
  const nav = { theme: theme.id, page: page.file, views, root: r, family: fam.id,
    themes: fam.variations.map(t => ({ id: t.id, name: t.name, color: t.swatch[1] })),
    pages: fam.pages.map(p => ({ file: p.file, label: p.label, group: p.group })),
    families: live().map(f => ({ id: f.id, name: f.name, dir: f.dir, variations: f.variations.map(v => v.id), pages: f.pages.map(p => p.file) })) };
  const js = r + 'assets/js/dc/' + fam.dir;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · ${esc(theme.name)} theme</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fam.fonts)}">
<link rel="stylesheet" href="${r}assets/${fam.css}">
<link rel="stylesheet" href="${r}assets/presenter.css">
${viewsScript(views)}
<style>body{margin:0}</style>
<script type="importmap">{"imports":{"preact":"${r}assets/js/vendor/preact.mjs"}}</script>
<link rel="modulepreload" href="${js}${page.src}.js">
</head>
<body data-theme-folder="${theme.id}">
<div id="app">${ssr}</div>
<script type="module">
import { mount } from '${js}runtime.js';
import Page from '${js}${page.src}.js';
mount(Page, { theme: ${JSON.stringify(theme.id)} }, document.getElementById('app'));
</script>
<script id="presenter-data" type="application/json">${JSON.stringify(nav)}</script>
<script src="${r}assets/presenter.js" defer></script>
</body>
</html>
`;
}

const REPO = 'https://github.com/Dazzlesphere/athletic-pods';

const preview = (fam, t) => `assets/previews/${fam.id === 'arena' ? '' : fam.id + '-'}${t.id}.jpg`;

function familyBlock(fam, multi, fi) {
  const cards = fam.variations.map((t, i) => {
    const base = fam.dir + t.id + '/';
    const extra = [['sport.html', 'Sport hub'], ['player.html', 'Player bio']].filter(([f]) => fam.pages.some(p => p.file === f))
      .map(([f, l]) => `<a href="${base}${f}">${l}</a>`).join('');
    return `
    <article class="card" style="--d:${i * 70}ms">
      <a class="shot" href="${base}index.html" aria-label="Open the ${esc(t.name)} home page">
        <img src="${preview(fam, t)}" alt="" width="1200" height="750" loading="${fi === 0 && i < 2 ? 'eager' : 'lazy'}">
      </a>
      <div class="meta">
        <div class="row"><h${multi ? 3 : 2}>${esc(t.name)}</h${multi ? 3 : 2}><span class="tag">${esc(t.tag)}</span></div>
        <p>${esc(t.blurb)}</p>
        <div class="row small"><span class="sw">${t.swatch.map(c => `<i style="background:${c}"></i>`).join('')}</span><span>${esc(t.fonts)}</span></div>
        <div class="links"><a class="go" href="${base}index.html">Open home <span aria-hidden="true">→</span></a>${extra}</div>
      </div>
    </article>`;
  }).join('');
  if (!multi) return `\n  <div class="wrap grid">${cards}\n  </div>`;
  return `
  <section class="fam wrap" id="${fam.id}" aria-labelledby="fam-${fam.id}">
    <div class="fam-head"><div><span class="kicker">Family ${fi + 1} · ${fam.pages.length} ${fam.pages.length === 1 ? 'page' : 'pages'}</span><h2 id="fam-${fam.id}">${esc(fam.name)}</h2></div><p>${esc(fam.blurb)}</p></div>
    <div class="grid">${cards}
    </div>
  </section>`;
}

function pagesTable(fam, multi) {
  let lastGroup = '';
  const cols = fam.variations.length + 1;
  const rows = fam.pages.map(p => {
    const head = p.group !== lastGroup ? `<tr class="grp"><th colspan="${cols}" scope="colgroup">${esc(p.group)}</th></tr>` : '';
    lastGroup = p.group;
    return head + `<tr><th scope="row">${esc(p.label)}</th>${fam.variations.map(t => `<td><a href="${fam.dir}${t.id}/${p.file}">${esc(t.name)}</a></td>`).join('')}</tr>`;
  }).join('');
  const title = multi ? `Every page in ${esc(fam.name)}` : 'Every page, every theme';
  return `
    <h3 id="pages-${fam.id}">${title}</h3>
    <p class="sub">The department pages, then a full set for one sport (Men's Basketball).</p>
    <div class="tw"><table aria-labelledby="pages-${fam.id}"><tbody>${rows}</tbody></table></div>`;
}

function landing() {
  const fams = live();
  const multi = fams.length > 1;
  const nPages = fams[0].pages.length;
  const intro = multi
    ? `<h1>One athletics site, ${['', 'one', 'two', 'three', 'four'][fams.length] || fams.length} theme families.</h1>
  <p class="lede">Each family is its own layout with four variations on it, over the same content and the same ${nPages} pages, from the home page to box scores and coach bios. Every link keeps you in the family and theme you are viewing.</p>
  <nav class="jump" aria-label="Families">${fams.map(f => `<a href="#${f.id}"><b>${esc(f.name)}</b><span>${esc(f.tag)}</span></a>`).join('')}</nav>
  <div class="hint">Use the <b>bar at the bottom</b> of any page to switch family or theme on the same page.</div>`
    : `<h1>Four themes, one athletics site.</h1>
  <p class="lede">The same content and the same ${nPages} pages, from the home page to box scores and coach bios, styled four ways. Every link keeps you in the theme you are viewing.</p>
  <div class="hint">Use the <b>bar at the bottom</b> of any page to switch theme on the same page.</div>`;
  const blocks = fams.map((f, i) => familyBlock(f, multi, i)).join('');
  const tables = fams.map(f => pagesTable(f, multi)).join('\n    <div class="gap"></div>');
  const sheets = fams.map(f => `<a href="assets/${f.css}">assets/${f.css}</a>`).join(', ');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ashcombe Athletics · Website mockups</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700&display=swap">
<style>
:root{--bg:#F4F3EF;--card:#fff;--ink:#16171A;--text2:#5B5D63;--line:#E2E0D9;--ease:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 15px/1.6 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 28px}
header.top{padding:64px 0 40px}
.kicker{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--text2)}
h1{font:700 clamp(36px,5vw,58px)/1.04 'Inter Tight',Inter,sans-serif;letter-spacing:-.025em;margin:14px 0 18px;max-width:14ch}
.lede{max-width:62ch;color:var(--text2);font-size:16.5px;margin:0}
.hint{display:inline-flex;align-items:center;gap:10px;margin-top:24px;padding:9px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:13px;color:var(--text2)}
.hint b{color:var(--ink);font-weight:600}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;padding-bottom:72px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;animation:rise .8s var(--ease) both;animation-delay:var(--d)}
.shot{display:block;aspect-ratio:16/10;overflow:hidden;background:#E9E7E0;border-bottom:1px solid var(--line)}
.shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .9s var(--ease)}
.shot:hover img{transform:scale(1.025)}
.meta{padding:22px 24px 24px}
.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
h2{font:700 22px/1.2 'Inter Tight',Inter,sans-serif;letter-spacing:-.01em;margin:0}
.tag{font-size:12px;font-weight:500;padding:4px 10px;border-radius:999px;background:var(--bg);color:var(--text2)}
.meta p{margin:10px 0 14px;color:var(--text2)}
.small{font-size:13px;color:var(--text2)}
.sw{display:inline-flex}
.sw i{width:18px;height:18px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px var(--line);margin-right:-5px}
.sw i:last-child{margin-right:4px}
.links{display:flex;gap:18px;flex-wrap:wrap;margin-top:18px;font-size:14px;font-weight:500}
.links a{text-decoration:none;color:var(--text2)}
.links a:hover{color:var(--ink)}
.links .go{color:var(--ink);font-weight:600}
.links .go span{display:inline-block;transition:transform .3s var(--ease)}
.links .go:hover span{transform:translateX(3px)}
section.pages{padding:8px 0 72px}
h3{font:700 26px/1.2 'Inter Tight',Inter,sans-serif;letter-spacing:-.015em;margin:0 0 6px}
.sub{color:var(--text2);margin:0 0 22px}
.tw{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:16px}
table{width:100%;border-collapse:collapse;font-size:14px;min-width:620px}
th,td{text-align:left;padding:11px 18px;border-top:1px solid var(--line)}
tr:first-child th,tr:first-child td{border-top:0}
tbody th{font-weight:500}
.grp th{background:#FAF9F6;font-size:11.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--text2);padding-top:9px;padding-bottom:9px}
td a{color:var(--text2);text-decoration:none;border-bottom:1px solid transparent}
td a:hover{color:var(--ink);border-color:currentColor}
section.dev{padding:0 0 80px}
.dev ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.dev li{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px 20px;color:var(--text2);font-size:14px}
.dev li b{display:block;color:var(--ink);margin-bottom:4px;font-weight:600}
footer{border-top:1px solid var(--line);padding:24px 0 40px;color:var(--text2);font-size:13px}
.fam{padding:8px 0 72px}
.fam-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-bottom:24px;padding-top:28px;border-top:1px solid var(--line)}
.fam-head h2{font-size:34px;letter-spacing:-.02em;margin-top:6px}
.fam-head p{max-width:46ch;margin:0;color:var(--text2)}
.fam .grid{padding-bottom:0}
.meta h3{font-size:22px;letter-spacing:-.01em;margin:0}
.jump{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
.jump a{display:flex;flex-direction:column;gap:2px;padding:12px 18px;border-radius:14px;background:#fff;border:1px solid var(--line);text-decoration:none;min-width:200px}
.jump a span{font-size:13px;color:var(--text2)}
.jump a:hover{border-color:var(--ink)}
.gap{height:40px}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (max-width:860px){.grid,.dev ul{grid-template-columns:1fr}header.top{padding-top:44px}}
@media (prefers-reduced-motion:reduce){.card{animation:none}.shot img,.links .go span{transition:none}}
</style>
</head>
<body>
<header class="top wrap">
  <div class="kicker">Ashcombe Ravens · Website mockups</div>
  ${intro}
</header>
<main>${blocks}
  <section class="pages wrap" aria-label="All pages">${tables}
  </section>
  <section class="dev wrap" aria-labelledby="dev-h">
    <h3 id="dev-h">For developers</h3>
    <p class="sub">Notes for turning the mockups into theme-builder components.</p>
    <ul>
      <li><b>Theme tokens</b>Each theme as JSON data, plus a Tailwind v4 bridge. <a href="${REPO}/tree/main/docs/theme">theme/</a></li>
      <li><b>${multi ? 'Stylesheets' : 'Stylesheet'}</b>${multi ? 'One token-driven stylesheet per family, shared by its four themes.' : 'One token-driven stylesheet shared by all four themes.'} ${sheets}</li>
      <li><b>Markup</b>Pages are server-rendered HTML, then made interactive in the browser. View the source of any page. <a href="${REPO}">Repository</a></li>
    </ul>
  </section>
</main>
<footer class="wrap">Mockups for review. Ashcombe University and all names, teams and results are fictional. Photos from Pexels.</footer>
</body>
</html>
`;
}

export async function build() {
  fs.rmSync(OUT, { recursive: true, force: true });

  copy(path.join(NM, 'preact/dist/preact.mjs'), path.join(OUT, 'assets/js/vendor/preact.mjs'));
  copy(path.join(HERE, 'presenter.js'), path.join(OUT, 'assets/presenter.js'));
  copy(path.join(HERE, 'presenter.css'), path.join(OUT, 'assets/presenter.css'));
  for (const f of fs.readdirSync(PHOTOS)) {
    copy(path.join(PHOTOS, f), path.join(OUT, 'assets/photos', f));
  }

  let count = 0;
  for (const fam of live()) {
    const src = path.join(ROOT, fam.src);
    const js = path.join(OUT, 'assets/js/dc', fam.dir);
    fs.mkdirSync(js, { recursive: true });
    copy(path.join(src, fam.css), path.join(OUT, 'assets', fam.css));
    copy(path.join(HERE, 'runtime.js'), path.join(js, 'runtime.js'));
    const meta = {};
    for (const n of [...fam.parts, ...fam.pages.map(p => p.src)]) {
      meta[n] = compileFile(path.join(src, n + '.dc.html'), js, up(fam) + 'assets/photos/');
    }
    for (const page of fam.pages) {
      const mod = await import(pathToFileURL(path.join(js, page.src + '.js')).href);
      for (const theme of fam.variations) {
        const ssr = renderToString(h(mod.default, { theme: theme.id }));
        const html = shell({ fam, theme, page, title: meta[page.src].title, ssr });
        const file = path.join(OUT, fam.dir, theme.id, page.file);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
        count++;
      }
    }
  }
  fs.cpSync(path.join(HERE, 'static'), OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'index.html'), landing());
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
  return count;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const n = await build();
  console.log('Built', n, 'pages into', path.relative(process.cwd(), OUT) || '.');
}
