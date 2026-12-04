// Generated from Stats.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SportNav.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { mode: 'per', sort: 'pts', dir: 'desc' };
    this.root = null;
    this.setRoot = function (el) { self.root = el; };
    // If a photo fails to load, mark its frame so the designed fallback shows.
    this.imgErr = function (e) { var box = e.currentTarget.parentElement; if (box) box.classList.add('is-broken'); };
  }
  componentDidMount() {
    // Reveal each block once as it scrolls into view (shared pattern across pages).
    var root = this.root;
    if (!root) return;

    root.setAttribute('data-fonts', '');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-io]').forEach(function (el) { el.setAttribute('data-in', ''); });
      return;
    }
    this.io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    this.observeAll();
    root.setAttribute('data-ready', '');
  }
  componentDidUpdate() { this.observeAll(); }
  componentWillUnmount() { if (this.io) this.io.disconnect();  }
  observeAll() {
    var io = this.io, root = this.root;
    if (!io || !root) return;
    root.querySelectorAll('[data-io]:not([data-in])').forEach(function (el) { io.observe(el); });
  }

  renderVals() {
    var self = this;
    var s = this.state;
    var out = (function () {
    var P = [
      { n: 0, name: 'Malik Hayes', gp: 7, min: 32.6, pts: 18.4, reb: 4.1, ast: 5.3, stl: 1.6, blk: 0.1, fg: 47.2, tp: 39.1, ft: 86.0 },
      { n: 10, name: 'Sam Okoro', gp: 7, min: 29.4, pts: 13.9, reb: 8.6, ast: 1.4, stl: 0.9, blk: 0.7, fg: 54.8, tp: 25.0, ft: 68.2 },
      { n: 32, name: 'Marcus Reed', gp: 7, min: 24.1, pts: 11.3, reb: 7.9, ast: 1.1, stl: 0.4, blk: 2.1, fg: 58.3, tp: 0.0, ft: 61.5 },
      { n: 3, name: 'Ezra Collins', gp: 7, min: 28.0, pts: 10.7, reb: 3.0, ast: 2.9, stl: 1.0, blk: 0.1, fg: 44.6, tp: 42.5, ft: 81.8 },
      { n: 5, name: 'Andre Lucas', gp: 7, min: 21.7, pts: 8.9, reb: 5.1, ast: 1.7, stl: 0.9, blk: 0.4, fg: 48.1, tp: 33.3, ft: 72.0 },
      { n: 1, name: 'Theo Brandt', gp: 7, min: 22.3, pts: 6.6, reb: 1.9, ast: 3.4, stl: 1.3, blk: 0.0, fg: 40.4, tp: 34.8, ft: 78.6 },
      { n: 21, name: 'Caleb Moore', gp: 7, min: 13.6, pts: 5.4, reb: 4.2, ast: 0.6, stl: 0.3, blk: 0.9, fg: 52.0, tp: 0.0, ft: 66.7 },
      { n: 11, name: 'Ben Whitaker', gp: 6, min: 11.2, pts: 4.1, reb: 1.5, ast: 0.8, stl: 0.5, blk: 0.2, fg: 41.7, tp: 36.4, ft: 75.0 },
      { n: 4, name: 'Jordan Price', gp: 6, min: 9.0, pts: 3.3, reb: 1.0, ast: 1.2, stl: 0.3, blk: 0.0, fg: 37.5, tp: 30.0, ft: 83.3 }
    ];
    var tot = s.mode === 'tot';
    var counting = { min: 1, pts: 1, reb: 1, ast: 1, stl: 1, blk: 1 };
    var defs = [['gp', 'GP'], ['min', 'MIN'], ['pts', 'PTS'], ['reb', 'REB'], ['ast', 'AST'], ['stl', 'STL'], ['blk', 'BLK'], ['fg', 'FG%'], ['tp', '3P%'], ['ft', 'FT%']];
    var val = function (p, k) { return tot && counting[k] ? Math.round(p[k] * p.gp) : p[k]; };
    var fmt = function (p, k) { var v = val(p, k); return k === 'gp' || (tot && counting[k]) ? String(v) : v.toFixed(1); };
    var rows = P.slice().sort(function (a, b) { var d = val(a, s.sort) - val(b, s.sort); return s.dir === 'desc' ? -d : d; });
    return {
      setRoot: this.setRoot,
      isPer: !tot, isTot: tot, mPer: tot ? '' : 'is-on', mTot: tot ? 'is-on' : '',
      setPer: function () { self.setState({ mode: 'per' }); },
      setTot: function () { self.setState({ mode: 'tot' }); },
      cols: defs.map(function (c) {
        var on = s.sort === c[0];
        return { label: c[1], cls: 'sort' + (on ? ' is-on' + (s.dir === 'asc' ? ' asc' : '') : ''), aria: on ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none',
          pick: function () { self.setState({ sort: c[0], dir: on && s.dir === 'desc' ? 'asc' : 'desc' }); } };
      }),
      rows: rows.map(function (p) {
        return { n: p.n, name: p.name, cells: defs.map(function (c) { return { v: fmt(p, c[0]), cls: s.sort === c[0] ? 'num is-sort' : 'num' }; }) };
      })
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Stats", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.imp("SportNav",{"active":"stats"})," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("section",{"data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Through 7 games"),$.h("h2",{"class":"h2"},"Team leaders"))," ",$.h("div",{"class":"toolbar rv","style":"--d: 1"},$.h("label",{"class":"sr","for":"season"},"Season"),$.h("span",{"class":"sel"},$.h("select",{"id":"season"},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")),$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"}))),$.h("a",{"href":"#","class":"btn-line"},"Download PDF")))," ",$.h("div",{"class":"leaders"}," ",$.h("div",{"class":"box leader lift rv","style":"--d: 0"}," ",$.h("div",{"class":"leader-k"},$.h("span",{},"Points"),$.h("span",{},"Per game"))," ",$.h("a",{"href":"Player.dc.html","class":"leader-top"},$.h("span",{"class":"avatar","style":"width: 56px; height: 56px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{"class":"leader-n"},$.h("b",{},"Malik Hayes"),$.h("span",{},"#0")),$.h("span",{"class":"leader-v"},"18.4"))," ",$.h("div",{"class":"bars"},$.h("span",{"class":"bar-row","style":"--r: 0"},$.h("span",{},$.h("span",{},"Malik Hayes"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 1"}))),$.h("b",{},"18.4")),$.h("span",{"class":"bar-row","style":"--r: 1"},$.h("span",{},$.h("span",{},"Sam Okoro"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.755"}))),$.h("b",{},"13.9")),$.h("span",{"class":"bar-row","style":"--r: 2"},$.h("span",{},$.h("span",{},"Marcus Reed"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.614"}))),$.h("b",{},"11.3")))," ")," ",$.h("div",{"class":"box leader lift rv","style":"--d: 1"}," ",$.h("div",{"class":"leader-k"},$.h("span",{},"Rebounds"),$.h("span",{},"Per game"))," ",$.h("a",{"href":"Player.dc.html","class":"leader-top"},$.h("span",{"class":"avatar","style":"width: 56px; height: 56px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{"class":"leader-n"},$.h("b",{},"Sam Okoro"),$.h("span",{},"#10")),$.h("span",{"class":"leader-v"},"8.6"))," ",$.h("div",{"class":"bars"},$.h("span",{"class":"bar-row","style":"--r: 0"},$.h("span",{},$.h("span",{},"Sam Okoro"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 1"}))),$.h("b",{},"8.6")),$.h("span",{"class":"bar-row","style":"--r: 1"},$.h("span",{},$.h("span",{},"Marcus Reed"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.919"}))),$.h("b",{},"7.9")),$.h("span",{"class":"bar-row","style":"--r: 2"},$.h("span",{},$.h("span",{},"Andre Lucas"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.593"}))),$.h("b",{},"5.1")))," ")," ",$.h("div",{"class":"box leader lift rv","style":"--d: 2"}," ",$.h("div",{"class":"leader-k"},$.h("span",{},"Assists"),$.h("span",{},"Per game"))," ",$.h("a",{"href":"Player.dc.html","class":"leader-top"},$.h("span",{"class":"avatar","style":"width: 56px; height: 56px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{"class":"leader-n"},$.h("b",{},"Malik Hayes"),$.h("span",{},"#0")),$.h("span",{"class":"leader-v"},"5.3"))," ",$.h("div",{"class":"bars"},$.h("span",{"class":"bar-row","style":"--r: 0"},$.h("span",{},$.h("span",{},"Malik Hayes"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 1"}))),$.h("b",{},"5.3")),$.h("span",{"class":"bar-row","style":"--r: 1"},$.h("span",{},$.h("span",{},"Theo Brandt"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.642"}))),$.h("b",{},"3.4")),$.h("span",{"class":"bar-row","style":"--r: 2"},$.h("span",{},$.h("span",{},"Ezra Collins"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.547"}))),$.h("b",{},"2.9")))," ")," ",$.h("div",{"class":"box leader lift rv","style":"--d: 3"}," ",$.h("div",{"class":"leader-k"},$.h("span",{},"Blocks"),$.h("span",{},"Per game"))," ",$.h("a",{"href":"Player.dc.html","class":"leader-top"},$.h("span",{"class":"avatar","style":"width: 56px; height: 56px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{"class":"leader-n"},$.h("b",{},"Marcus Reed"),$.h("span",{},"#32")),$.h("span",{"class":"leader-v"},"2.1"))," ",$.h("div",{"class":"bars"},$.h("span",{"class":"bar-row","style":"--r: 0"},$.h("span",{},$.h("span",{},"Marcus Reed"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 1"}))),$.h("b",{},"2.1")),$.h("span",{"class":"bar-row","style":"--r: 1"},$.h("span",{},$.h("span",{},"Caleb Moore"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.429"}))),$.h("b",{},"0.9")),$.h("span",{"class":"bar-row","style":"--r: 2"},$.h("span",{},$.h("span",{},"Sam Okoro"),$.h("span",{"class":"bar-track"},$.h("span",{"class":"bar-fill","style":"--w: 0.333"}))),$.h("b",{},"0.7")))," ")," ")," ")," ",$.h("section",{"class":"pg-sec","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Team vs. opponents"),$.h("h2",{"class":"h2"},"Season comparison")))," ",$.h("div",{"class":"box cmp rv"}," ",$.h("div",{"class":"cmp-head"},$.h("span",{},"Ashcombe"),$.h("span",{"style":"font: 600 12px var(--f-body); letter-spacing: .1em; color: var(--mute-d)"},"6–1"),$.h("span",{},"Opponents"))," ",$.h("div",{"class":"cmp-row","style":"--r: 0"},$.h("b",{},"76.4"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Points / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.869"})),$.h("b",{},"66.4")),$.h("div",{"class":"cmp-row","style":"--r: 1"},$.h("b",{},"48.9"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Field goal %"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.843"})),$.h("b",{},"41.2")),$.h("div",{"class":"cmp-row","style":"--r: 2"},$.h("b",{},"36.8"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"3-point %"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.856"})),$.h("b",{},"31.5")),$.h("div",{"class":"cmp-row","style":"--r: 3"},$.h("b",{},"38.6"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Rebounds / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.858"})),$.h("b",{},"33.1")),$.h("div",{"class":"cmp-row","style":"--r: 4"},$.h("b",{},"15.7"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Assists / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.758"})),$.h("b",{},"11.9")),$.h("div",{"class":"cmp-row","style":"--r: 5"},$.h("b",{},"7.6"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Steals / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.776"})),$.h("b",{},"5.9")),$.h("div",{"class":"cmp-row","style":"--r: 6"},$.h("b",{},"4.3"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 1.000"})),$.h("em",{},"Blocks / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 0.605"})),$.h("b",{},"2.6")),$.h("div",{"class":"cmp-row","style":"--r: 7"},$.h("b",{},"10.9"),$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":"--w: 0.813"})),$.h("em",{},"Turnovers / game"),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":"--w: 1.000"})),$.h("b",{},"13.4"))," ")," ")," ",$.h("section",{"class":"pg-sec","data-io":""}," ",$.h("div",{"class":"h-row"}," ",$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Individual"),$.h("h2",{"class":"h2"},"Player stats"))," ",$.h("div",{"class":"seg rv","style":"--d: 1","role":"group","aria-label":"Stat mode"}," ",$.h("button",{"class":$.g(s,"mPer"),"onClick":$.g(s,"setPer"),"aria-pressed":$.g(s,"isPer")},"Per game")," ",$.h("button",{"class":$.g(s,"mTot"),"onClick":$.g(s,"setTot"),"aria-pressed":$.g(s,"isTot")},"Totals")," ")," ")," ",$.h("div",{"class":"tbl-wrap rv","style":"--d: 1"}," ",$.h("table",{"class":"tbl"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"#"),$.h("th",{},"Player")," ",$.each($.g(s,"cols"),"c",s,function(s){return [$.h("th",{"class":"num","aria-sort":$.g(s,"c.aria")},$.h("button",{"class":$.g(s,"c.cls"),"onClick":$.g(s,"c.pick")},$.g(s,"c.label")," ",$.h("svg",{"width":"10","height":"10","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"}))))];})," "))," ",$.h("tbody",{}," ",$.each($.g(s,"rows"),"r",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("span",{"class":"jn"},$.g(s,"r.n"))),$.h("td",{},$.h("a",{"href":"Player.dc.html","class":"pl"},$.g(s,"r.name"))),$.each($.g(s,"r.cells"),"c",s,function(s){return [$.h("td",{"class":$.g(s,"c.cls")},$.g(s,"c.v"))];}))];})," ")," ")," ")," ",$.h("p",{"style":"margin: 14px 0 0; font-size: 13px; color: var(--mute-d)"},"Click a column header to sort. Percentages are season totals.")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
