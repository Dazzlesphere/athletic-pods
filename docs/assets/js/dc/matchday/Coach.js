// Generated from Coach.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdSportNav.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { tab: 'bio' };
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
    var tab = this.state.tab;
    var motion = this.props.motion ?? true;
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      isBio: tab === 'bio', isRec: tab === 'rec',
      sBio: tab === 'bio' ? 'true' : 'false', sRec: tab === 'rec' ? 'true' : 'false',
      goBio: function () { self.setState({ tab: 'bio' }); },
      goRec: function () { self.setState({ tab: 'rec' }); },
      seasons: [
        { s: '2021–22', o: '14–16', p: '.467', c: '7–11', f: '7th', post: '—' },
        { s: '2022–23', o: '18–13', p: '.581', c: '10–8', f: '4th', post: 'Conf. semifinal' },
        { s: '2023–24', o: '22–10', p: '.688', c: '13–5', f: '1st · Regular-season champion', post: 'NCAA First Round' },
        { s: '2024–25', o: '24–9', p: '.727', c: '14–4', f: '2nd · Tournament champion', post: 'NCAA First Round' },
        { s: '2025–26', o: '28–5', p: '.848', c: '16–2', f: '1st · Regular-season champion', post: 'NCAA Second Round' },
        { s: '2026–27', o: '6–1', p: '.857', c: '2–0', f: 'In progress', post: '—' }
      ],
      staff: [['Chris Alvarez', 'Associate Head Coach'], ['Jamal Turner', 'Assistant Coach'], ['Kate Sorensen', 'Director of Basketball Operations']]
        .map(function (c, i) { return { name: c[0], role: c[1], d: i }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("Coach", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.imp("MdSportNav",{"active":"coach"})," ",$.h("section",{"class":"md-sec","aria-labelledby":"co-name"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("div",{"class":"md-bio"}," ",$.h("div",{"class":"md-tile md-shot rv"}," ",$.h("span",{"class":"md-num md-bignum","aria-hidden":"true"},"HC")," ",$.h("svg",{"viewBox":"0 0 200 220","aria-hidden":"true"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))," ",$.h("small",{},"Headshot placeholder")," ")," ",$.h("div",{"class":"md-tile md-id rv","style":"--d: 1"}," ",$.h("span",{"class":"md-ath-sport"},"Head Coach · 6th season · Men's Basketball")," ",$.h("h2",{"class":"md-d md-id-name","id":"co-name"},$.h("small",{},"Dana"),"Whitfield")," ",$.h("div",{"class":"md-chiprow"},$.h("span",{},"Halston State '04"),$.h("span",{},"Joined 2021"),$.h("span",{},"2× Conference Coach of the Year"))," ",$.h("div",{"class":"md-avg"}," ",$.h("div",{},$.h("b",{},$.h("span",{"class":"n","style":"--to: 112; min-width: 3ch"},$.h("span",{"class":"sr"},"112"))),$.h("span",{},"Wins at Ashcombe · 112–54"))," ",$.h("div",{},$.h("b",{},".675"),$.h("span",{},"Win percentage"))," ",$.h("div",{},$.h("b",{},$.h("span",{"class":"n","style":"--to: 3; min-width: 1ch"},$.h("span",{"class":"sr"},"3"))),$.h("span",{},"Conference titles"))," ",$.h("div",{},$.h("b",{},$.h("span",{"class":"n","style":"--to: 3; min-width: 1ch"},$.h("span",{"class":"sr"},"3"))),$.h("span",{},"NCAA tournaments"))," ")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Biography and record"}," ",$.h("div",{"class":"md-wrap md-main-aside"}," ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-seg","role":"tablist","aria-label":"Coach sections","style":"align-self: flex-start"}," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sBio"),"onClick":$.g(s,"goBio")},"Biography")," ",$.h("button",{"type":"button","role":"tab","aria-selected":$.g(s,"sRec"),"onClick":$.g(s,"goRec")},"Year-by-year record")," ")," ",($.g(s,"isBio")?[" ",$.h("div",{"class":"md-prose md-coach-prose","role":"tabpanel","aria-label":"Biography"}," ",$.h("p",{},"Dana Whitfield is in their sixth season leading Ashcombe men's basketball. Since arriving in 2021, Whitfield has turned a seventh-place program into a perennial contender, with three conference titles and three NCAA Tournament appearances in the last three seasons.")," ",$.h("blockquote",{},"We want to be the hardest team in the league to score on, and the most fun team to watch.",$.h("cite",{},"— Dana Whitfield"))," ",$.h("h3",{"class":"md-d"},"Building the Ravens")," ",$.h("p",{},"Whitfield's teams are known for pressure defense and pace. The 2025–26 Ravens went 28–5, won the regular-season title with a 16–2 league mark and reached the NCAA Second Round for the first time in program history.")," ",$.h("h3",{"class":"md-d"},"Before Ashcombe")," ",$.h("p",{},"Whitfield spent seven seasons as an assistant at Marlowe State, the last three as associate head coach, and four seasons on staff at Halston State. A four-year letterwinner at Halston State, Whitfield graduated in 2004 with a degree in history.")," ",$.h("h3",{"class":"md-d"},"Player development")," ",$.h("p",{},"Under Whitfield, 11 Ravens have earned All-Conference honors and every senior has graduated. ",$.h("a",{"href":"Player.dc.html"},"Malik Hayes"),", a preseason All-Conference pick, is the latest in a line of guards to flourish in the system.")," ")," "]:null)," ",($.g(s,"isRec")?[" ",$.h("div",{"class":"md-tablebox","role":"tabpanel","aria-label":"Year-by-year record"}," ",$.h("table",{"class":"md-table"}," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col"},"Season"),$.h("th",{"scope":"col"},"Overall"),$.h("th",{"scope":"col"},"Pct."),$.h("th",{"scope":"col"},"Conf."),$.h("th",{"scope":"col","style":"text-align: left"},"Finish"),$.h("th",{"scope":"col","style":"text-align: left"},"Postseason")))," ",$.h("tbody",{}," ",$.each($.g(s,"seasons"),"r",s,function(s){return [$.h("tr",{},$.h("td",{},$.h("b",{},$.g(s,"r.s"))),$.h("td",{"class":"hi"},$.g(s,"r.o")),$.h("td",{},$.g(s,"r.p")),$.h("td",{},$.g(s,"r.c")),$.h("td",{"style":"text-align: left"},$.g(s,"r.f")),$.h("td",{"style":"text-align: left"},$.g(s,"r.post")))];})," ")," ",$.h("tfoot",{},$.h("tr",{},$.h("td",{},"Totals · 6 seasons"),$.h("td",{"class":"hi"},"112–54"),$.h("td",{},".675"),$.h("td",{},"62–30"),$.h("td",{"style":"text-align: left"},"3 titles"),$.h("td",{"style":"text-align: left"},"3 NCAA")))," ")," ")," "]:null)," ")," ",$.h("aside",{"class":"md-stack","data-io":""}," ",$.h("div",{"class":"md-tile md-panel rv"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Coaching career"))," ",$.h("ol",{"class":"md-steps"}," ",$.h("li",{"class":"is-now"},$.h("b",{},"Ashcombe — Head Coach"),$.h("span",{},"2021–present"))," ",$.h("li",{},$.h("b",{},"Marlowe State — Associate Head Coach"),$.h("span",{},"2018–21"))," ",$.h("li",{},$.h("b",{},"Marlowe State — Assistant Coach"),$.h("span",{},"2014–18"))," ",$.h("li",{},$.h("b",{},"Halston State — Assistant Coach"),$.h("span",{},"2010–14"))," ",$.h("li",{},$.h("b",{},"Halston State — Graduate Assistant"),$.h("span",{},"2008–10"))," ")," ")," ",$.h("div",{"class":"md-tile md-panel rv","style":"--d: 1"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Contact"))," ",$.h("ul",{"class":"md-facts"}," ",$.h("li",{},$.h("span",{},"Office"),$.h("b",{},"Harmon Fieldhouse, Suite 210"))," ",$.h("li",{},$.h("span",{},"Email"),$.h("b",{},"[EMAIL]"))," ",$.h("li",{},$.h("span",{},"Phone"),$.h("b",{},"[PHONE]"))," ")," ",$.h("a",{"href":"Staff.dc.html","class":"md-more"},"Full staff directory →")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"bench-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"bench-h"},"The rest of the bench"),$.h("a",{"href":"Roster.dc.html","class":"md-more"},"Full roster →"))," ",$.h("div",{"class":"md-coaches md-coaches3","data-io":""}," ",$.each($.g(s,"staff"),"c",s,function(s){return [" ",$.h("a",{"href":"Coach.dc.html","class":"md-tile md-coach rv","style":$.cat(["--d: ",$.g(s,"c.d")])}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})))," ",$.h("span",{},$.h("b",{},$.g(s,"c.name")),$.h("span",{},$.g(s,"c.role")))," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
