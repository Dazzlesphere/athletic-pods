// Screenshots pages or one section of them at each width, settled (reveals done, presenter bar
// hidden, sticky header released). Files are named <page>-<width>[-<label>].png.
//
//   node tools/check/shots.mjs --filter index.html --widths 1440,390 --out shots
//   node tools/check/shots.mjs --filter stadium/index.html --selector .hero --query hero=rail --label rail
//   node tools/check/shots.mjs --filter news --base http://localhost:8081 --label before
//
// --selector  CSS selector of one element to capture (default: the whole page)
// --query     query string for the page, e.g. hero=split&scores=table to pick section views
// --label     extra part for the file name, e.g. before / after / a view name
// Phone widths (under 700px) are captured at 2x for sharpness.
import fs from 'node:fs';
import path from 'node:path';
import { args, list, findPages, launch, routeFonts, openPage, unexpected } from './lib.mjs';

const o = args({ out: 'shots', base: 'http://localhost:8080', widths: '1440,390' });
const pages = findPages(list(o.filter));
if (!pages.length) { console.log('No pages match --filter.'); process.exit(2); }
const widths = list(o.widths).map(Number);
const query = o.query && o.query !== true ? '?' + o.query : '';
const label = o.label && o.label !== true ? '-' + o.label : '';
fs.mkdirSync(o.out, { recursive: true });

const browser = await launch();
let n = 0;
const problems = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: w < 700 ? 2 : 1 });
  await routeFonts(ctx);
  for (const p of pages) {
    const { page, errors, ready } = await openPage(ctx, `${o.base}/${p}${query}`);
    if (!ready || unexpected(errors).length) problems.push(`${p} @${w}: ${ready ? '' : 'not ready; '}${unexpected(errors).slice(0, 2).join(' | ')}`);
    const file = path.join(o.out, `${p.replace(/\.html$/, '').replace(/\//g, '-')}-${w}${label}.png`);
    if (o.selector && o.selector !== true) {
      const el = page.locator(o.selector).first();
      if (await el.count()) { await el.screenshot({ path: file }); n++; } else problems.push(`${p} @${w}: no element matches ${o.selector}`);
    } else { await page.screenshot({ path: file, fullPage: true }); n++; }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`${n} screenshots in ${o.out}/`);
problems.forEach(p => console.log('  ' + p));
process.exitCode = problems.length ? 1 : 0;
