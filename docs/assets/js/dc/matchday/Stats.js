// Generated from Stats.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdSportNav.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { mode: 'per', sort: 'pts', dir: 'desc' };
    this.root = null;
    this.setRoot = function (el) { self.root = el; };
  }
  componentDidMount() {
    var root = this.root;
    if (!root) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-io]').forEach(function (el) { el.setAttribute('data-in', ''); });
      return;
    }
    this.io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    this.observeAll();
    root.setAttribute('data-ready', '');
  }
  componentDidUpdate() { this.observeAll(); }
  componentWillUnmount() { if (this.io) this.io.disconnect(); }
  observeAll() {
    var io = this.io, root = this.root;
    if (!io || !root) return;
    root.querySelectorAll('[data-io]:not([data-in])').forEach(function (el) { io.observe(el); });
  }
  renderVals() {
    var self = this;
    var s = this.state;
    var motion = this.props.motion ?? true;
    var P = [
      { n: 0, name: 'Malik Hayes', pos: 'Guard', gp: 7, min: 32.6, pts: 18.4, reb: 4.1, ast: 5.3, stl: 1.6, blk: 0.1, fg: 47.2, tp: 39.1, ft: 86.0 },
      { n: 10, name: 'Sam Okoro', pos: 'Forward', gp: 7, min: 29.4, pts: 13.9, reb: 8.6, ast: 1.4, stl: 0.9, blk: 0.7, fg: 54.8, tp: 25.0, ft: 68.2 },
      { n: 32, name: 'Marcus Reed', pos: 'Center', gp: 7, min: 24.1, pts: 11.3, reb: 7.9, ast: 1.1, stl: 0.4, blk: 2.1, fg: 58.3, tp: 0.0, ft: 61.5 },
      { n: 3, name: 'Ezra Collins', pos: 'Guard', gp: 7, min: 28.0, pts: 10.7, reb: 3.0, ast: 2.9, stl: 1.0, blk: 0.1, fg: 44.6, tp: 42.5, ft: 81.8 },
      { n: 5, name: 'Andre Lucas', pos: 'Forward', gp: 7, min: 21.7, pts: 8.9, reb: 5.1, ast: 1.7, stl: 0.9, blk: 0.4, fg: 48.1, tp: 33.3, ft: 72.0 },
      { n: 1, name: 'Theo Brandt', pos: 'Guard', gp: 7, min: 22.3, pts: 6.6, reb: 1.9, ast: 3.4, stl: 1.3, blk: 0.0, fg: 40.4, tp: 34.8, ft: 78.6 },
      { n: 21, name: 'Caleb Moore', pos: 'Forward', gp: 7, min: 13.6, pts: 5.4, reb: 4.2, ast: 0.6, stl: 0.3, blk: 0.9, fg: 52.0, tp: 0.0, ft: 66.7 },
      { n: 11, name: 'Ben Whitaker', pos: 'Guard', gp: 6, min: 11.2, pts: 4.1, reb: 1.5, ast: 0.8, stl: 0.5, blk: 0.2, fg: 41.7, tp: 36.4, ft: 75.0 },
      { n: 4, name: 'Jordan Price', pos: 'Guard', gp: 6, min: 9.0, pts: 3.3, reb: 1.0, ast: 1.2, stl: 0.3, blk: 0.0, fg: 37.5, tp: 30.0, ft: 83.3 }
    ];
    var leaders = [['pts', 'Points'], ['reb', 'Rebounds'], ['ast', 'Assists'], ['blk', 'Blocks']].map(function (c, i) {
      var top = P.slice().sort(function (a, b) { return b[c[0]] - a[c[0]]; }).slice(0, 3);
      var max = top[0][c[0]];
      return { cat: c[1], d: i, name: top[0].name, n: top[0].n, pos: top[0].pos, v: top[0][c[0]].toFixed(1),
        bars: top.map(function (p) { return { name: p.name, v: p[c[0]].toFixed(1), w: (p[c[0]] / max).toFixed(3) }; }) };
    });
    var cmp = [['76.4', '66.4', 'Points / game'], ['48.9', '41.2', 'Field goal %'], ['36.8', '31.5', '3-point %'], ['38.6', '33.1', 'Rebounds / game'],
      ['15.7', '11.9', 'Assists / game'], ['7.6', '5.9', 'Steals / game'], ['4.3', '2.6', 'Blocks / game'], ['10.9', '13.4', 'Turnovers / game']];
    var tot = s.mode === 'tot';
    var counting = { min: 1, pts: 1, reb: 1, ast: 1, stl: 1, blk: 1 };
    var defs = [['gp', 'GP'], ['min', 'MIN'], ['pts', 'PTS'], ['reb', 'REB'], ['ast', 'AST'], ['stl', 'STL'], ['blk', 'BLK'], ['fg', 'FG%'], ['tp', '3P%'], ['ft', 'FT%']];
    var val = function (p, k) { return tot && counting[k] ? Math.round(p[k] * p.gp) : p[k]; };
    var fmt = function (p, k) { var v = val(p, k); return k === 'gp' || (tot && counting[k]) ? String(v) : v.toFixed(1); };
    var rows = P.slice().sort(function (a, b) { var d = val(a, s.sort) - val(b, s.sort); return s.dir === 'desc' ? -d : d; });
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      leaders: leaders,
      teamCmp: cmp.map(function (c) {
        var a = parseFloat(c[0]), b = parseFloat(c[1]), m = Math.max(a, b);
        return { a: c[0], b: c[1], k: c[2], wa: (a / m).toFixed(3), wb: (b / m).toFixed(3) };
      }),
      isPerS: tot ? 'false' : 'true', isTotS: tot ? 'true' : 'false',
      setPer: function () { self.setState({ mode: 'per' }); },
      setTot: function () { self.setState({ mode: 'tot' }); },
      cols: defs.map(function (c) {
        var on = s.sort === c[0];
        return { label: c[1], cls: 'md-sort' + (on ? ' is-on' + (s.dir === 'asc' ? ' asc' : '') : ''), aria: on ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none',
          pick: function () { self.setState({ sort: c[0], dir: on && s.dir === 'desc' ? 'asc' : 'desc' }); } };
      }),
      rows: rows.map(function (p) {
        return { n: p.n, name: p.name, cells: defs.map(function (c) { return { v: fmt(p, c[0]), cls: s.sort === c[0] ? 'hi' : '' }; }) };
      })
    };
  }
}
return Component;
})(DCLogic);
export default define("Stats", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.imp("MdSportNav",{"active":"stats"})," ",$.h("section",{"class":"md-sec","aria-labelledby":"lead-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("h2",{"class":"md-d md-h2","id":"lead-h"},"Team leaders")," ",$.h("span",{"class":"md-pill"},"Through 7 games")," ",$.h("div",{"class":"md-push md-toolbar","style":"margin: 0"}," ",$.h("label",{"class":"md-select"},$.h("span",{},"Season"),$.h("select",{},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")))," ",$.h("a",{"href":"#","class":"md-more"},"Stats PDF")," ")," ")," ",$.h("div",{"class":"md-leaders md-swipe","data-io":""}," ",$.each($.g(s,"leaders"),"l",s,function(s){return [" ",$.h("div",{"class":"md-tile md-leader rv","style":$.cat(["--d: ",$.g(s,"l.d")])}," ",$.h("div",{"class":"md-leader-k"},$.h("b",{},$.g(s,"l.cat")),$.h("span",{},"Per game"))," ",$.h("a",{"href":"Player.dc.html","class":"md-leader-top"}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})))," ",$.h("span",{"class":"md-leader-n"},$.h("b",{},$.g(s,"l.name")),$.h("small",{},"#",$.g(s,"l.n")," · ",$.g(s,"l.pos")))," ",$.h("span",{"class":"md-num"},$.g(s,"l.v"))," ")," ",$.h("ol",{"class":"md-lbars"}," ",$.each($.g(s,"l.bars"),"b",s,function(s){return [$.h("li",{},$.h("span",{},$.g(s,"b.name")),$.h("span",{"class":"md-lbar","aria-hidden":"true"},$.h("i",{"style":$.cat(["--w: ",$.g(s,"b.w")])})),$.h("b",{},$.g(s,"b.v")))];})," ")," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"cmp-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"cmp-h"},"Season comparison"),$.h("a",{"href":"Schedule.dc.html","class":"md-more"},"Results →"))," ",$.h("div",{"class":"md-tile md-panel md-season-cmp","data-io":""}," ",$.h("div",{"class":"md-cmp-head rv"},$.h("span",{},$.h("span",{"class":"md-crest ash","aria-hidden":"true"},"ASH"),$.h("b",{},"Ashcombe")),$.h("span",{"class":"md-pill"},"6–1 · 2–0 conf."),$.h("span",{},$.h("b",{},"Opponents"),$.h("span",{"class":"md-crest md-crest-opp","aria-hidden":"true"},"OPP")))," ",$.h("div",{"class":"md-cmp rv","style":"--d: 1"}," ",$.each($.g(s,"teamCmp"),"c",s,function(s){return [$.h("div",{"class":"md-cmp-row"},$.h("b",{},$.g(s,"c.a")),$.h("em",{},$.g(s,"c.k")),$.h("b",{},$.g(s,"c.b")),$.h("span",{"class":"md-bars","aria-hidden":"true"},$.h("span",{},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wa")])})),$.h("span",{},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wb")])}))))];})," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"ind-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("h2",{"class":"md-d md-h2","id":"ind-h"},"Player stats")," ",$.h("div",{"class":"md-seg md-push","role":"group","aria-label":"Stat mode"}," ",$.h("button",{"type":"button","onClick":$.g(s,"setPer"),"aria-pressed":$.g(s,"isPerS")},"Per game")," ",$.h("button",{"type":"button","onClick":$.g(s,"setTot"),"aria-pressed":$.g(s,"isTotS")},"Totals")," ")," ")," ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-tablebox"}," ",$.h("table",{"class":"md-table md-sortable"}," ",$.h("caption",{"class":"sr"},"Men's Basketball player statistics, 2026–27. Column headers sort the table.")," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Player")," ",$.each($.g(s,"cols"),"c",s,function(s){return [$.h("th",{"scope":"col","aria-sort":$.g(s,"c.aria")},$.h("button",{"type":"button","class":$.g(s,"c.cls"),"onClick":$.g(s,"c.pick")},$.g(s,"c.label"),$.h("svg",{"width":"10","height":"10","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"}))))];})," "))," ",$.h("tbody",{}," ",$.each($.g(s,"rows"),"r",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("a",{"href":"Player.dc.html"},$.h("span",{"class":"md-jn"},$.g(s,"r.n")),$.g(s,"r.name"))),$.each($.g(s,"r.cells"),"c",s,function(s){return [$.h("td",{"class":$.g(s,"c.cls")},$.g(s,"c.v"))];}))];})," ")," ")," ")," ")," ",$.h("p",{"class":"md-meta","style":"margin: 12px 0 0"},"Select a column header to sort. Percentages are season totals.")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
