// Tiny runtime for the compiled mockup components (Preact underneath).
// Mirrors the design canvas behaviour: holes, lists, conditionals, imports,
// and a DCLogic base class with state, props and renderVals().
import { h, Component, Fragment, hydrate, render } from 'preact';

const REG = Object.create(null);

// Canvas file names -> static page names inside the same theme folder.
const PAGE = { Main: 'index.html' };
function mapHref(v) {
  if (typeof v !== 'string') return v;
  const m = v.match(/^(?:\.\/)?([A-Z][A-Za-z]+)\.dc\.html(#.*)?$/);
  if (!m) return v;
  return (PAGE[m[1]] || m[1].toLowerCase() + '.html') + (m[2] || '');
}

export class DCLogic extends Component {
  render() {
    const vals = Object.assign({}, this.props, this.renderVals ? this.renderVals() : null);
    return h(Fragment, null, this.constructor.__tpl(vals));
  }
}

export const $ = {
  g(scope, path) {
    const parts = path.split('.');
    let v = scope[parts[0]];
    for (let i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  },
  cat(parts) { return parts.map(p => (p == null || p === false ? '' : String(p))).join(''); },
  each(list, as, scope, fn) {
    if (!list || !list.length) return null;
    return Array.prototype.map.call(list, function (item) {
      const s = Object.create(scope);
      s[as] = item;
      return fn(s);
    });
  },
  h(tag, props) {
    if (props.href !== undefined) props.href = mapHref(props.href);
    const kids = Array.prototype.slice.call(arguments, 2);
    return h(tag, props, kids);
  },
  imp(name, props) {
    const C = REG[name];
    if (!C) throw new Error('Component not loaded: ' + name);
    return h(C, props);
  }
};

export function define(name, Cls, tpl, defaults) {
  Cls.__tpl = tpl;
  Cls.displayName = name;
  // Like the canvas, tweak defaults are not passed as props; each page's
  // code supplies its own fallbacks (e.g. props.theme ?? 'stadium').
  Cls.tweaks = defaults;
  REG[name] = Cls;
  return Cls;
}

// Attach to server-rendered markup; show the designed fallback for photos
// that failed before the page became interactive.
export function mount(Page, props, el) {
  if (el.firstChild) hydrate(h(Page, props), el);
  else render(h(Page, props), el);
  el.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.parentElement) img.parentElement.classList.add('is-broken');
  });
}
