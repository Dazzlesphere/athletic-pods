// Generated from Player.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { tab: 'bio' };
    this.root = null;
    this.setRoot = function (el) { self.root = el; };
    // If a photo fails to load, mark its frame so the designed fallback shows.
    this.imgErr = function (e) { var box = e.currentTarget.parentElement; if (box) box.classList.add('is-broken'); };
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
    var tab = this.state.tab;
    var motion = this.props.motion ?? true;
    var go = function (t) { return function () { self.setState({ tab: t }); }; };
    var log = [
      { d: 'Nov 6', opp: 'vs. Wexford', r: 'W 88–61', min: 26, fg: '8-12', tp: '3-4', ft: '2-2', reb: 3, ast: 6, pts: 21 },
      { d: 'Nov 10', opp: 'at Dunmore', r: 'W 74–70', min: 35, fg: '6-14', tp: '2-6', ft: '2-2', reb: 5, ast: 4, pts: 16 },
      { d: 'Nov 14', opp: 'vs. Ostrander', r: 'W 79–58', min: 28, fg: '7-11', tp: '2-4', ft: '3-4', reb: 4, ast: 5, pts: 19 },
      { d: 'Nov 18', opp: 'at Calder', r: 'L 66–71', min: 36, fg: '5-15', tp: '1-6', ft: '3-3', reb: 4, ast: 5, pts: 14 },
      { d: 'Nov 21', opp: 'vs. Merrow', r: 'W 70–63', min: 33, fg: '6-13', tp: '2-5', ft: '3-4', reb: 3, ast: 6, pts: 17 },
      { d: 'Nov 25', opp: 'at Halston State', r: 'W 77–72', min: 36, fg: '6-12', tp: '2-5', ft: '4-4', reb: 5, ast: 4, pts: 18 },
      { d: 'Nov 30', opp: 'vs. Brookline Tech', r: 'W 81–70', min: 34, fg: '8-15', tp: '3-6', ft: '5-5', reb: 5, ast: 7, pts: 24 }
    ].map(function (g) { return Object.assign({}, g, { rc: g.r.charAt(0) === 'W' ? 'md-w' : 'md-l' }); });
    return {
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      isBio: tab === 'bio', isStats: tab === 'stats', isLog: tab === 'log',
      sBio: tab === 'bio' ? 'true' : 'false', sStats: tab === 'stats' ? 'true' : 'false', sLog: tab === 'log' ? 'true' : 'false',
      goBio: go('bio'), goStats: go('stats'), goLog: go('log'),
      career: [
        { s: '2024–25', gp: 31, gs: 27, min: 812, pts: 304, ppg: '9.8', reb: 87, ast: 99, stl: 24, fg: '43.1', tp: '35.2', ft: '84.4' },
        { s: '2025–26', gp: 32, gs: 32, min: 1088, pts: 470, ppg: '14.7', reb: 167, ast: 168, stl: 46, fg: '45.8', tp: '37.9', ft: '88.1' },
        { s: '2026–27', gp: 7, gs: 7, min: 228, pts: 129, ppg: '18.4', reb: 29, ast: 37, stl: 11, fg: '47.2', tp: '39.1', ft: '86.0' }
      ],
      log: log,
      honors: [['Preseason All-Conference', '2026–27'], ['Conference Player of the Week', 'Nov 23, 2026'], ['All-Conference Second Team', '2025–26'], ['Conference All-Freshman Team', '2024–25']].map(function (h) { return { t: h[0], y: h[1] }; }),
      news: [
        ['Hayes scores 24 as Ravens pull away from Brookline Tech', 'Nov 30, 2026', '../../assets/photos/ash-hoops-huddle.jpg'],
        ['Hayes named Conference Player of the Week', 'Nov 23, 2026', '../../assets/photos/ash-fans.jpg'],
        ['Five things to know before the season opener', 'Nov 4, 2026', '../../assets/photos/ash-stadium-night.jpg']
      ].map(function (n, i) { return { title: n[0], date: n[1], src: n[2], d: i }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("Player", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"pl-name"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Roster.dc.html"},"Roster"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Malik Hayes"))," ",$.h("div",{"class":"md-bio"}," ",$.h("div",{"class":"md-tile md-shot rv"}," ",$.h("span",{"class":"md-num md-bignum","aria-hidden":"true"},"0")," ",$.h("svg",{"viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))," ",$.h("small",{},"Headshot placeholder")," ")," ",$.h("div",{"class":"md-tile md-id rv","style":"--d: 1"}," ",$.h("span",{"class":"md-ath-sport"},"#0 · Guard · Men's Basketball")," ",$.h("h1",{"class":"md-d","id":"pl-name"},$.h("small",{},"Malik"),"Hayes")," ",$.h("div",{"class":"md-chiprow"},$.h("span",{},"Junior"),$.h("span",{},"6'3\""),$.h("span",{},"190 lbs"),$.h("span",{},"Baltimore, Md."))," ",$.h("div",{"class":"md-facts4"}," ",$.h("div",{},$.h("span",{},"High school"),$.h("b",{},"Calvert Hall"))," ",$.h("div",{},$.h("span",{},"Major"),$.h("b",{},"Kinesiology"))," ",$.h("div",{},$.h("span",{},"Career pts"),$.h("b",{},"1,042"))," ",$.h("div",{},$.h("span",{},"Starts"),$.h("b",{},"66"))," ")," ",$.h("div",{"class":"md-avg"}," ",$.h("div",{},$.h("b",{},"18.4"),$.h("span",{},"Points / game"))," ",$.h("div",{},$.h("b",{},"5.3"),$.h("span",{},"Assists / game"))," ",$.h("div",{},$.h("b",{},"4.1"),$.h("span",{},"Rebounds / game"))," ",$.h("div",{},$.h("b",{},"39.1"),$.h("span",{},"3-point %"))," ")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Biography and statistics"}," ",$.h("div",{"class":"md-wrap md-main-aside"}," ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-seg","role":"tablist","aria-label":"Player sections","style":"align-self: flex-start"}," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sBio"),"onClick":$.g(s,"goBio")},"Biography")," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sStats"),"onClick":$.g(s,"goStats")},"Career stats")," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sLog"),"onClick":$.g(s,"goLog")},"Game log")," ")," ",($.g(s,"isBio")?[" ",$.h("div",{"class":"md-bio-text","role":"tabpanel","aria-label":"Biography"}," ",$.h("h3",{"class":"md-d"},"2026–27 · Junior")," ",$.h("p",{},"Named to the preseason All-Conference team and leads the Ravens in scoring (18.4) and assists (5.3) through seven games. Earned Conference Player of the Week honors on Nov. 23 after averaging 20.5 points in road wins at Dunmore and Halston State.")," ",$.h("p",{"style":"margin-top: 12px"},"Scored a season-high 24 points with seven assists in the 81–70 win over Brookline Tech, hitting 3 of 6 from beyond the arc.")," ",$.h("h3",{"class":"md-d"},"2025–26 · Sophomore")," ",$.h("p",{},"All-Conference Second Team selection. Started all 32 games and averaged 14.7 points and 4.6 assists. Led the conference in free-throw percentage (88.1).")," ",$.h("h3",{"class":"md-d"},"2024–25 · Freshman")," ",$.h("p",{},"Conference All-Freshman Team. Played in 31 games with 27 starts, averaging 9.8 points. Hit the game-winning jumper against Marlowe State in the conference quarterfinals.")," ",$.h("h3",{"class":"md-d"},"High school")," ",$.h("p",{},"Three-year starter at Calvert Hall College High School. Averaged 21.3 points as a senior and was named first-team All-Metro.")," ",$.h("h3",{"class":"md-d"},"Personal")," ",$.h("p",{},"Son of Andrea and Curtis Hayes. Majoring in kinesiology. Volunteers with the Ravens Reading Buddies program at Ashcombe Elementary.")," ")," "]:null)," ",($.g(s,"isStats")?[" ",$.h("div",{"class":"md-tablebox","role":"tabpanel","aria-label":"Career stats"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Season"),$.h("th",{"scope":"col"},"GP"),$.h("th",{"scope":"col"},"GS"),$.h("th",{"scope":"col"},"MIN"),$.h("th",{"scope":"col"},"PTS"),$.h("th",{"scope":"col"},"PPG"),$.h("th",{"scope":"col"},"REB"),$.h("th",{"scope":"col"},"AST"),$.h("th",{"scope":"col"},"STL"),$.h("th",{"scope":"col"},"FG%"),$.h("th",{"scope":"col"},"3P%"),$.h("th",{"scope":"col"},"FT%")))," ",$.h("tbody",{}," ",$.each($.g(s,"career"),"r",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("b",{},$.g(s,"r.s"))),$.h("td",{},$.g(s,"r.gp")),$.h("td",{},$.g(s,"r.gs")),$.h("td",{},$.g(s,"r.min")),$.h("td",{},$.g(s,"r.pts")),$.h("td",{"class":"hi"},$.g(s,"r.ppg")),$.h("td",{},$.g(s,"r.reb")),$.h("td",{},$.g(s,"r.ast")),$.h("td",{},$.g(s,"r.stl")),$.h("td",{},$.g(s,"r.fg")),$.h("td",{},$.g(s,"r.tp")),$.h("td",{},$.g(s,"r.ft")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Career"),$.h("td",{},"70"),$.h("td",{},"66"),$.h("td",{},"2,128"),$.h("td",{},"1,042"),$.h("td",{"class":"hi"},"14.9"),$.h("td",{},"283"),$.h("td",{},"304"),$.h("td",{},"81"),$.h("td",{},"45.4"),$.h("td",{},"37.6"),$.h("td",{},"86.2")))," ")," ")," "]:null)," ",($.g(s,"isLog")?[" ",$.h("div",{"class":"md-tablebox","role":"tabpanel","aria-label":"Game log"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Date"),$.h("th",{"scope":"col","style":"text-align: left"},"Opponent"),$.h("th",{"scope":"col"},"Result"),$.h("th",{"scope":"col"},"MIN"),$.h("th",{"scope":"col"},"FG"),$.h("th",{"scope":"col"},"3PT"),$.h("th",{"scope":"col"},"FT"),$.h("th",{"scope":"col"},"REB"),$.h("th",{"scope":"col"},"AST"),$.h("th",{"scope":"col"},"PTS")))," ",$.h("tbody",{}," ",$.each($.g(s,"log"),"g",s,function(s){return [$.h("tr",{},$.h("td",{},$.g(s,"g.d")),$.h("td",{"style":"text-align: left"},$.h("a",{"href":"Game.dc.html"},$.g(s,"g.opp"))),$.h("td",{},$.h("span",{"class":$.g(s,"g.rc")},$.g(s,"g.r"))),$.h("td",{},$.g(s,"g.min")),$.h("td",{},$.g(s,"g.fg")),$.h("td",{},$.g(s,"g.tp")),$.h("td",{},$.g(s,"g.ft")),$.h("td",{},$.g(s,"g.reb")),$.h("td",{},$.g(s,"g.ast")),$.h("td",{"class":"hi"},$.g(s,"g.pts")))];})," ")," ")," ")," "]:null)," ")," ",$.h("aside",{"class":"md-stack","data-io":""}," ",$.h("div",{"class":"md-tile md-panel rv"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Quick facts"))," ",$.h("ul",{"class":"md-facts"}," ",$.h("li",{},$.h("span",{},"Jersey"),$.h("b",{},"0"))," ",$.h("li",{},$.h("span",{},"Position"),$.h("b",{},"Guard"))," ",$.h("li",{},$.h("span",{},"Height / weight"),$.h("b",{},"6'3\" · 190"))," ",$.h("li",{},$.h("span",{},"Class"),$.h("b",{},"Junior"))," ",$.h("li",{},$.h("span",{},"Hometown"),$.h("b",{},"Baltimore, Md."))," ",$.h("li",{},$.h("span",{},"High school"),$.h("b",{},"Calvert Hall"))," ")," ")," ",$.h("div",{"class":"md-tile md-panel rv","style":"--d: 1"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Honors"))," ",$.h("div",{}," ",$.each($.g(s,"honors"),"h",s,function(s){return [" ",$.h("div",{"class":"md-honor"},$.h("i",{"aria-hidden":"true"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round"},$.h("path",{"d":"M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"}))),$.h("div",{},$.h("b",{},$.g(s,"h.t")),$.h("span",{},$.g(s,"h.y"))))," "];})," ")," ")," ")," ")," ")," ",$.h("div",{"class":"md-sec"}," ",$.h("nav",{"class":"md-wrap md-prevnext","aria-label":"Roster navigation"}," ",$.h("a",{"href":"Player.dc.html","class":"md-tile"},$.h("svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M15 6l-6 6 6 6"})),$.h("span",{},$.h("small",{},"Previous · #44"),$.h("b",{},"Owen Fitzgerald")))," ",$.h("a",{"href":"Player.dc.html","class":"md-tile"},$.h("span",{},$.h("small",{},"Next · #1"),$.h("b",{},"Theo Brandt")),$.h("svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M9 6l6 6-6 6"})))," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"more-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"more-h"},"More on Malik"),$.h("a",{"href":"News.dc.html","class":"md-more"},"All stories →"))," ",$.h("div",{"class":"md-newscards md-swipe","data-io":""}," ",$.each($.g(s,"news"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-ncard rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":$.g(s,"n.src"),"alt":$.g(s,"n.title"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"n.title")),$.h("span",{"class":"md-pill md-tag"},"Men's Basketball"))," ",$.h("div",{"class":"md-tbody"},$.h("span",{"class":"md-meta"},$.g(s,"n.date")),$.h("h3",{},$.g(s,"n.title")))," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
