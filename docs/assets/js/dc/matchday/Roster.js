// Generated from Roster.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdSportNav.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { view: 'grid', pos: 'all' };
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
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      isGrid: s.view === 'grid', isTable: s.view === 'table',
      isGridS: s.view === 'grid' ? 'true' : 'false', isTableS: s.view === 'table' ? 'true' : 'false',
      setGrid: function () { self.setState({ view: 'grid' }); },
      setTable: function () { self.setState({ view: 'table' }); },
      filters: [['all', 'All'], ['g', 'Guards'], ['f', 'Forwards'], ['c', 'Centers']].map(function (x) {
        return { label: x[1], count: count(x[0]), on: f === x[0] ? 'true' : 'false', pick: function () { self.setState({ pos: x[0] }); } };
      }),
      players: players,
      coaches: [
        ['Dana Whitfield', 'Head Coach · 6th season', 'Coach.dc.html'], ['Chris Alvarez', 'Associate Head Coach', '#'],
        ['Jamal Turner', 'Assistant Coach', '#'], ['Kate Sorensen', 'Director of Basketball Operations', '#']
      ].map(function (c, i) { return { name: c[0], role: c[1], href: c[2], d: i }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("Roster", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.imp("MdSportNav",{"active":"roster"})," ",$.h("section",{"class":"md-sec","aria-labelledby":"roster-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("h2",{"class":"md-d md-h2","id":"roster-h"},"Meet the Ravens")," ",$.h("div",{"class":"md-push md-toolbar","style":"margin: 0"}," ",$.h("label",{"class":"md-select"},$.h("span",{},"Season"),$.h("select",{},$.h("option",{},"2026–27"),$.h("option",{},"2025–26"),$.h("option",{},"2024–25")))," ",$.h("div",{"class":"md-seg","role":"group","aria-label":"View"}," ",$.h("button",{"type":"button","onClick":$.g(s,"setGrid"),"aria-pressed":$.g(s,"isGridS")},"Grid")," ",$.h("button",{"type":"button","onClick":$.g(s,"setTable"),"aria-pressed":$.g(s,"isTableS")},"Table")," ")," ",$.h("a",{"href":"#","class":"md-more"},"Roster PDF")," ")," ")," ",$.h("div",{"class":"md-chips","role":"group","aria-label":"Filter by position","style":"margin-bottom: 16px"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"),$.h("span",{"class":"ct"},$.g(s,"f.count")))];})," ")," ",($.g(s,"isGrid")?[" ",$.h("div",{"class":"md-rgrid","data-io":""}," ",$.each($.g(s,"players"),"p",s,function(s){return [" ",$.h("a",{"href":"Player.dc.html","class":"md-tile md-player rv","style":$.cat(["--d: ",$.g(s,"p.d")])}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})),$.h("i",{},$.g(s,"p.n")))," ",$.h("h3",{"class":"md-d"},$.h("small",{},$.g(s,"p.first")),$.g(s,"p.last"))," ",$.h("span",{"class":"md-chiprow"},$.h("span",{},$.g(s,"p.pos")),$.h("span",{},$.g(s,"p.ht")),$.h("span",{},$.g(s,"p.yr")))," ",$.h("span",{"class":"md-meta"},$.g(s,"p.home"))," ")," "];})," ")," "]:null)," ",($.g(s,"isTable")?[" ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-tablebox"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Name"),$.h("th",{"scope":"col"},"Pos."),$.h("th",{"scope":"col"},"Ht."),$.h("th",{"scope":"col"},"Wt."),$.h("th",{"scope":"col"},"Yr."),$.h("th",{"scope":"col","style":"text-align: left"},"Hometown"),$.h("th",{"scope":"col","style":"text-align: left"},"High school / previous")))," ",$.h("tbody",{}," ",$.each($.g(s,"players"),"p",s,function(s){return [" ",$.h("tr",{},$.h("td",{},$.h("a",{"href":"Player.dc.html"},$.h("span",{"class":"md-jn"},$.g(s,"p.n")),$.g(s,"p.first")," ",$.g(s,"p.last"))),$.h("td",{},$.g(s,"p.posLong")),$.h("td",{},$.g(s,"p.ht")),$.h("td",{},$.g(s,"p.wt")),$.h("td",{},$.g(s,"p.yr")),$.h("td",{"style":"text-align: left"},$.g(s,"p.home")),$.h("td",{"style":"text-align: left"},$.g(s,"p.prev")))," "];})," ")," ")," ")," ")," "]:null)," ")," ")," ",$.h("section",{"class":"md-sec","id":"coaches","aria-labelledby":"coach-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"coach-h"},"Coaching staff"),$.h("a",{"href":"Coach.dc.html","class":"md-more"},"Head coach bio →"))," ",$.h("div",{"class":"md-coaches","data-io":""}," ",$.each($.g(s,"coaches"),"c",s,function(s){return [" ",$.h("a",{"href":$.g(s,"c.href"),"class":"md-tile md-coach rv","style":$.cat(["--d: ",$.g(s,"c.d")])}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})))," ",$.h("span",{},$.h("b",{},$.g(s,"c.name")),$.h("span",{},$.g(s,"c.role")))," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
