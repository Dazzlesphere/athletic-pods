// Shared helpers for the page checks: finding pages, launching Chrome,
// serving the site's fonts locally and settling a page before measuring.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DOCS = path.join(ROOT, 'docs');
const require = createRequire(path.join(ROOT, 'package.json'));

// ---------- arguments: --name value or --flag ----------
export function args(defaults = {}) {
  const out = { ...defaults };
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith('--')) continue;
    const k = a[i].slice(2);
    out[k] = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true;
  }
  return out;
}
export const list = v => (v === undefined || v === true ? [] : String(v).split(',').map(s => s.trim()).filter(Boolean));

// ---------- pages: every built page under docs/, as paths like "stadium/index.html" ----------
// The landing page and docs/theme/ are left out. New theme folders are found without changes here.
export function findPages(filter = []) {
  const found = [];
  const walk = dir => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      const rel = path.relative(DOCS, full).split(path.sep).join('/');
      if (e.isDirectory()) { if (!['assets', 'theme'].includes(rel)) walk(full); }
      else if (e.name.endsWith('.html') && rel !== 'index.html') found.push(rel);
    }
  };
  walk(DOCS);
  found.sort();
  return filter.length ? found.filter(p => filter.some(f => p.includes(f))) : found;
}

// ---------- browser ----------
// Uses CHROME_PATH if set, then /usr/bin/google-chrome, then Playwright's own Chromium
// (install it once with: npx playwright install chromium).
export async function launch() {
  const { chromium } = require('playwright');
  const candidates = [process.env.CHROME_PATH, '/usr/bin/google-chrome'].filter(Boolean);
  const executablePath = candidates.find(p => fs.existsSync(p));
  return chromium.launch({ executablePath, args: ['--no-sandbox'] });
}

// ---------- fonts ----------
// The cloud workspace can't reach Google Fonts, so requests for it are answered from the
// @fontsource packages in devDependencies. A new theme font needs its package here and in package.json.
const FONT_FILES = [
  ['@fontsource/barlow-condensed', ['600', '700', '800', '800-italic']],
  ['@fontsource/inter', ['400', '500', '600', '700']],
  ['@fontsource/zilla-slab', ['600', '700']],
  ['@fontsource/source-sans-3', ['400', '600', '700']],
  ['@fontsource-variable/archivo', ['wdth', 'wdth-italic'], [["'Archivo Variable'", "'Archivo'"]]],
  ['@fontsource/manrope', ['400', '500', '600', '700', '800']],
  ['@fontsource/inter-tight', ['500', '600', '700', '800']],
  // Matchday family
  ['@fontsource/big-shoulders-display', ['700', '800', '900']],
  ['@fontsource/ibm-plex-sans', ['400', '500', '600', '700']],
  ['@fontsource/ibm-plex-mono', ['500', '600']],
  ['@fontsource/fraunces', ['500', '600', '700']],
  ['@fontsource/work-sans', ['400', '500', '600', '700']],
  ['@fontsource/space-grotesk', ['400', '500', '600', '700']],
  ['@fontsource/bricolage-grotesque', ['600', '800']],
  ['@fontsource/dm-sans', ['400', '500', '700']],
];
let fontCss = null;
function buildFontCss() {
  let css = '';
  for (const [pkg, files, renames = []] of FONT_FILES) {
    let dir;
    try { dir = path.dirname(require.resolve(pkg + '/package.json')); } catch { console.warn(`font package missing: ${pkg} (run npm install)`); continue; }
    for (const f of files) {
      const p = path.join(dir, f + '.css');
      if (!fs.existsSync(p)) continue;
      let c = fs.readFileSync(p, 'utf8').replace(/url\(\.\/files\//g, `url(https://fonts.local/${pkg}/files/`);
      for (const [from, to] of renames) c = c.split(from).join(to);
      css += c + '\n';
    }
  }
  return css;
}
// Set USE_GOOGLE_FONTS=1 to load the real Google Fonts instead (on a machine that can reach them).
export async function routeFonts(ctx) {
  if (process.env.USE_GOOGLE_FONTS) return;
  fontCss ??= buildFontCss();
  await ctx.route('https://fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: fontCss }));
  await ctx.route('https://fonts.gstatic.com/**', r => r.abort());
  await ctx.route('https://fonts.local/**', r => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname).slice(1);
    const pkg = rel.startsWith('@') ? rel.split('/').slice(0, 2).join('/') : rel.split('/')[0];
    let file;
    try { file = path.join(path.dirname(require.resolve(pkg + '/package.json')), rel.slice(pkg.length + 1)); } catch { return r.fulfill({ status: 404, body: '' }); }
    if (!fs.existsSync(file)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, contentType: 'font/woff2', body: fs.readFileSync(file) });
  });
}

// ---------- settling a page ----------
// Don't emulate reduced motion: the runtime then never sets data-ready. Instead this waits for
// data-ready, then adds .motion-off so reveals settle, shows every [data-io] block, loads lazy
// images, hides the presenter bar and releases the sticky header so it can't cover a section.
export async function openPage(ctx, url, { settle = true } = {}) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'load' });
  let ready = true;
  try { await page.waitForSelector('.ath[data-ready]', { timeout: 8000 }); } catch { ready = false; }
  await page.evaluate(() => document.fonts.ready);
  if (settle && ready) {
    await page.addStyleTag({ content: '.pz,.pz-show{display:none!important}.site-head{position:static!important}' });
    await page.evaluate(() => {
      document.querySelector('.ath').classList.add('motion-off');
      document.querySelectorAll('[data-io]').forEach(e => e.setAttribute('data-in', ''));
      document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
    });
    await page.waitForTimeout(600);
  }
  return { page, errors, ready };
}

// The three images broken on purpose answer 404; those errors are expected.
export const unexpected = errors => errors.filter(e => !/status of 404/.test(e));
