// Loads every built page at each width, checks it renders (.ath[data-ready]) without console
// errors, and measures the visible gap between neighbouring section-level blocks.
//
//   node tools/check/pages.mjs [--out report.json] [--filter stadium/,news] [--widths 1440,390]
//                              [--base http://localhost:8080] [--query hero=rail]
//
// Serve docs/ first (npm run serve). Exits with code 1 if any page fails to render or logs an
// unexpected error. Gaps under 48px (desktop) or 32px (phone) are listed for a look; full-bleed
// bands that touch on purpose show as 0 and are normal.
import fs from 'node:fs';
import { args, list, findPages, launch, routeFonts, openPage, unexpected } from './lib.mjs';

const o = args({ out: 'check-report.json', base: 'http://localhost:8080', widths: '1440,390' });
const pages = findPages(list(o.filter));
const widths = list(o.widths).map(Number);
const query = o.query && o.query !== true ? '?' + o.query : '';
const TIGHT = w => (w < 700 ? 32 : 48);

// Runs in the page: visible extent of each block (transparent padding ignored), then the gap
// between each pair of stacked neighbours in the section-level containers.
const measure = () => {
  const root = document.querySelector('.ath');
  const clear = c => !c || c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c);
  const own = el => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return 'hidden';
    if (['IMG', 'svg', 'VIDEO', 'CANVAS', 'INPUT', 'SELECT', 'BUTTON', 'TABLE', 'IFRAME'].includes(el.tagName)) return true;
    if (!clear(s.backgroundColor) || s.backgroundImage !== 'none' || s.boxShadow !== 'none') return true;
    return ['borderTopWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderRightWidth'].some(k => parseFloat(s[k]) > 0);
  };
  const vis = (el, depth = 0) => {
    const o = own(el);
    if (o === 'hidden') return null;
    const s = getComputedStyle(el);
    if (s.position === 'absolute' || s.position === 'fixed') return null;
    const r = el.getBoundingClientRect();
    if ((r.height === 0 || r.width === 0) && s.overflow !== 'visible') return null;
    if (o === true || depth > 12) return r.height ? [r.top + scrollY, r.bottom + scrollY] : null;
    let top = Infinity, bot = -Infinity;
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && n.textContent.trim()) {
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const rr of rg.getClientRects()) if (rr.height) { top = Math.min(top, rr.top + scrollY); bot = Math.max(bot, rr.bottom + scrollY); }
      } else if (n.nodeType === 1) {
        const v = vis(n, depth + 1);
        if (v) { top = Math.min(top, v[0]); bot = Math.max(bot, v[1]); }
      }
    }
    return top === Infinity ? null : [top, bot];
  };
  const label = el => {
    let s = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].slice(0, 3).join('.') : '');
    const h = el.querySelector('h1,h2,h3,.eyebrow');
    return h ? `${s} "${h.textContent.trim().slice(0, 30)}"` : s;
  };
  const main = root.querySelector('main');
  const containers = new Set([root, main].filter(Boolean));
  if (main) main.querySelectorAll(':scope > .wrap, :scope > section > .wrap, :scope > div > .wrap, .split > *, .wrap > div:not([class]), .art-body, .a-body').forEach(c => containers.add(c));
  const gaps = [];
  for (const c of containers) {
    const kids = [...c.children].filter(k => !['SCRIPT', 'STYLE'].includes(k.tagName) && !k.classList.contains('site-head')).map(k => ({ k, v: vis(k) })).filter(x => x.v);
    for (let i = 1; i < kids.length; i++) {
      const a = kids[i - 1], b = kids[i];
      const ra = a.k.getBoundingClientRect(), rb = b.k.getBoundingClientRect();
      if (rb.top + 1 < ra.bottom && Math.abs(rb.left - ra.left) > 40) continue; // side by side
      gaps.push({ container: label(c), a: label(a.k), b: label(b.k), gap: Math.round(b.v[0] - a.v[1]) });
    }
  }
  return { gaps, height: document.documentElement.scrollHeight };
};

const browser = await launch();
const report = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  await routeFonts(ctx);
  for (const p of pages) {
    const { page, errors, ready } = await openPage(ctx, `${o.base}/${p}${query}`);
    const m = ready ? await page.evaluate(measure) : { gaps: [], height: 0 };
    report.push({ page: p, width: w, ready, errors: unexpected(errors), expected404: errors.length - unexpected(errors).length, ...m });
    await page.close();
    process.stdout.write('.');
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(o.out, JSON.stringify(report, null, 1));

const bad = report.filter(r => !r.ready || r.errors.length);
console.log(`\n${report.length} page loads (${pages.length} pages × ${widths.length} widths). Report: ${o.out}`);
for (const r of bad) console.log(`  FAIL ${r.page} @${r.width}: ${r.ready ? '' : 'not ready; '}${r.errors.slice(0, 2).join(' | ')}`);
// Only pairs that involve a <section> are listed: that's where cramped spacing hurts. Gaps inside
// components (a heading row above its grid, stacked sidebar boxes) are in the report for reference.
const isSection = l => /^section[.#\s]|^section$/.test(l);
const band = c => /^\w+(#[\w-]+)?\.ath\b|^main\b/.test(c); // full-bleed bands at the top level may touch on purpose
const tight = report.flatMap(r => r.gaps.filter(g => (g.gap > 0 || !band(g.container)) && g.gap < TIGHT(r.width) && (isSection(g.a) || isSection(g.b))).map(g => `  ${r.page} @${r.width}: ${g.gap}px  ${g.a}  →  ${g.b}`));
console.log(tight.length ? `Section gaps under ${TIGHT(1440)}px desktop / ${TIGHT(390)}px phone (top-level bands that touch on purpose not listed):\n${tight.slice(0, 60).join('\n')}${tight.length > 60 ? `\n  … ${tight.length - 60} more in the report` : ''}` : 'No tight gaps.');
process.exitCode = bad.length ? 1 : 0;
