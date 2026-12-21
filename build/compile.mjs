// Compiles canvas .dc.html files into ES modules that render with Preact.
// Each module exports a component class; templates become render functions.
import { Parser } from 'htmlparser2';
import { DomHandler } from 'domhandler';
import fs from 'node:fs';
import path from 'node:path';

export const PHOTO = {
  '9ef4396cb91052da4b354d59154b11f8': 'ash-track.jpg',
  'a349786f863b4684a45356df58417217': 'ash-hurdles.jpg',
  '2ca5294d7f3ea8d01a5099a01725375e': 'ash-stadium-night.jpg',
  '3cae6a85fde52032e38da44153288cf6': 'ash-hoops-huddle.jpg',
  '41bcc624812172498f152a9435b299e7': 'ash-keeper.jpg',
  'b6f594b9356c867ab2b6392b46f48b85': 'ash-swim-blocks.jpg',
  '386bc19118669d127a51fd8094c6136e': 'ash-swim-backstroke.jpg',
  'ab38f0f4acba85b1a6b026cc0ba5eeaa': 'ash-fans.jpg',
  'ec79bace14b9baf6a8e5d9bcf1a1279d': 'hero-track-2400.jpg',
  '931d7e20b440917cbd82420657621028': 'hero-huddle-2400.jpg',
  'ddbb5c6197900cd05d6fae7b71f3503e': 'hero-keeper-2400.jpg',
  // Uploads on the Matchday design canvas (same photos)
  '3599d6835ef290dacec66a921aa202ba': 'hero-track-2400.jpg',
  '38cce89066432357e001d6fad3f4d6e9': 'hero-huddle-2400.jpg',
  'bdfe3a04f18eb1f9e187d2b0801ab43b': 'hero-keeper-2400.jpg',
  '0563e3d396ec7311f6330b884fe241cd': 'ash-stadium-night.jpg',
  '316837b2c056efcce757473c3615e4fc': 'ash-swim-blocks.jpg',
  '65151522f40a6178a276b4544049f331': 'ash-fans.jpg',
  '4a960d015639733d1c9084a3fb148c6e': 'ash-hoops-huddle.jpg',
  '2a1d8b8f8931e642aa3dcfec16834d6a': 'ash-hurdles.jpg',
  '9ff63a5d31297e99de8a6f98f1160416': 'ash-swim-backstroke.jpg'
};

const S = JSON.stringify;
const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;

function valueExpr(expr) {
  if (/^(true|false|null|-?\d+(\.\d+)?)$/.test(expr)) return expr;
  if (/^'[^']*'$/.test(expr)) return expr;
  if (!/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(expr)) throw new Error('Unsupported hole: ' + expr);
  return `$.g(s,${S(expr)})`;
}

// A string that may hold holes -> JS expression.
function interp(str) {
  const parts = [];
  let last = 0, m;
  HOLE.lastIndex = 0;
  while ((m = HOLE.exec(str))) {
    if (m.index > last) parts.push(S(str.slice(last, m.index)));
    parts.push(valueExpr(m[1]));
    last = m.index + m[0].length;
  }
  if (last < str.length) parts.push(S(str.slice(last)));
  if (parts.length === 0) return '""';
  if (parts.length === 1) return parts[0];
  return `$.cat([${parts.join(',')}])`;
}

function textChildren(str) {
  if (!str.includes('{{')) {
    if (/^\s+$/.test(str)) return [S(' ')];
    return [S(str.replace(/\s+/g, ' '))];
  }
  const out = [];
  let last = 0, m;
  HOLE.lastIndex = 0;
  while ((m = HOLE.exec(str))) {
    if (m.index > last) out.push(S(str.slice(last, m.index).replace(/\s+/g, ' ')));
    out.push(valueExpr(m[1]));
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(S(str.slice(last).replace(/\s+/g, ' ')));
  return out;
}

const camel = k => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function propsObj(attribs, forImport) {
  const entries = [];
  for (const [k, v] of Object.entries(attribs)) {
    if (k.startsWith('hint-')) continue;
    if (forImport && k === 'name') continue;
    const key = forImport ? camel(k) : k;
    entries.push(`${S(key)}:${interp(v)}`);
  }
  return `{${entries.join(',')}}`;
}

function children(nodes, ctx) {
  const out = [];
  for (const n of nodes) {
    const c = node(n, ctx);
    if (c) out.push(...(Array.isArray(c) ? c : [c]));
  }
  return out;
}

function node(n, ctx) {
  if (n.type === 'text') return textChildren(n.data);
  if (n.type === 'comment' || n.type === 'directive') return null;
  if (n.type === 'script' || n.type === 'style' || n.type === 'tag') {
    const name = n.name;
    if (name === 'helmet') return null;
    if (name === 'sc-for') {
      const list = interp(n.attribs.list), as = n.attribs.as || 'item';
      return `$.each(${list},${S(as)},s,function(s){return [${children(n.children, ctx).join(',')}];})`;
    }
    if (name === 'sc-if') {
      return `(${interp(n.attribs.value)}?[${children(n.children, ctx).join(',')}]:null)`;
    }
    if (name === 'dc-import') {
      ctx.imports.add(n.attribs.name);
      return `$.imp(${S(n.attribs.name)},${propsObj(n.attribs, true)})`;
    }
    const kids = children(n.children, ctx);
    return `$.h(${S(name)},${propsObj(n.attribs, false)}${kids.length ? ',' + kids.join(',') : ''})`;
  }
  return null;
}

export function compileFile(file, outDir, photoBase) {
  let src = fs.readFileSync(file, 'utf8');
  src = src.replace(/\/_blob\/([0-9a-f]{32})/g, (m, id) => {
    if (!PHOTO[id]) throw new Error('Unknown asset ' + id + ' in ' + file);
    return photoBase + PHOTO[id];
  });
  // Shared files in docs/assets/ (the logo sprite): write /_asset/<file> in a source.
  src = src.replace(/\/_asset\//g, photoBase.replace(/photos\/$/, ''));
  const name = path.basename(file, '.dc.html');
  const title = (src.match(/<title>([^<]*)<\/title>/) || [])[1] || name;
  const tplSrc = src.slice(src.indexOf('<x-dc>') + 6, src.indexOf('</x-dc>'));
  const scriptM = src.match(/<script type="text\/x-dc"[^>]*data-props='([^']*)'[^>]*>([\s\S]*?)<\/script>/);
  const propsSpec = scriptM ? JSON.parse(scriptM[1]) : {};
  const logic = scriptM ? scriptM[2] : 'class Component extends DCLogic {}';
  const defaults = {};
  for (const [k, v] of Object.entries(propsSpec)) if (!k.startsWith('$') && 'default' in v) defaults[k] = v.default;

  const handler = new DomHandler();
  new Parser(handler, { lowerCaseAttributeNames: false, lowerCaseTags: false, recognizeSelfClosing: true, decodeEntities: true }).end(tplSrc);
  const ctx = { imports: new Set() };
  const body = children(handler.root.children, ctx).join(',\n');

  const code = `// Generated from ${name}.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
${[...ctx.imports].map(i => `import './${i}.js';`).join('\n')}
const Component = (function (DCLogic) {
${logic.trim()}
return Component;
})(DCLogic);
export default define(${S(name)}, Component, function (s) { return [
${body}
]; }, ${S(defaults)});
`;
  fs.writeFileSync(path.join(outDir, name + '.js'), code);
  return { name, title, imports: [...ctx.imports], defaults };
}
