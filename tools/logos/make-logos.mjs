// Builds the invented sponsor and affiliate logos into one SVG sprite.
//
//   node tools/logos/make-logos.mjs
//
// Writes build/static/assets/logos.svg (copied to docs/assets/ by the build)
// and tools/logos/logos.json (ids, names and viewBoxes for the page data).
// Every brand here is fictional. Wordmarks are converted to outlines, so the
// logos look the same whatever fonts a page loads.
//
// Each shape is filled with var(--logo-mono, <brand colour>). A container that
// sets --logo-mono to currentColor shows the logo in one colour from the theme;
// leaving it unset shows the brand colours.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const FS = path.join(ROOT, 'node_modules/@fontsource');

const cache = {};
function font(pkg, weight, style = 'normal') {
  const key = `${pkg}-${weight}-${style}`;
  if (!cache[key]) {
    const buf = fs.readFileSync(path.join(FS, pkg, 'files', `${pkg}-latin-${weight}-${style}.woff`));
    cache[key] = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  }
  return cache[key];
}

// Lay out runs of text on one baseline. Returns path data and the advance width.
function textPath(runs, x, y) {
  let d = '';
  let cx = x;
  for (const r of runs) {
    const f = font(r.pkg, r.w, r.style);
    const glyphs = f.stringToGlyphs(r.t);
    const scale = r.size / f.unitsPerEm;
    const track = (r.track || 0) * r.size;
    glyphs.forEach((g, i) => {
      d += g.getPath(cx, y, r.size).toPathData(1);
      cx += g.advanceWidth * scale + track;
      if (i < glyphs.length - 1 && !r.noKern) cx += f.getKerningValue(g, glyphs[i + 1]) * scale;
    });
    if (track) cx -= track;
    cx += r.gap || 0;
  }
  return { d, width: cx - x };
}

function bbox(d) {
  // opentype.js writes absolute x,y pairs, so the numbers can be read two at a time.
  const nums = d.match(/-?\d*\.?\d+(?:e-?\d+)?/g).map(Number);
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    x1 = Math.min(x1, nums[i]); x2 = Math.max(x2, nums[i]);
    y1 = Math.min(y1, nums[i + 1]); y2 = Math.max(y2, nums[i + 1]);
  }
  return { x1, y1, x2, y2 };
}

// Marks are drawn in a 48 × 48 box at the origin. Shapes that need holes use evenodd.
const M = {
  chevrons: [{ d: 'M4 24L24 6L44 24V34L24 16L4 34Z', c: 1 }, { d: 'M4 38L24 20L44 38V46L24 28L4 46Z', c: 2 }],
  ring: [{ d: 'M24 2a22 22 0 1 0 .01 0ZM24 8a16 16 0 1 1-.01 0Z', c: 1 }, { d: 'M10 27C15 21 20 21 24 27C28 33 33 33 38 27V33C33 39 28 39 24 33C20 27 15 27 10 33Z', c: 2 }],
  plus: [{ d: 'M10 2H38A8 8 0 0 1 46 10V38A8 8 0 0 1 38 46H10A8 8 0 0 1 2 38V10A8 8 0 0 1 10 2ZM19 11V19H11V29H19V37H29V29H37V19H29V11Z', c: 1 }],
  sun: [{ d: 'M24 14a10 10 0 1 1-.01 0Z', c: 1 }, { d: 'M22 1h4v8h-4ZM22 39h4v8h-4ZM1 22h8v4H1ZM39 22h8v4h-8ZM7.4 10.2l2.8-2.8 5.7 5.7-2.8 2.8ZM32.1 34.9l2.8-2.8 5.7 5.7-2.8 2.8ZM7.4 37.8l5.7-5.7 2.8 2.8-5.7 5.7ZM32.1 13.1l5.7-5.7 2.8 2.8-5.7 5.7Z', c: 2 }],
  bean: [{ d: 'M24 3C37 3 45 13 45 24C45 36 36 45 24 45C11 45 3 35 3 24C3 12 12 3 24 3ZM31 8C19 16 31 31 17 40L20 42C34 33 22 18 34 10Z', c: 1 }],
  tree: [{ d: 'M24 1L37 17H31L42 32H6L17 17H11Z', c: 1 }, { d: 'M20.5 32h7v14h-7Z', c: 2 }],
  bars: [{ d: 'M3 34h8v12H3ZM14 25h8v21h-8ZM25 15h8v31h-8Z', c: 1 }, { d: 'M36 4h8v42h-8Z', c: 2 }],
  shield: [{ d: 'M24 2L44 8V22C44 34 35 42 24 46C13 42 4 34 4 22V8ZM24 11L33 27H27.5V36H20.5V27H15Z', c: 1 }],
  lakes: [{ d: 'M24 1a23 23 0 1 1-.01 0ZM8 19C13 14 18 14 24 19C30 24 35 24 40 19V24C35 29 30 29 24 24C18 19 13 19 8 24ZM8 29C13 24 18 24 24 29C30 34 35 34 40 29V34C35 39 30 39 24 34C18 29 13 29 8 34Z', c: 1 }],
  playbox: [{ d: 'M8 6H40A6 6 0 0 1 46 12V36A6 6 0 0 1 40 42H8A6 6 0 0 1 2 36V12A6 6 0 0 1 8 6ZM19 14V34L35 24Z', c: 1 }],
  book: [{ d: 'M2 9C10 5 18 6 23 11V44C18 39 10 38 2 42ZM46 9C38 5 30 6 25 11V44C30 39 38 38 46 42Z', c: 1 }],
  stream: [{ d: 'M24 30a5 5 0 1 1-.01 0Z', c: 1 }, { d: 'M10 26A20 20 0 0 1 38 26L34.5 29.5A15 15 0 0 0 13.5 29.5ZM3 19A30 30 0 0 1 45 19L41.5 22.5A25 25 0 0 0 6.5 22.5Z', c: 2 }]
};

