// Generated from Game.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { tab: 'box' };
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
    var build = function (rows, href) {
      var t = { min: 0, fgm: 0, fga: 0, tpm: 0, tpa: 0, ftm: 0, fta: 0, reb: 0, ast: 0, stl: 0, blk: 0, to: 0, pts: 0 };
      var out = rows.map(function (r) {
        var p = { n: r[0], name: r[1], min: r[2], fgm: r[3], fga: r[4], tpm: r[5], tpa: r[6], ftm: r[7], fta: r[8], reb: r[9], ast: r[10], stl: r[11], blk: r[12], to: r[13] };
        p.pts = 2 * p.fgm + p.tpm + p.ftm;
        Object.keys(t).forEach(function (k) { t[k] += p[k]; });
        return { n: p.n, name: p.name, href: href, min: p.min, fg: p.fgm + '-' + p.fga, tp: p.tpm + '-' + p.tpa, ft: p.ftm + '-' + p.fta, reb: p.reb, ast: p.ast, stl: p.stl, blk: p.blk, to: p.to, pts: p.pts };
      });
      var pct = function (a, b) { return b ? (100 * a / b).toFixed(1) : '0.0'; };
      return { rows: out, raw: t, sub: 'FG ' + pct(t.fgm, t.fga) + '% · 3PT ' + pct(t.tpm, t.tpa) + '% · FT ' + pct(t.ftm, t.fta) + '%',
        t: { min: t.min, fg: t.fgm + '-' + t.fga, tp: t.tpm + '-' + t.tpa, ft: t.ftm + '-' + t.fta, reb: t.reb, ast: t.ast, stl: t.stl, blk: t.blk, to: t.to, pts: t.pts } };
    };
    var ash = build([
      [0, 'Malik Hayes', 34, 8, 15, 3, 6, 5, 5, 5, 7, 2, 0, 2],
      [10, 'Sam Okoro', 30, 7, 10, 0, 0, 2, 4, 11, 1, 1, 1, 1],
      [32, 'Marcus Reed', 26, 5, 8, 0, 0, 2, 3, 9, 1, 0, 3, 2],
      [3, 'Ezra Collins', 29, 4, 9, 3, 7, 0, 0, 3, 3, 1, 0, 1],
      [5, 'Andre Lucas', 22, 3, 6, 1, 2, 1, 2, 6, 2, 1, 0, 1],
      [1, 'Theo Brandt', 24, 2, 5, 1, 3, 1, 2, 2, 4, 2, 0, 2],
      [21, 'Caleb Moore', 14, 1, 2, 0, 0, 0, 0, 4, 0, 0, 1, 0],
      [11, 'Ben Whitaker', 12, 1, 3, 0, 1, 0, 0, 1, 1, 0, 0, 1],
      [4, 'Jordan Price', 9, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0]
    ], 'Player.dc.html');
    var brk = build([
      [2, 'R. Vance', 35, 7, 16, 2, 6, 4, 4, 4, 4, 1, 0, 3],
      [13, 'D. Mercer', 33, 6, 11, 0, 1, 3, 5, 9, 1, 0, 1, 2],
      [5, 'J. Albright', 30, 4, 10, 3, 7, 0, 0, 2, 3, 1, 0, 2],
      [23, 'K. Huang', 27, 4, 7, 0, 0, 1, 2, 6, 1, 1, 1, 1],
      [34, 'M. Duarte', 25, 3, 6, 0, 0, 2, 2, 7, 0, 0, 2, 2],
      [1, 'P. Sutton', 22, 2, 6, 1, 3, 0, 0, 2, 3, 1, 0, 2],
      [15, 'L. Brooks', 16, 1, 3, 0, 1, 0, 0, 3, 1, 0, 0, 1],
      [11, 'A. Nash', 12, 0, 2, 0, 1, 0, 0, 1, 1, 0, 0, 1]
    ], '#');
    var A = ash.raw, B = brk.raw;
    var pairs = [
      ['FG%', (100 * A.fgm / A.fga).toFixed(1), (100 * B.fgm / B.fga).toFixed(1)],
      ['3PT%', (100 * A.tpm / A.tpa).toFixed(1), (100 * B.tpm / B.tpa).toFixed(1)],
      ['Rebounds', A.reb, B.reb], ['Assists', A.ast, B.ast], ['Steals', A.stl, B.stl],
      ['Blocks', A.blk, B.blk], ['Turnovers', A.to, B.to], ['Bench pts', 10, 7]
    ];
    var teamCmp = pairs.map(function (p) {
      var a = +p[1], b = +p[2], m = Math.max(a, b) || 1;
      return { k: p[0], a: p[1], b: p[2], wa: (a / m).toFixed(3), wb: (b / m).toFixed(3) };
    });
    var pbp = [
      ['19:42', 'ash', 'ASH', 'Hayes 3-pointer (assist Brandt)', '40–35'],
      ['18:10', 'ash', 'ASH', 'Okoro dunk off a Reed outlet', '42–35'],
      ['17:31', 'away', 'BRK', 'Vance driving layup', '42–37'],
      ['16:05', 'ash', 'ASH', 'Collins 3-pointer from the corner', '45–37'],
      ['14:48', 'ash', 'ASH', 'Reed blocks Mercer, Hayes finishes in transition', '49–37'],
      ['13:20', 'ash', 'ASH', 'Lucas 3-pointer — 14–2 run', '54–39'],
      ['10:02', 'away', 'BRK', 'Albright 3-pointer', '60–50'],
      ['6:44', 'ash', 'ASH', 'Hayes pull-up jumper', '68–58'],
      ['3:12', 'away', 'BRK', 'Mercer and-one', '74–65'],
      ['0:48', 'ash', 'ASH', 'Hayes 2 free throws to ice it', '80–68']
    ].map(function (e) { return { t: e[0], team: e[2], txt: e[3], sc: e[4], crest: e[1] === 'ash' ? 'md-crest ash' : 'md-crest', col: e[1] === 'ash' ? 'var(--accent)' : '#7C3AED' }; });
    return {
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      isBox: tab === 'box', isRecap: tab === 'recap', isPbp: tab === 'pbp',
      sBox: tab === 'box' ? 'true' : 'false', sRecap: tab === 'recap' ? 'true' : 'false', sPbp: tab === 'pbp' ? 'true' : 'false',
      goBox: go('box'), goRecap: go('recap'), goPbp: go('pbp'),
      teams: [Object.assign({ name: 'Ashcombe Ravens' }, ash), Object.assign({ name: 'Brookline Tech' }, brk)],
      teamCmp: teamCmp, pbp: pbp
    };
  }
}
return Component;
})(DCLogic);
export default define("Game", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"scores"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"gm-title"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Schedule.dc.html"},"Schedule"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"vs. Brookline Tech"))," ",$.h("h1",{"class":"sr","id":"gm-title"},"Ashcombe 81, Brookline Tech 70 — box score")," ",$.h("div",{"class":"md-tile md-board rv"}," ",$.h("div",{"class":"md-board-row"}," ",$.h("div",{"class":"md-board-team win"},$.h("span",{"class":"md-crest ash","aria-hidden":"true"},"ASH"),$.h("span",{},$.h("b",{},"Ashcombe"),$.h("small",{},"6–1 · 2–0 conf.")),$.h("span",{"class":"md-num"},$.h("span",{"class":"n","style":"--to: 81; min-width: 2ch"},$.h("span",{"class":"sr"},"81"))))," ",$.h("div",{"class":"md-board-mid"},$.h("span",{"class":"md-pill"},"Final"),$.h("span",{},"Mon, Nov 30, 2026"),$.h("span",{},"Harmon Fieldhouse · Att. 3,912"))," ",$.h("div",{"class":"md-board-team away"},$.h("span",{"class":"md-crest","style":"background: #7C3AED","aria-hidden":"true"},"BRK"),$.h("span",{},$.h("b",{},"Brookline Tech"),$.h("small",{},"4–4 · 1–2 conf.")),$.h("span",{"class":"md-num"},$.h("span",{"class":"n","style":"--to: 70; min-width: 2ch"},$.h("span",{"class":"sr"},"70"))))," ")," ",$.h("div",{"class":"md-board-foot"}," ",$.h("div",{"class":"md-linescore md-tablebox"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Team"),$.h("th",{"scope":"col"},"1st"),$.h("th",{"scope":"col"},"2nd"),$.h("th",{"scope":"col"},"Final")))," ",$.h("tbody",{},$.h("tr",{},$.h("td",{},"Ashcombe"),$.h("td",{},"37"),$.h("td",{},"44"),$.h("td",{"class":"hi"},"81")),$.h("tr",{},$.h("td",{},"Brookline Tech"),$.h("td",{},"35"),$.h("td",{},"35"),$.h("td",{},"70")))," ")," ")," ",$.h("div",{"class":"md-seg","role":"tablist","aria-label":"Game sections"}," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sBox"),"onClick":$.g(s,"goBox")},"Box score")," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sRecap"),"onClick":$.g(s,"goRecap")},"Recap")," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sPbp"),"onClick":$.g(s,"goPbp")},"Play-by-play")," ")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Game details"}," ",$.h("div",{"class":"md-wrap md-main-aside"}," ",$.h("div",{"class":"md-stack"}," ",($.g(s,"isBox")?[" ",$.h("div",{"class":"md-stack","role":"tabpanel","aria-label":"Box score"}," ",$.each($.g(s,"teams"),"tm",s,function(s){return [" ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},$.g(s,"tm.name")),$.h("span",{"class":"md-meta"},$.g(s,"tm.sub")))," ",$.h("div",{"class":"md-tablebox"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Player"),$.h("th",{"scope":"col"},"MIN"),$.h("th",{"scope":"col"},"FG"),$.h("th",{"scope":"col"},"3PT"),$.h("th",{"scope":"col"},"FT"),$.h("th",{"scope":"col"},"REB"),$.h("th",{"scope":"col"},"AST"),$.h("th",{"scope":"col"},"STL"),$.h("th",{"scope":"col"},"BLK"),$.h("th",{"scope":"col"},"TO"),$.h("th",{"scope":"col"},"PTS")))," ",$.h("tbody",{}," ",$.each($.g(s,"tm.rows"),"p",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("a",{"href":$.g(s,"p.href")},$.h("span",{"class":"md-jn"},$.g(s,"p.n")),$.g(s,"p.name"))),$.h("td",{},$.g(s,"p.min")),$.h("td",{},$.g(s,"p.fg")),$.h("td",{},$.g(s,"p.tp")),$.h("td",{},$.g(s,"p.ft")),$.h("td",{},$.g(s,"p.reb")),$.h("td",{},$.g(s,"p.ast")),$.h("td",{},$.g(s,"p.stl")),$.h("td",{},$.g(s,"p.blk")),$.h("td",{},$.g(s,"p.to")),$.h("td",{"class":"hi"},$.g(s,"p.pts")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Totals"),$.h("td",{},$.g(s,"tm.t.min")),$.h("td",{},$.g(s,"tm.t.fg")),$.h("td",{},$.g(s,"tm.t.tp")),$.h("td",{},$.g(s,"tm.t.ft")),$.h("td",{},$.g(s,"tm.t.reb")),$.h("td",{},$.g(s,"tm.t.ast")),$.h("td",{},$.g(s,"tm.t.stl")),$.h("td",{},$.g(s,"tm.t.blk")),$.h("td",{},$.g(s,"tm.t.to")),$.h("td",{"class":"hi"},$.g(s,"tm.t.pts"))))," ")," ")," ")," "];})," ")," "]:null)," ",($.g(s,"isRecap")?[" ",$.h("article",{"class":"md-tile md-story-feat","role":"tabpanel","aria-label":"Recap"}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":"../../assets/photos/ash-hoops-huddle.jpg","alt":"Ashcombe players in a second-half timeout","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Ashcombe players in a second-half timeout"))," ",$.h("div",{"class":"md-tbody"}," ",$.h("span",{"class":"md-meta"},"By Jamie Ortega · Nov 30, 2026")," ",$.h("h3",{"class":"md-d"},"Hayes scores 24 as Ravens pull away from Brookline Tech")," ",$.h("p",{},"Malik Hayes scored 24 points and handed out seven assists, and Ashcombe used a 14–2 run early in the second half to beat Brookline Tech 81–70 on Monday night at Harmon Fieldhouse.")," ",$.h("p",{},"Sam Okoro added 16 points and 11 rebounds for his third double-double of the season, and Marcus Reed blocked three shots as the Ravens moved to 2–0 in conference play.")," ",$.h("a",{"href":"Article.dc.html","class":"md-btn","style":"margin-top: 6px"},"Read the full recap")," ")," ")," "]:null)," ",($.g(s,"isPbp")?[" ",$.h("div",{"class":"md-tile md-panel","role":"tabpanel","aria-label":"Play-by-play"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"2nd half · key plays"),$.h("span",{"class":"md-meta"},"ASH – BRK"))," ",$.h("ul",{"class":"md-pbp"}," ",$.each($.g(s,"pbp"),"e",s,function(s){return [$.h("li",{},$.h("time",{},$.g(s,"e.t")),$.h("span",{"class":$.g(s,"e.crest"),"style":$.cat(["background: ",$.g(s,"e.col")]),"aria-hidden":"true"},$.g(s,"e.team")),$.h("span",{},$.g(s,"e.txt")),$.h("span",{"class":"sc"},$.g(s,"e.sc")))];})," ")," ")," "]:null)," ")," ",$.h("aside",{"class":"md-stack","data-io":""}," ",$.h("div",{"class":"md-tile md-panel rv"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Team stats"),$.h("span",{"class":"md-meta"},"ASH · BRK"))," ",$.h("div",{"class":"md-cmp"}," ",$.each($.g(s,"teamCmp"),"c",s,function(s){return [$.h("div",{"class":"md-cmp-row"},$.h("b",{},$.g(s,"c.a")),$.h("em",{},$.g(s,"c.k")),$.h("b",{},$.g(s,"c.b")),$.h("span",{"class":"md-bars","aria-hidden":"true"},$.h("span",{},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wa")])})),$.h("span",{},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wb")])}))))];})," ")," ")," ",$.h("div",{"class":"md-tile md-panel rv","style":"--d: 1"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Top performers"))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Malik Hayes · ASH"),$.h("span",{},"24 pts · 7 ast · 3-6 3PT")))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Sam Okoro · ASH"),$.h("span",{},"16 pts · 11 reb")))," ",$.h("div",{"class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"R. Vance · BRK"),$.h("span",{},"20 pts · 4 ast")))," ")," ",$.h("div",{"class":"md-tile md-panel rv","style":"--d: 2"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Game info"))," ",$.h("ul",{"class":"md-facts"}," ",$.h("li",{},$.h("span",{},"Venue"),$.h("b",{},"Harmon Fieldhouse"))," ",$.h("li",{},$.h("span",{},"Attendance"),$.h("b",{},"3,912"))," ",$.h("li",{},$.h("span",{},"Duration"),$.h("b",{},"1:52"))," ",$.h("li",{},$.h("span",{},"Officials"),$.h("b",{},"Ruiz, Kemp, Adeyemi"))," ",$.h("li",{},$.h("span",{},"Broadcast"),$.h("b",{},"Ravens TV"))," ")," ")," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
