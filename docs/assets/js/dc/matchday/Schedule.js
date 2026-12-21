// Generated from Schedule.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdSportNav.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { view: 'list', filter: 'all', cal: 0 };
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
        dd: i % 6,
        vs: g.ha === 'away' ? 'at' : 'vs.',
        haCls: 'md-ha ' + g.ha,
        haLbl: g.ha === 'home' ? 'Home' : (g.ha === 'away' ? 'Away' : 'Neutral'),
        played: !!g.res, upcoming: !g.res,
        resCls: g.res === 'W' ? 'md-w' : 'md-l'
      });
    };
    var names = [['November', 'November 2026'], ['December', 'December 2026'], ['January', 'January 2027']];
    var months = names.map(function (nm) {
      return { name: nm[1], games: sched.filter(function (g) { return g.m === nm[0] && hit(g); }).map(dec) };
    }).filter(function (mo) { return mo.games.length; });
    var filters = [['all', 'All games'], ['home', 'Home'], ['away', 'Away'], ['conf', 'Conference']].map(function (x) {
      return { label: x[1], on: f === x[0] ? 'true' : 'false', pick: function () { self.setState({ filter: x[0] }); } };
    });
    // Calendar: Nov 2026 – Jan 2027
    var cm = [[2026, 10, 'November 2026'], [2026, 11, 'December 2026'], [2027, 0, 'January 2027']][s.cal];
    var mon = { Nov: 10, Dec: 11, Jan: 0 };
    var first = new Date(cm[0], cm[1], 1).getDay();
    var days = new Date(cm[0], cm[1] + 1, 0).getDate();
    var prevDays = new Date(cm[0], cm[1], 0).getDate();
    var now = new Date();
    var cells = [];
    for (var k = 0; k < first; k++) cells.push({ n: prevDays - first + 1 + k, cls: 'md-day out', evs: [] });
    for (var d = 1; d <= days; d++) {
      var evs = sched.filter(function (g) { var p = g.d.split(' '); return mon[p[0]] === cm[1] && +p[1] === d && hit(g); }).map(function (g) {
        return { href: g.res ? 'Game.dc.html' : 'Tickets.dc.html', cls: g.ha === 'home' ? 'md-ev' : 'md-ev away', t: (g.ha === 'away' ? 'at ' : 'vs. ') + g.ab, m: g.res ? (g.res + ' ' + g.score) : g.time };
      });
      var today = now.getFullYear() === cm[0] && now.getMonth() === cm[1] && now.getDate() === d;
      cells.push({ n: d, cls: today ? 'md-day today' : 'md-day', evs: evs });
    }
    var tail = (7 - cells.length % 7) % 7;
    for (var t = 1; t <= tail; t++) cells.push({ n: t, cls: 'md-day out', evs: [] });
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      isList: s.view === 'list', isCal: s.view === 'cal',
      isListS: s.view === 'list' ? 'true' : 'false', isCalS: s.view === 'cal' ? 'true' : 'false',
      setList: function () { self.setState({ view: 'list' }); },
      setCal: function () { self.setState({ view: 'cal' }); },
      filters: filters, months: months, noGames: months.length === 0,
      calTitle: cm[2], dows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], cells: cells,
      calFirst: s.cal === 0, calLast: s.cal === 2,
      calPrev: function () { self.setState({ cal: Math.max(0, s.cal - 1) }); },
      calNext: function () { self.setState({ cal: Math.min(2, s.cal + 1) }); }
    };
  }
}
return Component;
})(DCLogic);
export default define("Schedule", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"scores"})," ",$.imp("MdSportNav",{"active":"schedule"})," ",$.h("section",{"class":"md-sec","aria-labelledby":"sched-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("h2",{"class":"md-d md-h2","id":"sched-h"},"Schedule & results")," ",$.h("a",{"href":"#","class":"md-pby"},$.h("span",{},"Presented by"),$.h("svg",{"class":"md-logo","viewBox":"0 0 191.8 48","role":"img","aria-label":"Northgate Motors"},$.h("use",{"href":"../../assets/logos.svg#sp-northgate"})))," ",$.h("div",{"class":"md-push md-toolbar","style":"margin: 0"}," ",$.h("label",{"class":"md-select"},$.h("span",{},"Season"),$.h("select",{},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")))," ",$.h("div",{"class":"md-seg","role":"group","aria-label":"View"}," ",$.h("button",{"type":"button","onClick":$.g(s,"setList"),"aria-pressed":$.g(s,"isListS")},"List")," ",$.h("button",{"type":"button","onClick":$.g(s,"setCal"),"aria-pressed":$.g(s,"isCalS")},"Calendar")," ")," ")," ")," ",$.h("div",{"class":"md-toolbar"}," ",$.h("div",{"class":"md-chips","role":"group","aria-label":"Filter games"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];})," ")," ",$.h("div",{"class":"md-chiprow md-push"},$.h("span",{},$.h("b",{},"6–1")," overall"),$.h("span",{},"Home 3–0"),$.h("span",{},"Away 2–1"),$.h("span",{},"Neutral 1–0"),$.h("span",{},"Conf. 2–0"))," ")," ",($.g(s,"isList")?[" ",$.h("div",{"data-io":""}," ",$.each($.g(s,"months"),"mo",s,function(s){return [" ",$.h("h3",{"class":"md-d md-month"},$.g(s,"mo.name"))," ",$.h("div",{"class":"md-games"}," ",$.each($.g(s,"mo.games"),"g",s,function(s){return [" ",$.h("article",{"class":"md-tile md-grow rv","style":$.cat(["--d: ",$.g(s,"g.dd")])}," ",$.h("div",{"class":"md-gdate"},$.h("b",{},$.g(s,"g.d")),$.h("span",{},$.g(s,"g.dow")))," ",$.h("span",{"class":"md-crest lg","style":$.cat(["background: ",$.g(s,"g.col")]),"aria-hidden":"true"},$.g(s,"g.ab"))," ",$.h("div",{"class":"md-gopp"},$.h("b",{},$.g(s,"g.vs")," ",$.g(s,"g.opp")),$.h("span",{},$.h("span",{"class":$.g(s,"g.haCls")},$.g(s,"g.haLbl")),($.g(s,"g.conf")?[$.h("span",{"class":"md-ha"},"Conf")]:null),$.g(s,"g.venue")))," ",$.h("div",{"class":"md-gres"}," ",($.g(s,"g.played")?[$.h("b",{},$.h("span",{"class":$.g(s,"g.resCls")},$.g(s,"g.res"))," ",$.g(s,"g.score")),$.h("small",{},"Final")]:null)," ",($.g(s,"g.upcoming")?[$.h("b",{},$.g(s,"g.time")),$.h("small",{},$.g(s,"g.tv"))]:null)," ")," ",$.h("div",{"class":"md-glinks"}," ",($.g(s,"g.played")?[$.h("a",{"href":"Game.dc.html"},"Box score"),$.h("a",{"href":"Article.dc.html"},"Recap"),$.h("a",{"href":"#"},"Photos")]:null)," ",($.g(s,"g.upcoming")?[$.h("a",{"href":"Tickets.dc.html"},"Tickets"),$.h("a",{"href":"#"},"Preview"),$.h("a",{"href":"#"},"Watch")]:null)," ")," ")," "];})," ")," "];})," ",($.g(s,"noGames")?[$.h("p",{"class":"md-tile md-empty"},"No games match this filter.")]:null)," ")," "]:null)," ",($.g(s,"isCal")?[" ",$.h("div",{"class":"md-tile md-cal"}," ",$.h("div",{"class":"md-cal-head"}," ",$.h("button",{"type":"button","class":"md-icon","onClick":$.g(s,"calPrev"),"aria-label":"Previous month","disabled":$.g(s,"calFirst")},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M15 6l-6 6 6 6"})))," ",$.h("h3",{"class":"md-d","aria-live":"polite"},$.g(s,"calTitle"))," ",$.h("button",{"type":"button","class":"md-icon","onClick":$.g(s,"calNext"),"aria-label":"Next month","disabled":$.g(s,"calLast")},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M9 6l6 6-6 6"})))," ")," ",$.h("div",{"class":"md-cal-grid"}," ",$.each($.g(s,"dows"),"w",s,function(s){return [$.h("div",{"class":"md-cal-dow"},$.g(s,"w"))];})," ",$.each($.g(s,"cells"),"c",s,function(s){return [$.h("div",{"class":$.g(s,"c.cls")},$.h("span",{},$.g(s,"c.n")),$.each($.g(s,"c.evs"),"e",s,function(s){return [$.h("a",{"href":$.g(s,"e.href"),"class":$.g(s,"e.cls")},$.h("b",{},$.g(s,"e.t")),$.h("span",{},$.g(s,"e.m")))];}))];})," ")," ")," "]:null)," ",$.h("div",{"class":"md-legend"}," ",$.h("span",{},$.h("span",{"class":"md-ha home"},"Home")," Harmon Fieldhouse")," ",$.h("span",{},$.h("span",{"class":"md-ha"},"Away"))," ",$.h("span",{},$.h("span",{"class":"md-ha"},"Neutral")," Tournament site")," ",$.h("span",{},$.h("span",{"class":"md-ha"},"Conf")," Conference game")," ",$.h("span",{"class":"md-push"},$.h("a",{"href":"#"},"Add to calendar"),$.h("a",{"href":"#"},"Print schedule"))," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