// A mark built from a glyph cut out of a shape (university shield, boosters roundel).
function glyphMark(base, text, pkg, w, size, x, y) {
  const t = textPath([{ t: text, pkg, w, size, noKern: false }], 0, 0);
  const b = bbox(t.d);
  const ox = x - (b.x1 + b.x2) / 2, oy = y;
  const moved = textPath([{ t: text, pkg, w, size }], ox, oy).d;
  return [{ d: base + moved, c: 1 }];
}

const L = [
  { id: 'sp-northgate', name: 'Northgate Motors', kind: 'sponsor', colors: ['#1E3A8A', '#3B82F6'], mark: M.chevrons,
    lines: [[{ t: 'NORTHGATE', pkg: 'barlow-condensed', w: 800, style: 'italic', size: 30, track: 0.02 }], [{ t: 'MOTORS', pkg: 'barlow-condensed', w: 600, size: 12, track: 0.42 }]] },
  { id: 'sp-halcyon', name: 'Halcyon Credit Union', kind: 'sponsor', colors: ['#0F766E', '#14B8A6'], mark: M.ring,
    lines: [[{ t: 'Halcyon', pkg: 'fraunces', w: 600, size: 30 }], [{ t: 'CREDIT UNION', pkg: 'work-sans', w: 600, size: 10, track: 0.24 }]] },
  { id: 'sp-lakeshore', name: 'Lakeshore Health', kind: 'sponsor', colors: ['#DC2626'], mark: M.plus,
    lines: [[{ t: 'Lakeshore', pkg: 'work-sans', w: 700, size: 27, gap: 6 }, { t: 'Health', pkg: 'work-sans', w: 400, size: 27 }]] },
  { id: 'sp-brightwell', name: 'Brightwell Energy', kind: 'sponsor', colors: ['#B45309', '#F59E0B'], mark: M.sun,
    lines: [[{ t: 'brightwell', pkg: 'space-grotesk', w: 700, size: 29, track: -0.02 }], [{ t: 'ENERGY', pkg: 'space-grotesk', w: 500, size: 11, track: 0.5 }]] },
  { id: 'sp-copperline', name: 'Copperline Coffee Co.', kind: 'sponsor', colors: ['#92400E'], mark: M.bean,
    lines: [[{ t: 'COPPERLINE', pkg: 'zilla-slab', w: 700, size: 27, track: 0.04 }], [{ t: 'COFFEE CO. · EST. 1987', pkg: 'zilla-slab', w: 500, size: 10, track: 0.2 }]] },
  { id: 'sp-pinecrest', name: 'Pinecrest Grocers', kind: 'sponsor', colors: ['#15803D', '#78350F'], mark: M.tree,
    lines: [[{ t: 'Pinecrest', pkg: 'bricolage-grotesque', w: 800, size: 30, track: -0.02 }], [{ t: 'GROCERS', pkg: 'bricolage-grotesque', w: 600, size: 11, track: 0.38 }]] },
  { id: 'sp-vantage', name: 'Vantage Mobile', kind: 'sponsor', colors: ['#6D28D9', '#A78BFA'], mark: M.bars,
    lines: [[{ t: 'vantage', pkg: 'manrope', w: 800, size: 30, gap: 4, track: -0.02 }, { t: 'mobile', pkg: 'manrope', w: 400, size: 30, track: -0.02 }]] },
  { id: 'sp-redwood', name: 'Redwood Insurance', kind: 'sponsor', colors: ['#B91C1C'], mark: M.shield,
    lines: [[{ t: 'Redwood', pkg: 'source-sans-3', w: 700, size: 30 }], [{ t: 'INSURANCE', pkg: 'source-sans-3', w: 600, size: 11, track: 0.42 }]] },

  { id: 'af-nlc', name: 'Northern Lakes Conference', kind: 'affiliate', colors: ['#1D4ED8'], mark: M.lakes,
    lines: [[{ t: 'NORTHERN LAKES', pkg: 'barlow-condensed', w: 700, size: 24, track: 0.04 }], [{ t: 'CONFERENCE', pkg: 'barlow-condensed', w: 600, size: 13, track: 0.5 }]] },
  { id: 'af-ashcombe', name: 'Ashcombe University', kind: 'affiliate', colors: ['#0F1C38'],
    mark: glyphMark('M24 1L45 7V22C45 35 35 43 24 47C13 43 3 35 3 22V7Z', 'A', 'fraunces', 700, 30, 24, 35),
    lines: [[{ t: 'ASHCOMBE', pkg: 'fraunces', w: 600, size: 25, track: 0.08 }], [{ t: 'UNIVERSITY · 1891', pkg: 'fraunces', w: 500, size: 11, track: 0.3 }]] },
  { id: 'af-ravenstv', name: 'Ravens TV', kind: 'affiliate', colors: ['#E11D48'], mark: M.playbox,
    lines: [[{ t: 'RAVENS', pkg: 'big-shoulders-display', w: 800, size: 32, gap: 6, track: 0.02 }, { t: 'TV', pkg: 'big-shoulders-display', w: 400, size: 32 }]] },
  { id: 'af-ravensclub', name: 'The Ravens Club', kind: 'affiliate', colors: ['#0F1C38'],
    mark: glyphMark('M24 1a23 23 0 1 1-.01 0Z', 'RC', 'barlow-condensed', 800, 24, 24, 32),
    lines: [[{ t: 'THE RAVENS CLUB', pkg: 'barlow-condensed', w: 800, size: 24, track: 0.03 }], [{ t: 'ATHLETICS BOOSTERS', pkg: 'barlow-condensed', w: 500, size: 12, track: 0.34 }]] },
  { id: 'af-alumni', name: 'Ashcombe Alumni Association', kind: 'affiliate', colors: ['#7C2D12'], mark: M.book,
    lines: [[{ t: 'Ashcombe Alumni', pkg: 'inter-tight', w: 700, size: 24, track: -0.01 }], [{ t: 'ASSOCIATION', pkg: 'inter-tight', w: 600, size: 10, track: 0.46 }]] },
  { id: 'af-lakesnet', name: 'LakesNet', kind: 'affiliate', colors: ['#0369A1', '#38BDF8'], mark: M.stream,
    lines: [[{ t: 'LakesNet', pkg: 'dm-sans', w: 800, size: 30, track: -0.03 }], [{ t: 'CONFERENCE STREAMING', pkg: 'dm-sans', w: 600, size: 9.5, track: 0.26 }]] }
];

