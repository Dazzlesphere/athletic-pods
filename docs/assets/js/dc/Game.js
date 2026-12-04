// Generated from Game.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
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
    var tab = s.tab;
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
    var teamCmp = pairs.map(function (p, i) {
      var a = +p[1], b = +p[2], m = Math.max(a, b) || 1;
      return { k: p[0], a: p[1], b: p[2], wa: (a / m).toFixed(3), wb: (b / m).toFixed(3), r: i };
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
    ].map(function (e) { return { t: e[0], tm: e[1] === 'ash' ? 'conf' : 'away', team: e[2], txt: e[3], sc: e[4], cls: 'score' }; });
    return {
      setRoot: this.setRoot,
      isBox: tab === 'box', isRecap: tab === 'recap', isPbp: tab === 'pbp',
      tBox: tab === 'box' ? 'is-on' : '', tRecap: tab === 'recap' ? 'is-on' : '', tPbp: tab === 'pbp' ? 'is-on' : '',
      goBox: go('box'), goRecap: go('recap'), goPbp: go('pbp'),
      ash: ash, brk: brk, teamCmp: teamCmp, pbp: pbp
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Game", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.h("section",{"class":"gm-hero","aria-labelledby":"gm-title"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap"}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"),$.h("i",{},"/"),$.h("a",{"href":"Schedule.dc.html"},"Schedule"),$.h("i",{},"/"),$.h("span",{},"vs. Brookline Tech"))," ",$.h("h1",{"class":"sr","id":"gm-title"},"Ashcombe 81, Brookline Tech 70 — box score")," ",$.h("div",{"class":"gm-board","data-io":""}," ",$.h("div",{"class":"gm-team win rv"}," ",$.h("span",{"class":"tcrest","style":"background: var(--accent); color: var(--on-accent)"},"ASH")," ",$.h("div",{},$.h("b",{},"Ashcombe"),$.h("span",{},"6–1 · 2–0 conf."))," ",$.h("span",{"class":"gm-score"},$.h("span",{"class":"n","style":"--to: 81"},$.h("span",{"class":"sr"},"81")))," ")," ",$.h("div",{"class":"gm-mid rv","style":"--d: 1"},$.h("span",{"class":"badge live","style":"background: var(--paper)"},"Final"),$.h("span",{},"Mon, Nov 30, 2026"),$.h("span",{},"Harmon Fieldhouse · Att. 3,912"))," ",$.h("div",{"class":"gm-team away rv","style":"--d: 2"}," ",$.h("span",{"class":"tcrest","style":"background: #7C3AED; color: #FFFFFF"},"BRK")," ",$.h("div",{},$.h("b",{},"Brookline Tech"),$.h("span",{},"4–4 · 1–2 conf."))," ",$.h("span",{"class":"gm-score"},$.h("span",{"class":"n","style":"--to: 70"},$.h("span",{"class":"sr"},"70")))," ")," ")," ",$.h("div",{"class":"ls"}," ",$.h("table",{}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"Team"),$.h("th",{},"1st"),$.h("th",{},"2nd"),$.h("th",{},"Final")))," ",$.h("tbody",{},$.h("tr",{},$.h("td",{},"Ashcombe"),$.h("td",{},"37"),$.h("td",{},"44"),$.h("td",{},"81")),$.h("tr",{},$.h("td",{},"Brookline Tech"),$.h("td",{},"35"),$.h("td",{},"35"),$.h("td",{},"70")))," ")," ")," ",$.h("div",{"class":"gm-tabs","role":"tablist","aria-label":"Game sections"}," ",$.h("button",{"role":"tab","class":$.g(s,"tBox"),"aria-selected":$.g(s,"isBox"),"onClick":$.g(s,"goBox")},"Box score")," ",$.h("button",{"role":"tab","class":$.g(s,"tRecap"),"aria-selected":$.g(s,"isRecap"),"onClick":$.g(s,"goRecap")},"Recap")," ",$.h("button",{"role":"tab","class":$.g(s,"tPbp"),"aria-selected":$.g(s,"isPbp"),"onClick":$.g(s,"goPbp")},"Play-by-play")," ")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"split"}," ",$.h("div",{}," ",($.g(s,"isBox")?[" ",$.h("div",{"class":"view-in","role":"tabpanel"}," ",$.h("div",{"class":"tbl-wrap","style":"margin-bottom: 24px"}," ",$.h("div",{"class":"box-h","style":"border-bottom: 1px solid var(--l-line1)"},$.h("h3",{},"Ashcombe Ravens"),$.h("span",{"style":"font-size: 13px; color: var(--mute-d)"},$.g(s,"ash.sub")))," ",$.h("table",{"class":"tbl"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"Player"),$.h("th",{"class":"num"},"MIN"),$.h("th",{"class":"num"},"FG"),$.h("th",{"class":"num"},"3PT"),$.h("th",{"class":"num"},"FT"),$.h("th",{"class":"num"},"REB"),$.h("th",{"class":"num"},"AST"),$.h("th",{"class":"num"},"STL"),$.h("th",{"class":"num"},"BLK"),$.h("th",{"class":"num"},"TO"),$.h("th",{"class":"num"},"PTS")))," ",$.h("tbody",{}," ",$.each($.g(s,"ash.rows"),"p",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("a",{"href":$.g(s,"p.href"),"class":"pl"},$.h("span",{"class":"jn"},$.g(s,"p.n")),$.g(s,"p.name"))),$.h("td",{"class":"num"},$.g(s,"p.min")),$.h("td",{"class":"num"},$.g(s,"p.fg")),$.h("td",{"class":"num"},$.g(s,"p.tp")),$.h("td",{"class":"num"},$.g(s,"p.ft")),$.h("td",{"class":"num"},$.g(s,"p.reb")),$.h("td",{"class":"num"},$.g(s,"p.ast")),$.h("td",{"class":"num"},$.g(s,"p.stl")),$.h("td",{"class":"num"},$.g(s,"p.blk")),$.h("td",{"class":"num"},$.g(s,"p.to")),$.h("td",{"class":"num is-sort"},$.g(s,"p.pts")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Totals"),$.h("td",{"class":"num"},$.g(s,"ash.t.min")),$.h("td",{"class":"num"},$.g(s,"ash.t.fg")),$.h("td",{"class":"num"},$.g(s,"ash.t.tp")),$.h("td",{"class":"num"},$.g(s,"ash.t.ft")),$.h("td",{"class":"num"},$.g(s,"ash.t.reb")),$.h("td",{"class":"num"},$.g(s,"ash.t.ast")),$.h("td",{"class":"num"},$.g(s,"ash.t.stl")),$.h("td",{"class":"num"},$.g(s,"ash.t.blk")),$.h("td",{"class":"num"},$.g(s,"ash.t.to")),$.h("td",{"class":"num"},$.g(s,"ash.t.pts"))))," ")," ")," ",$.h("div",{"class":"tbl-wrap","style":"margin-bottom: 24px"}," ",$.h("div",{"class":"box-h","style":"border-bottom: 1px solid var(--l-line1)"},$.h("h3",{},"Brookline Tech"),$.h("span",{"style":"font-size: 13px; color: var(--mute-d)"},$.g(s,"brk.sub")))," ",$.h("table",{"class":"tbl"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"Player"),$.h("th",{"class":"num"},"MIN"),$.h("th",{"class":"num"},"FG"),$.h("th",{"class":"num"},"3PT"),$.h("th",{"class":"num"},"FT"),$.h("th",{"class":"num"},"REB"),$.h("th",{"class":"num"},"AST"),$.h("th",{"class":"num"},"STL"),$.h("th",{"class":"num"},"BLK"),$.h("th",{"class":"num"},"TO"),$.h("th",{"class":"num"},"PTS")))," ",$.h("tbody",{}," ",$.each($.g(s,"brk.rows"),"p",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("a",{"href":$.g(s,"p.href"),"class":"pl"},$.h("span",{"class":"jn"},$.g(s,"p.n")),$.g(s,"p.name"))),$.h("td",{"class":"num"},$.g(s,"p.min")),$.h("td",{"class":"num"},$.g(s,"p.fg")),$.h("td",{"class":"num"},$.g(s,"p.tp")),$.h("td",{"class":"num"},$.g(s,"p.ft")),$.h("td",{"class":"num"},$.g(s,"p.reb")),$.h("td",{"class":"num"},$.g(s,"p.ast")),$.h("td",{"class":"num"},$.g(s,"p.stl")),$.h("td",{"class":"num"},$.g(s,"p.blk")),$.h("td",{"class":"num"},$.g(s,"p.to")),$.h("td",{"class":"num is-sort"},$.g(s,"p.pts")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Totals"),$.h("td",{"class":"num"},$.g(s,"brk.t.min")),$.h("td",{"class":"num"},$.g(s,"brk.t.fg")),$.h("td",{"class":"num"},$.g(s,"brk.t.tp")),$.h("td",{"class":"num"},$.g(s,"brk.t.ft")),$.h("td",{"class":"num"},$.g(s,"brk.t.reb")),$.h("td",{"class":"num"},$.g(s,"brk.t.ast")),$.h("td",{"class":"num"},$.g(s,"brk.t.stl")),$.h("td",{"class":"num"},$.g(s,"brk.t.blk")),$.h("td",{"class":"num"},$.g(s,"brk.t.to")),$.h("td",{"class":"num"},$.g(s,"brk.t.pts"))))," ")," ")," ")," "]:null)," ",($.g(s,"isRecap")?[" ",$.h("article",{"class":"view-in","role":"tabpanel"}," ",$.h("div",{"class":"thumb","style":"aspect-ratio: 16/8; border-radius: 20px"},$.h("div",{"class":"art-p p-court"}),$.h("img",{"class":"photo","src":"../assets/photos/ash-hoops-huddle.jpg","alt":"Ashcombe players in a second-half timeout","loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"img-fail"},$.h("svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2"}),$.h("path",{"d":"M3 16l5-5 4 4 3-3 6 6"}),$.h("path",{"d":"M3 3l18 18"})),$.h("b",{},"Image unavailable"),$.h("small",{},"Ashcombe players in a second-half timeout")))," ",$.h("h2",{"class":"c-title","style":"font-size: 44px; margin-top: 26px"},"Hayes scores 24 as Ravens pull away from Brookline Tech")," ",$.h("div",{"class":"c-meta","style":"margin-bottom: 22px"},$.h("span",{},"By Jamie Ortega"),$.h("i",{}),$.h("span",{},"Nov 30, 2026"))," ",$.h("div",{"class":"prose"}," ",$.h("p",{"class":"dropcap"},"Malik Hayes scored 24 points and handed out seven assists, and Ashcombe used a 14–2 run early in the second half to beat Brookline Tech 81–70 on Monday night at Harmon Fieldhouse.")," ",$.h("p",{},"Sam Okoro added 16 points and 11 rebounds for his third double-double of the season, and Marcus Reed blocked three shots as the Ravens moved to 2–0 in conference play.")," ",$.h("p",{},$.h("a",{"href":"Article.dc.html","class":"tlink"},"Read the full recap"))," ")," ")," "]:null)," ",($.g(s,"isPbp")?[" ",$.h("div",{"class":"box view-in","role":"tabpanel"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"2nd half · key plays"),$.h("span",{"style":"font-size: 13px; color: var(--mute-d)"},"ASH – BRK"))," ",$.h("ul",{"class":"pbp"}," ",$.each($.g(s,"pbp"),"e",s,function(s){return [$.h("li",{"class":$.g(s,"e.cls")},$.h("time",{},$.g(s,"e.t")),$.h("span",{"class":$.cat(["badge ",$.g(s,"e.tm")])},$.g(s,"e.team")),$.h("span",{},$.g(s,"e.txt")),$.h("span",{"class":"sc"},$.g(s,"e.sc")))];})," ")," ")," "]:null)," ")," ",$.h("aside",{"class":"sticky","style":"display: flex; flex-direction: column; gap: 18px","data-io":""}," ",$.h("div",{"class":"box"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"Team stats"),$.h("span",{"style":"font-size: 12px; font-weight: 600; color: var(--mute-d)"},"ASH · BRK"))," ",$.h("div",{"class":"cmp","style":"padding: 18px 20px; gap: 14px"}," ",$.each($.g(s,"teamCmp"),"c",s,function(s){return [$.h("div",{"class":"cmp-row","style":$.cat(["--r: ",$.g(s,"c.r"),"; grid-template-columns: 48px minmax(0,1fr) 48px; row-gap: 8px"])},$.h("b",{},$.g(s,"c.a")),$.h("em",{},$.g(s,"c.k")),$.h("b",{},$.g(s,"c.b")),$.h("span",{"style":"grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 6px"},$.h("span",{"class":"cmp-bar l"},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wa")])})),$.h("span",{"class":"cmp-bar r"},$.h("i",{"style":$.cat(["--w: ",$.g(s,"c.wb")])}))))];})," ")," ")," ",$.h("div",{"class":"box"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"Top performers"))," ",$.h("div",{"style":"padding: 6px 22px 14px"}," ",$.h("a",{"href":"Player.dc.html","class":"honor","style":"color: var(--l-ink)"},$.h("span",{"class":"avatar","style":"width: 44px; height: 44px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("div",{},$.h("b",{},"Malik Hayes · ASH"),$.h("span",{},"24 pts · 7 ast · 3-6 3PT")))," ",$.h("a",{"href":"Player.dc.html","class":"honor","style":"color: var(--l-ink)"},$.h("span",{"class":"avatar","style":"width: 44px; height: 44px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("div",{},$.h("b",{},"Sam Okoro · ASH"),$.h("span",{},"16 pts · 11 reb")))," ",$.h("div",{"class":"honor"},$.h("span",{"class":"avatar","style":"width: 44px; height: 44px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("div",{},$.h("b",{},"R. Vance · BRK"),$.h("span",{},"20 pts · 4 ast")))," ")," ")," ",$.h("div",{"class":"box"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"Game info"))," ",$.h("ul",{"class":"side-list"}," ",$.h("li",{},$.h("span",{},"Venue"),$.h("b",{},"Harmon Fieldhouse"))," ",$.h("li",{},$.h("span",{},"Attendance"),$.h("b",{},"3,912"))," ",$.h("li",{},$.h("span",{},"Duration"),$.h("b",{},"1:52"))," ",$.h("li",{},$.h("span",{},"Officials"),$.h("b",{},"Ruiz, Kemp, Adeyemi"))," ",$.h("li",{},$.h("span",{},"Broadcast"),$.h("b",{},"Ravens TV"))," ")," ")," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
