// Generated from Schedule.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SportNav.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { view: 'list', filter: 'all', cal: 1 };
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
    var sched = [
      { m: 'November', d: 'Nov 6', dow: 'Fri', opp: 'Wexford College', ab: 'WEX', col: '#475569', ha: 'home', conf: false, venue: 'Harmon Fieldhouse', res: 'W', score: '88–61' },
      { m: 'November', d: 'Nov 10', dow: 'Tue', opp: 'Dunmore', ab: 'DUN', col: '#9333EA', ha: 'away', conf: false, venue: 'Dunmore, Pa.', res: 'W', score: '74–70' },
      { m: 'November', d: 'Nov 14', dow: 'Sat', opp: 'Ostrander', ab: 'OST', col: '#B91C1C', ha: 'home', conf: false, venue: 'Harmon Fieldhouse', res: 'W', score: '79–58' },
      { m: 'November', d: 'Nov 18', dow: 'Wed', opp: 'Calder University', ab: 'CAL', col: '#B45309', ha: 'away', conf: false, venue: 'Calder, Vt.', res: 'L', score: '66–71' },
      { m: 'November', d: 'Nov 21', dow: 'Sat', opp: 'Merrow College', ab: 'MER', col: '#0F766E', ha: 'neutral', conf: false, venue: 'Lakeside Classic · Albany, N.Y.', res: 'W', score: '70–63' },
      { m: 'November', d: 'Nov 25', dow: 'Wed', opp: 'Halston State', ab: 'HSU', col: '#2563EB', ha: 'away', conf: true, venue: 'Halston, Mass.', res: 'W', score: '77–72' },
      { m: 'November', d: 'Nov 30', dow: 'Mon', opp: 'Brookline Tech', ab: 'BRK', col: '#7C3AED', ha: 'home', conf: true, venue: 'Harmon Fieldhouse', res: 'W', score: '81–70' },
      { m: 'December', d: 'Dec 9', dow: 'Wed', opp: 'Pellham', ab: 'PEL', col: '#0F766E', ha: 'home', conf: true, venue: 'Harmon Fieldhouse', time: '7:00 PM', tv: 'Ravens TV' },
      { m: 'December', d: 'Dec 12', dow: 'Sat', opp: 'Ridgeway', ab: 'RDG', col: '#1D4ED8', ha: 'away', conf: true, venue: 'Ridgeway, Conn.', time: '4:00 PM', tv: 'ESPN+' },
      { m: 'December', d: 'Dec 19', dow: 'Sat', opp: 'Kessler', ab: 'KES', col: '#BE123C', ha: 'home', conf: false, venue: 'Harmon Fieldhouse', time: '2:00 PM', tv: 'Ravens TV' },
      { m: 'December', d: 'Dec 22', dow: 'Tue', opp: 'Whitcombe', ab: 'WHT', col: '#4D7C0F', ha: 'neutral', conf: false, venue: 'Holiday Showcase · Boston, Mass.', time: '6:30 PM', tv: 'NESN' },
      { m: 'January', d: 'Jan 2', dow: 'Sat', opp: 'Marlowe State', ab: 'MAR', col: '#A16207', ha: 'away', conf: true, venue: 'Marlowe, N.H.', time: '1:00 PM', tv: 'ESPN+' },
      { m: 'January', d: 'Jan 6', dow: 'Wed', opp: 'Dunmore', ab: 'DUN', col: '#9333EA', ha: 'home', conf: true, venue: 'Harmon Fieldhouse', time: '7:00 PM', tv: 'Ravens TV' },
      { m: 'January', d: 'Jan 9', dow: 'Sat', opp: 'Halston State', ab: 'HSU', col: '#2563EB', ha: 'home', conf: true, venue: 'Harmon Fieldhouse · Rivalry Night', time: '7:00 PM', tv: 'NESN' }
    ];
    var f = s.filter;
    var hit = function (g) { return f === 'all' || (f === 'conf' ? g.conf : g.ha === f); };
    var dec = function (g, i) {
      return Object.assign({}, g, {
        i: i,
        rowCls: 'game-row rv',
        vs: g.ha === 'away' ? 'at' : 'vs.',
        haCls: 'badge ' + g.ha,
        haLbl: g.ha === 'home' ? 'Home' : (g.ha === 'away' ? 'Away' : 'Neutral'),
        played: !!g.res, upcoming: !g.res,
        resCls: g.res === 'W' ? 'w-txt' : 'l-txt'
      });
    };
    var names = [['November', 'November 2026'], ['December', 'December 2026'], ['January', 'January 2027']];
    var months = names.map(function (nm) {
      return { name: nm[1], games: sched.filter(function (g) { return g.m === nm[0] && hit(g); }).map(dec) };
    }).filter(function (mo) { return mo.games.length; });
    var filters = [['all', 'All games'], ['home', 'Home'], ['away', 'Away'], ['conf', 'Conference']].map(function (x) {
      return { label: x[1], on: f === x[0], cls: f === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ filter: x[0] }); } };
    });
    // Calendar: Nov 2026 – Jan 2027
    var cm = [[2026, 10, 'November 2026'], [2026, 11, 'December 2026'], [2027, 0, 'January 2027']][s.cal];
    var mon = { Nov: 10, Dec: 11, Jan: 0 };
    var first = new Date(cm[0], cm[1], 1).getDay();
    var days = new Date(cm[0], cm[1] + 1, 0).getDate();
    var prevDays = new Date(cm[0], cm[1], 0).getDate();
    var now = new Date();
    var cells = [];
    for (var k = 0; k < first; k++) cells.push({ n: prevDays - first + 1 + k, cls: 'cal-day out', evs: [] });
    for (var d = 1; d <= days; d++) {
      var evs = sched.filter(function (g) { var p = g.d.split(' '); return mon[p[0]] === cm[1] && +p[1] === d && hit(g); }).map(function (g) {
        return { href: g.res ? 'Game.dc.html' : '#', cls: g.ha === 'home' ? 'cal-ev' : 'cal-ev away', t: (g.ha === 'away' ? 'at ' : 'vs. ') + g.opp, m: g.res ? (g.res + ' ' + g.score) : g.time };
      });
      var today = now.getFullYear() === cm[0] && now.getMonth() === cm[1] && now.getDate() === d;
      cells.push({ n: d, cls: today ? 'cal-day today' : 'cal-day', evs: evs });
    }
    var tail = (7 - cells.length % 7) % 7;
    for (var t = 1; t <= tail; t++) cells.push({ n: t, cls: 'cal-day out', evs: [] });
    return {
      setRoot: this.setRoot,
      isList: s.view === 'list', isCal: s.view === 'cal',
      vList: s.view === 'list' ? 'is-on' : '', vCal: s.view === 'cal' ? 'is-on' : '',
      setList: function () { self.setState({ view: 'list' }); },
      setCal: function () { self.setState({ view: 'cal' }); },
      filters: filters, months: months, noGames: months.length === 0,
      calTitle: cm[2], dows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], cells: cells,
      calPrev: function () { self.setState({ cal: Math.max(0, s.cal - 1) }); },
      calNext: function () { self.setState({ cal: Math.min(2, s.cal + 1) }); }
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Schedule", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.imp("SportNav",{"active":"schedule"})," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"h-row","data-io":""}," ",$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"2026–27 season"),$.h("h2",{"class":"h2"},"Schedule & results"),$.h("a",{"href":"#","class":"pby"},$.h("span",{},"Presented by"),$.h("svg",{"class":"logo","viewBox":"0 0 191.8 48","role":"img","aria-label":"Northgate Motors"},$.h("use",{"href":"../assets/logos.svg#sp-northgate"}))))," ",$.h("div",{"class":"toolbar rv","style":"--d: 1"}," ",$.h("label",{"class":"sr","for":"season"},"Season"),$.h("span",{"class":"sel"},$.h("select",{"id":"season"},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")),$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"})))," ",$.h("div",{"class":"seg","role":"group","aria-label":"View"}," ",$.h("button",{"class":$.g(s,"vList"),"onClick":$.g(s,"setList"),"aria-pressed":$.g(s,"isList")},$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"})),"List")," ",$.h("button",{"class":$.g(s,"vCal"),"onClick":$.g(s,"setCal"),"aria-pressed":$.g(s,"isCal")},$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"5","width":"18","height":"16","rx":"3"}),$.h("path",{"d":"M3 10h18M8 3v4M16 3v4"})),"Calendar")," ")," ")," ")," ",$.h("div",{"class":"h-row","style":"margin-bottom: 18px"}," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter games"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];})," ")," ",$.h("div",{"class":"legend","style":"margin-top: 0"},$.h("span",{},$.h("b",{"style":"color: var(--l-ink)"},"6–1")," overall"),$.h("span",{},"Home 3–0"),$.h("span",{},"Away 2–1"),$.h("span",{},"Neutral 1–0"),$.h("span",{},"Conf. 2–0"))," ")," ",($.g(s,"isList")?[" ",$.h("div",{"class":"sch view-in","data-io":""}," ",$.each($.g(s,"months"),"mo",s,function(s){return [" ",$.h("h3",{"class":"sch-month"},$.g(s,"mo.name"))," ",$.each($.g(s,"mo.games"),"g",s,function(s){return [" ",$.h("article",{"class":$.g(s,"g.rowCls"),"style":$.cat(["--d: ",$.g(s,"g.i")])}," ",$.h("div",{"class":"gr-date"},$.h("b",{},$.g(s,"g.d")),$.h("span",{},$.g(s,"g.dow")))," ",$.h("span",{"class":"gr-crest","style":$.cat(["background: ",$.g(s,"g.col")])},$.g(s,"g.ab"))," ",$.h("div",{"class":"gr-opp"},$.h("b",{},$.g(s,"g.vs")," ",$.g(s,"g.opp")),$.h("span",{},$.h("span",{"class":$.g(s,"g.haCls")},$.g(s,"g.haLbl")),($.g(s,"g.conf")?[$.h("span",{"class":"badge conf"},"Conf")]:null),$.g(s,"g.venue")))," ",$.h("div",{"class":"gr-res"}," ",($.g(s,"g.played")?[$.h("b",{},$.h("span",{"class":$.g(s,"g.resCls")},$.g(s,"g.res"))," ",$.g(s,"g.score")),$.h("small",{},"Final")]:null)," ",($.g(s,"g.upcoming")?[$.h("b",{},$.g(s,"g.time")),$.h("small",{},$.g(s,"g.tv"))]:null)," ")," ",$.h("div",{"class":"gr-links"}," ",($.g(s,"g.played")?[$.h("a",{"href":"Game.dc.html","class":"tlink"},"Box score"),$.h("a",{"href":"Article.dc.html","class":"tlink"},"Recap"),$.h("a",{"href":"#","class":"tlink"},"Photos")]:null)," ",($.g(s,"g.upcoming")?[$.h("a",{"href":"#","class":"tlink"},"Tickets"),$.h("a",{"href":"#","class":"tlink"},"Preview"),$.h("a",{"href":"#","class":"tlink"},"Watch")]:null)," ")," ")," "];})," "];})," ",($.g(s,"noGames")?[$.h("p",{"class":"box box-pad","style":"margin: 0; color: var(--mute-d)"},"No games match this filter.")]:null)," ")," "]:null)," ",($.g(s,"isCal")?[" ",$.h("div",{"class":"box cal view-in"}," ",$.h("div",{"class":"box-h"}," ",$.h("button",{"onClick":$.g(s,"calPrev"),"aria-label":"Previous month","style":"width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--l-line3); background: var(--l-card); color: var(--l-ink); display: grid; place-items: center; cursor: pointer"},$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M19 12H5M11 6l-6 6 6 6"})))," ",$.h("h3",{},$.g(s,"calTitle"))," ",$.h("button",{"onClick":$.g(s,"calNext"),"aria-label":"Next month","style":"width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--l-line3); background: var(--l-card); color: var(--l-ink); display: grid; place-items: center; cursor: pointer"},$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ",$.h("div",{"class":"cal-grid"}," ",$.each($.g(s,"dows"),"w",s,function(s){return [$.h("div",{"class":"cal-dow"},$.g(s,"w"))];})," ",$.each($.g(s,"cells"),"c",s,function(s){return [$.h("div",{"class":$.g(s,"c.cls")},$.h("span",{"class":"cal-n"},$.g(s,"c.n")),$.each($.g(s,"c.evs"),"e",s,function(s){return [$.h("a",{"href":$.g(s,"e.href"),"class":$.g(s,"e.cls")},$.h("b",{},$.g(s,"e.t")),$.g(s,"e.m"))];}))];})," ")," ")," "]:null)," ",$.h("div",{"class":"legend"}," ",$.h("span",{},$.h("span",{"class":"badge home"},"Home")," Harmon Fieldhouse")," ",$.h("span",{},$.h("span",{"class":"badge away"},"Away"))," ",$.h("span",{},$.h("span",{"class":"badge neutral"},"Neutral")," Tournament site")," ",$.h("span",{},$.h("span",{"class":"badge conf"},"Conf")," Conference game")," ",$.h("span",{"style":"margin-left: auto; gap: 12px"},$.h("a",{"href":"#","class":"btn-line"},"Add to calendar"),$.h("a",{"href":"#","class":"btn-dark"},"Print schedule ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
