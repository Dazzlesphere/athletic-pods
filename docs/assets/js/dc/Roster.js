// Generated from Roster.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SportNav.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { view: 'grid', pos: 'all' };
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
    var all = [
      { n: 0, first: 'Malik', last: 'Hayes', pos: 'G', ht: "6'3\"", wt: 190, yr: 'Jr.', home: 'Baltimore, Md.', prev: 'Calvert Hall', pg: 'g' },
      { n: 1, first: 'Theo', last: 'Brandt', pos: 'G', ht: "6'1\"", wt: 175, yr: 'So.', home: 'Portland, Ore.', prev: 'Jesuit HS', pg: 'g' },
      { n: 3, first: 'Ezra', last: 'Collins', pos: 'G', ht: "6'4\"", wt: 195, yr: 'Sr.', home: 'Raleigh, N.C.', prev: 'Broughton HS', pg: 'g' },
      { n: 4, first: 'Jordan', last: 'Price', pos: 'G', ht: "6'2\"", wt: 180, yr: 'Fr.', home: 'Dayton, Ohio', prev: 'Chaminade Julienne', pg: 'g' },
      { n: 5, first: 'Andre', last: 'Lucas', pos: 'F', ht: "6'7\"", wt: 215, yr: 'Sr.', home: 'Atlanta, Ga.', prev: 'Westlake HS', pg: 'f' },
      { n: 10, first: 'Sam', last: 'Okoro', pos: 'F', ht: "6'8\"", wt: 225, yr: 'Jr.', home: 'Lagos, Nigeria', prev: 'Montverde Academy', pg: 'f' },
      { n: 11, first: 'Ben', last: 'Whitaker', pos: 'G', ht: "6'5\"", wt: 190, yr: 'So.', home: 'Boise, Idaho', prev: 'Borah HS', pg: 'g' },
      { n: 12, first: 'Luca', last: 'Romano', pos: 'F', ht: "6'6\"", wt: 205, yr: 'Fr.', home: 'Milan, Italy', prev: 'Olimpia Academy', pg: 'f' },
      { n: 14, first: 'Isaiah', last: 'Grant', pos: 'G', ht: "6'0\"", wt: 170, yr: 'Jr.', home: 'Memphis, Tenn.', prev: 'East HS', pg: 'g' },
      { n: 21, first: 'Caleb', last: 'Moore', pos: 'F', ht: "6'9\"", wt: 230, yr: 'Sr.', home: 'Omaha, Neb.', prev: 'Creighton Prep', pg: 'f' },
      { n: 22, first: 'Devin', last: 'Shaw', pos: 'G', ht: "6'3\"", wt: 185, yr: 'Fr.', home: 'Phoenix, Ariz.', prev: 'Brophy Prep', pg: 'g' },
      { n: 24, first: 'Noah', last: 'Ellis', pos: 'F', ht: "6'7\"", wt: 210, yr: 'So.', home: 'Madison, Wis.', prev: 'Memorial HS', pg: 'f' },
      { n: 32, first: 'Marcus', last: 'Reed', pos: 'C', ht: "6'11\"", wt: 245, yr: 'Jr.', home: 'Houston, Texas', prev: 'Westbury Christian', pg: 'c' },
      { n: 44, first: 'Owen', last: 'Fitzgerald', pos: 'C', ht: "7'0\"", wt: 250, yr: 'Fr.', home: 'Toronto, Ont.', prev: 'Orangeville Prep', pg: 'c' }
    ];
    var long = { G: 'Guard', F: 'Forward', C: 'Center' };
    var f = s.pos;
    var players = all.filter(function (p) { return f === 'all' || p.pg === f; }).map(function (p, i) {
      return Object.assign({}, p, { d: i % 5, posLong: long[p.pos] });
    });
    var count = function (k) { return all.filter(function (p) { return k === 'all' || p.pg === k; }).length; };
    var filters = [['all', 'All'], ['g', 'Guards'], ['f', 'Forwards'], ['c', 'Centers']].map(function (x) {
      return { label: x[1], count: count(x[0]), on: f === x[0], cls: f === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ pos: x[0] }); } };
    });
    return {
      setRoot: this.setRoot,
      isGrid: s.view === 'grid', isTable: s.view === 'table',
      vGrid: s.view === 'grid' ? 'is-on' : '', vTable: s.view === 'table' ? 'is-on' : '',
      setGrid: function () { self.setState({ view: 'grid' }); },
      setTable: function () { self.setState({ view: 'table' }); },
      filters: filters, players: players
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Roster", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.imp("SportNav",{"active":"roster"})," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"h-row","data-io":""}," ",$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"2026–27 roster"),$.h("h2",{"class":"h2"},"Meet the Ravens"))," ",$.h("div",{"class":"toolbar rv","style":"--d: 1"}," ",$.h("label",{"class":"sr","for":"season"},"Season"),$.h("span",{"class":"sel"},$.h("select",{"id":"season"},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")),$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"})))," ",$.h("div",{"class":"seg","role":"group","aria-label":"View"}," ",$.h("button",{"class":$.g(s,"vGrid"),"onClick":$.g(s,"setGrid"),"aria-pressed":$.g(s,"isGrid")},$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},$.h("rect",{"x":"3","y":"3","width":"7","height":"7","rx":"1.5"}),$.h("rect",{"x":"14","y":"3","width":"7","height":"7","rx":"1.5"}),$.h("rect",{"x":"3","y":"14","width":"7","height":"7","rx":"1.5"}),$.h("rect",{"x":"14","y":"14","width":"7","height":"7","rx":"1.5"})),"Grid")," ",$.h("button",{"class":$.g(s,"vTable"),"onClick":$.g(s,"setTable"),"aria-pressed":$.g(s,"isTable")},$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M3 6h18M3 12h18M3 18h18"})),"Table")," ")," ",$.h("a",{"href":"#","class":"btn-line"},"Roster PDF")," ")," ")," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter by position","style":"margin-bottom: 26px"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label")," ",$.h("span",{"style":"opacity: .6"},$.g(s,"f.count")))];})," ")," ",($.g(s,"isGrid")?[" ",$.h("div",{"class":"r-grid view-in","data-io":""}," ",$.each($.g(s,"players"),"p",s,function(s){return [" ",$.h("a",{"href":"Player.dc.html","class":"r-card rv","style":$.cat(["--d: ",$.g(s,"p.d")])}," ",$.h("div",{"class":"r-photo"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"})),$.h("span",{"class":"r-num","aria-hidden":"true"},$.g(s,"p.n")),$.h("span",{"class":"r-cta"},"View bio ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ",$.h("div",{"class":"r-info"}," ",$.h("h3",{"class":"r-name"},$.h("small",{},$.g(s,"p.first")),$.g(s,"p.last"))," ",$.h("div",{"class":"r-meta"},$.h("span",{"class":"r-pos"},$.g(s,"p.pos")),$.h("span",{},$.g(s,"p.ht")),$.h("span",{},$.g(s,"p.yr")),$.h("span",{},$.g(s,"p.home")))," ")," ")," "];})," ")," "]:null)," ",($.g(s,"isTable")?[" ",$.h("div",{"class":"tbl-wrap view-in"}," ",$.h("table",{"class":"tbl"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"#"),$.h("th",{},"Name"),$.h("th",{},"Pos."),$.h("th",{},"Ht."),$.h("th",{"class":"num"},"Wt."),$.h("th",{},"Yr."),$.h("th",{},"Hometown"),$.h("th",{},"High school / previous")))," ",$.h("tbody",{}," ",$.each($.g(s,"players"),"p",s,function(s){return [" ",$.h("tr",{},$.h("td",{},$.h("span",{"class":"jn"},$.g(s,"p.n"))),$.h("td",{},$.h("a",{"href":"Player.dc.html","class":"pl"},$.g(s,"p.first")," ",$.g(s,"p.last"))),$.h("td",{},$.g(s,"p.posLong")),$.h("td",{},$.g(s,"p.ht")),$.h("td",{"class":"num"},$.g(s,"p.wt")),$.h("td",{},$.g(s,"p.yr")),$.h("td",{},$.g(s,"p.home")),$.h("td",{},$.g(s,"p.prev")))," "];})," ")," ")," ")," "]:null)," ",$.h("section",{"class":"pg-sec","id":"coaches","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Staff"),$.h("h2",{"class":"h2"},"Coaching staff")))," ",$.h("div",{"class":"c-grid"}," ",$.h("a",{"href":"Coach.dc.html","class":"box coach lift rv","style":"--d: 0"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Dana Whitfield"),$.h("span",{},"Head Coach · 6th season")))," ",$.h("a",{"href":"#","class":"box coach lift rv","style":"--d: 1"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Chris Alvarez"),$.h("span",{},"Associate Head Coach")))," ",$.h("a",{"href":"#","class":"box coach lift rv","style":"--d: 2"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Jamal Turner"),$.h("span",{},"Assistant Coach")))," ",$.h("a",{"href":"#","class":"box coach lift rv","style":"--d: 3"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Kate Sorensen"),$.h("span",{},"Director of Basketball Operations")))," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
