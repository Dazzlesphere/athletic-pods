// Compares two reports from pages.mjs and lists every gap that changed, appeared or went away.
// Use it to prove a change moved only what it meant to:
//
//   node tools/check/pages.mjs --out before.json   (on the old build)
//   node tools/check/pages.mjs --out after.json    (after rebuilding)
//   node tools/check/compare.mjs before.json after.json
import fs from 'node:fs';

const [fa, fb] = process.argv.slice(2);
if (!fa || !fb) { console.log('usage: node tools/check/compare.mjs before.json after.json'); process.exit(2); }
const A = JSON.parse(fs.readFileSync(fa, 'utf8')), B = JSON.parse(fs.readFileSync(fb, 'utf8'));
const key = r => `${r.page} @${r.width}`;
const byKey = new Map(B.map(r => [key(r), r]));
let changed = 0;
for (const ra of A) {
  const rb = byKey.get(key(ra));
  if (!rb) { console.log(`only in ${fa}: ${key(ra)}`); continue; }
  const ga = new Map(ra.gaps.map(g => [`${g.container}|${g.a}|${g.b}`, g.gap]));
  const gb = new Map(rb.gaps.map(g => [`${g.container}|${g.a}|${g.b}`, g.gap]));
  for (const k of new Set([...ga.keys(), ...gb.keys()])) {
    if (ga.get(k) === gb.get(k)) continue;
    changed++;
    const [, a, b] = k.split('|');
    console.log(`${key(ra)}: ${ga.get(k) ?? '—'} → ${gb.get(k) ?? '—'}px  ${a}  →  ${b}`);
  }
}
console.log(changed ? `${changed} gaps changed.` : 'No gaps changed.');
