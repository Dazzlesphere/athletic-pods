// Generated from Coach.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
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
    return {
      setRoot: this.setRoot,
      isBio: tab === 'bio', isRec: tab === 'rec',
      tBio: tab === 'bio' ? 'tab-l is-on' : 'tab-l', tRec: tab === 'rec' ? 'tab-l is-on' : 'tab-l',
      goBio: function () { self.setState({ tab: 'bio' }); },
      goRec: function () { self.setState({ tab: 'rec' }); },
      seasons: [
        { s: '2021–22', o: '14–16', p: '.467', c: '7–11', f: '7th', post: '—' },
        { s: '2022–23', o: '18–13', p: '.581', c: '10–8', f: '4th', post: 'Conf. semifinal' },
        { s: '2023–24', o: '22–10', p: '.688', c: '13–5', f: '1st · Regular-season champion', post: 'NCAA First Round' },
        { s: '2024–25', o: '24–9', p: '.727', c: '14–4', f: '2nd · Tournament champion', post: 'NCAA First Round' },
        { s: '2025–26', o: '28–5', p: '.848', c: '16–2', f: '1st · Regular-season champion', post: 'NCAA Second Round' },
        { s: '2026–27', o: '6–1', p: '.857', c: '2–0', f: 'In progress', post: '—' }
      ]
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Coach", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.h("section",{"class":"bio-hero","aria-labelledby":"co-name"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("span",{"class":"bio-num","aria-hidden":"true","style":"font-size: clamp(220px, 26vw, 400px)"},"HC")," ",$.h("div",{"class":"wrap"}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"),$.h("i",{},"/"),$.h("a",{"href":"Roster.dc.html"},"Coaches"),$.h("i",{},"/"),$.h("span",{},"Dana Whitfield"))," ",$.h("div",{"class":"bio-grid"}," ",$.h("div",{"class":"bio-photo"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"})),$.h("span",{"class":"ph","style":"top: 14px; bottom: auto"},$.h("svg",{"width":"12","height":"12","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},$.h("path",{"d":"M4 7h3l2-3h6l2 3h3v13H4z"}),$.h("circle",{"cx":"12","cy":"13","r":"4"})),"Headshot placeholder"))," ",$.h("div",{"class":"bio-main","data-io":""}," ",$.h("span",{"class":"eyebrow"},"Head Coach · 6th season")," ",$.h("h1",{"class":"bio-name display rv-up","id":"co-name"},$.h("span",{},$.h("small",{},"Dana"),"Whitfield"))," ",$.h("div",{"class":"bio-tags rv","style":"--d: 1"},$.h("span",{},"Halston State '04"),$.h("span",{},"Joined 2021"),$.h("span",{},"2× Conference Coach of the Year"))," ",$.h("div",{"class":"avgs"}," ",$.h("div",{"class":"avg rv","style":"--d: 2"},$.h("b",{},$.h("span",{"class":"n","style":"--to: 112; min-width: 3ch"},$.h("span",{"class":"sr"},"112"))),$.h("span",{},"Wins at Ashcombe"))," ",$.h("div",{"class":"avg rv","style":"--d: 3"},$.h("b",{},".675"),$.h("span",{},"Win percentage"))," ",$.h("div",{"class":"avg rv","style":"--d: 4"},$.h("b",{},$.h("span",{"class":"n","style":"--to: 3; min-width: 1ch"},$.h("span",{"class":"sr"},"3"))),$.h("span",{},"Conference titles"))," ",$.h("div",{"class":"avg rv","style":"--d: 5"},$.h("b",{},$.h("span",{"class":"n","style":"--to: 3; min-width: 1ch"},$.h("span",{"class":"sr"},"3"))),$.h("span",{},"NCAA tournaments"))," ")," ")," ")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"split"}," ",$.h("div",{}," ",$.h("div",{"class":"tabs-l","role":"tablist","aria-label":"Coach sections"}," ",$.h("button",{"role":"tab","class":$.g(s,"tBio"),"aria-selected":$.g(s,"isBio"),"onClick":$.g(s,"goBio")},"Biography")," ",$.h("button",{"role":"tab","class":$.g(s,"tRec"),"aria-selected":$.g(s,"isRec"),"onClick":$.g(s,"goRec")},"Year-by-year record")," ")," ",($.g(s,"isBio")?[" ",$.h("div",{"class":"prose view-in","role":"tabpanel"}," ",$.h("p",{"class":"dropcap"},"Dana Whitfield is in their sixth season leading Ashcombe men's basketball. Since arriving in 2021, Whitfield has turned a seventh-place program into a perennial contender, with three conference titles and three NCAA Tournament appearances in the last three seasons.")," ",$.h("blockquote",{"class":"pull"},"We want to be the hardest team in the league to score on, and the most fun team to watch.",$.h("cite",{},"— Dana Whitfield"))," ",$.h("h3",{},"Building the Ravens")," ",$.h("p",{},"Whitfield's teams are known for pressure defense and pace. The 2025–26 Ravens went 28–5, won the regular-season title with a 16–2 league mark and reached the NCAA Second Round for the first time in program history.")," ",$.h("h3",{},"Before Ashcombe")," ",$.h("p",{},"Whitfield spent seven seasons as an assistant at Marlowe State, the last three as associate head coach, and four seasons on staff at Halston State. A four-year letterwinner at Halston State, Whitfield graduated in 2004 with a degree in history.")," ",$.h("h3",{},"Player development")," ",$.h("p",{},"Under Whitfield, 11 Ravens have earned All-Conference honors and every senior has graduated. Malik Hayes, a preseason All-Conference pick, is the latest in a line of guards to flourish in the system.")," ")," "]:null)," ",($.g(s,"isRec")?[" ",$.h("div",{"class":"tbl-wrap view-in","role":"tabpanel"}," ",$.h("table",{"class":"tbl"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{},"Season"),$.h("th",{"class":"num"},"Overall"),$.h("th",{"class":"num"},"Pct."),$.h("th",{"class":"num"},"Conf."),$.h("th",{},"Finish"),$.h("th",{},"Postseason")))," ",$.h("tbody",{}," ",$.each($.g(s,"seasons"),"r",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("b",{},$.g(s,"r.s"))),$.h("td",{"class":"num is-sort"},$.g(s,"r.o")),$.h("td",{"class":"num"},$.g(s,"r.p")),$.h("td",{"class":"num"},$.g(s,"r.c")),$.h("td",{},$.g(s,"r.f")),$.h("td",{},$.g(s,"r.post")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Totals · 6 seasons"),$.h("td",{"class":"num"},"112–54"),$.h("td",{"class":"num"},".675"),$.h("td",{"class":"num"},"62–30"),$.h("td",{},"3 titles"),$.h("td",{},"3 NCAA")))," ")," ")," "]:null)," ")," ",$.h("aside",{"class":"sticky","style":"display: flex; flex-direction: column; gap: 18px"}," ",$.h("div",{"class":"box"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"Coaching career"))," ",$.h("ul",{"class":"timeline"}," ",$.h("li",{},$.h("b",{},"Ashcombe — Head Coach"),$.h("span",{},"2021–present"))," ",$.h("li",{},$.h("b",{},"Marlowe State — Associate Head Coach"),$.h("span",{},"2018–21"))," ",$.h("li",{},$.h("b",{},"Marlowe State — Assistant Coach"),$.h("span",{},"2014–18"))," ",$.h("li",{},$.h("b",{},"Halston State — Assistant Coach"),$.h("span",{},"2010–14"))," ",$.h("li",{},$.h("b",{},"Halston State — Graduate Assistant"),$.h("span",{},"2008–10"))," ")," ")," ",$.h("div",{"class":"box"}," ",$.h("div",{"class":"box-h"},$.h("h3",{},"Contact"))," ",$.h("ul",{"class":"side-list"}," ",$.h("li",{},$.h("span",{},"Office"),$.h("b",{},"Harmon Fieldhouse, Suite 210"))," ",$.h("li",{},$.h("span",{},"Email"),$.h("b",{},"[EMAIL]"))," ",$.h("li",{},$.h("span",{},"Phone"),$.h("b",{},"[PHONE]"))," ")," ",$.h("div",{"style":"padding: 0 22px 20px"},$.h("a",{"href":"Staff.dc.html","class":"tlink","style":"font-size: 14px"},"Full staff directory"))," ")," ")," ")," ",$.h("section",{"class":"pg-sec","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Staff"),$.h("h2",{"class":"h2"},"The rest of the bench")),$.h("a",{"href":"Roster.dc.html","class":"more"},"Full roster ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ",$.h("div",{"class":"c-grid"}," ",$.h("a",{"href":"Coach.dc.html","class":"box coach lift rv","style":"--d: 0"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Chris Alvarez"),$.h("span",{},"Associate Head Coach")))," ",$.h("a",{"href":"Coach.dc.html","class":"box coach lift rv","style":"--d: 1"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Jamal Turner"),$.h("span",{},"Assistant Coach")))," ",$.h("a",{"href":"Coach.dc.html","class":"box coach lift rv","style":"--d: 2"},$.h("span",{"class":"avatar","style":"width: 72px; height: 72px"},$.h("svg",{"class":"sil","viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42","fill":"currentColor"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z","fill":"currentColor"}))),$.h("span",{},$.h("b",{},"Kate Sorensen"),$.h("span",{},"Director of Basketball Operations")))," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
