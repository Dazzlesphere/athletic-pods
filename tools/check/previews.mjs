// Landing-page thumbnails: each variation's home at 1440×900, settled, with the
// presenter bar hidden, saved as a 1200×750 JPEG in build/static/assets/previews/.
// Arena's files are named <variation>.jpg; other families <family>-<variation>.jpg.
//   node tools/check/previews.mjs                 every family
//   node tools/check/previews.mjs --family matchday
import path from 'node:path';
import { args, list, findPages, launch, routeFonts, openPage, ROOT } from './lib.mjs';

const o = args({ base: 'http://localhost:8080' });
const fams = list(o.family);
const out = path.join(ROOT, 'build/static/assets/previews');
const homes = findPages(['/index.html']).filter(p => {
  const fam = p.split('/').length === 3 ? p.split('/')[0] : 'arena';
  return !fams.length || fams.includes(fam);
});

const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1200 / 1440 });
await routeFonts(ctx);
for (const p of homes) {
  const parts = p.split('/');
  const name = parts.length === 3 ? `${parts[0]}-${parts[1]}` : parts[0];
  const { page } = await openPage(ctx, `${o.base}/${p}`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 82 });
  await page.close();
  console.log('preview', name);
}
await browser.close();