const R = n => Math.round(n * 100) / 100;
const symbols = [];
const manifest = [];
for (const l of L) {
  const parts = [];
  for (const m of l.mark) parts.push({ d: m.d, color: l.colors[(m.c || 1) - 1] || l.colors[0], rule: 'evenodd' });
  const X = 60;
  // Two lines: big name on top, small tagline under it; one line: centred on the mark.
  const ys = l.lines.length === 2 ? [27, 42] : [34];
  let right = 48;
  l.lines.forEach((runs, i) => {
    const t = textPath(runs, X, ys[i]);
    parts.push({ d: t.d, color: l.colors[0], rule: 'nonzero' });
    right = Math.max(right, bbox(t.d).x2);
  });
  // Marks sit in the 0–48 box; only the wordmarks can reach past it.
  let y1 = 0, y2 = 48;
  for (const p of parts.slice(l.mark.length)) { const b = bbox(p.d); y1 = Math.min(y1, b.y1); y2 = Math.max(y2, b.y2); }
  const vb = `0 ${R(y1)} ${R(right + 1)} ${R(y2 - y1)}`;
  symbols.push(`<symbol id="${l.id}" viewBox="${vb}">` +
    parts.map(p => `<path d="${p.d}"${p.rule === 'evenodd' ? ' fill-rule="evenodd"' : ''} style="fill: var(--logo-mono, ${p.color})"/>`).join('') +
    '</symbol>');
  manifest.push({ id: l.id, name: l.name, kind: l.kind, vb });
}

const sprite = `<svg xmlns="http://www.w3.org/2000/svg">\n<!-- Fictional sponsor and affiliate logos for the Ashcombe mockups. Generated by tools/logos/make-logos.mjs. -->\n${symbols.join('\n')}\n</svg>\n`;
const out = path.join(ROOT, 'build/static/assets/logos.svg');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, sprite);
fs.writeFileSync(path.join(HERE, 'logos.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`${L.length} logos → ${path.relative(ROOT, out)} (${Math.round(sprite.length / 1024)} KB)`);
for (const m of manifest) console.log(`  ${m.id.padEnd(14)} ${m.vb.padEnd(24)} ${m.name}`);
