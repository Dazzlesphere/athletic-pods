// Generated from Article.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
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
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    root.querySelectorAll('[data-io]').forEach(function (el) { this.io.observe(el); }, this);
    root.setAttribute('data-ready', '');
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); }
  renderVals() {
    var motion = this.props.motion ?? true;
    var rel = [
      ["Men's Basketball", 'Okoro posts third double-double in road win at Halston State', 'Nov 25, 2026', '../../assets/photos/ash-fans.jpg'],
      ["Men's Basketball", 'Hayes named Conference Player of the Week', 'Nov 23, 2026', '../../assets/photos/ash-stadium-night.jpg'],
      ['Department', 'Harmon Fieldhouse renovation enters its final phase', 'Nov 24, 2026', '../../assets/photos/ash-hoops-huddle.jpg']
    ];
    return {
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      related: rel.map(function (r, i) { return { sport: r[0], title: r[1], date: r[2], src: r[3], d: i }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("Article", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"news"})," ",$.h("article",{}," ",$.h("header",{"class":"md-phead"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("div",{"class":"md-article-head"}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"News.dc.html"},"News"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"))," ",$.h("h1",{"class":"md-d rv"},"Hayes scores 24 as Ravens pull away from Brookline Tech")," ",$.h("p",{"class":"rv","style":"--d: 1"},"A 14–2 run early in the second half broke open a close game, and Ashcombe moved to 2–0 in conference play.")," ",$.h("div",{"class":"md-byline rv","style":"--d: 2"}," ",$.h("div",{"class":"md-author"},$.h("span",{"class":"md-initials","aria-hidden":"true"},"JO"),$.h("div",{},$.h("b",{},"Jamie Ortega"),$.h("span",{},"Ashcombe Athletics Communications · Nov 30, 2026 · 4 min read")))," ",$.h("div",{"class":"md-share"}," ",$.h("a",{"href":"#","class":"md-icon","aria-label":"Share on X"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M4 4l16 16M20 4L4 20"})))," ",$.h("a",{"href":"#","class":"md-icon","aria-label":"Share on Facebook"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M15 4h-2a4 4 0 0 0-4 4v3H7v3h2v7h3v-7h3l1-3h-4V8a1 1 0 0 1 1-1h2z"})))," ",$.h("a",{"href":"#","class":"md-icon","aria-label":"Email this story"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"5","width":"18","height":"14","rx":"2"}),$.h("path",{"d":"M3 7l9 6 9-6"})))," ",$.h("button",{"type":"button","class":"md-icon","aria-label":"Copy link"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"})))," ")," ")," ")," ")," ")," ",$.h("div",{"class":"md-sec"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("figure",{"class":"md-figure rv"}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":"../../assets/photos/ash-hoops-huddle.jpg","alt":"Ashcombe players gather in a timeout at Harmon Fieldhouse","loading":"eager","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Ashcombe players gather in a timeout at Harmon Fieldhouse"))," ",$.h("figcaption",{},"The Ravens regroup during a second-half timeout at Harmon Fieldhouse. Photo: Pexels (sample image)")," ")," ")," ",$.h("div",{"class":"md-wrap md-main-aside","style":"margin-top: 40px"}," ",$.h("div",{"class":"md-prose"}," ",$.h("p",{},"Malik Hayes scored 24 points and handed out seven assists, and Ashcombe used a 14–2 run early in the second half to beat Brookline Tech 81–70 on Monday night at Harmon Fieldhouse.")," ",$.h("p",{},"Sam Okoro added 16 points and 11 rebounds for his third double-double of the season. Marcus Reed blocked three shots, and the Ravens held Brookline Tech to 44 percent shooting.")," ",$.h("div",{"class":"md-tile md-inline-score"}," ",$.h("div",{"class":"md-result-row win"},$.h("span",{"class":"md-crest lg ash","aria-hidden":"true"},"ASH"),$.h("b",{},"Ashcombe"),$.h("strong",{"class":"md-num"},"81"))," ",$.h("div",{"class":"md-result-row"},$.h("span",{"class":"md-crest lg","style":"background: #7C3AED","aria-hidden":"true"},"BRK"),$.h("b",{},"Brookline Tech"),$.h("strong",{"class":"md-num"},"70"))," ",$.h("div",{"class":"md-links"},$.h("a",{"href":"Game.dc.html"},"Full box score"),$.h("a",{"href":"#"},"Photo gallery"),$.h("a",{"href":"#"},"Highlights"))," ")," ",$.h("h3",{"class":"md-d"},"The turning point")," ",$.h("p",{},"Leading 37–35 at the half, Ashcombe opened the second period with back-to-back threes from Hayes and Ezra Collins. Reed's block on Darius Mercer led to a Hayes layup in transition, and Andre Lucas capped the run with a corner three to make it 54–39 with 13:20 left.")," ",$.h("blockquote",{},"We got stops, and stops turned into easy baskets. That's who we want to be.",$.h("cite",{},"— Head coach Dana Whitfield"))," ",$.h("p",{},"Brookline Tech cut the lead to nine with three minutes to play, but Hayes went 5 for 5 from the free-throw line down the stretch to close it out.")," ",$.h("h3",{"class":"md-d"},"Up next")," ",$.h("p",{},"The Ravens return home on Wednesday, Dec. 9 to host Pellham at 7:00 PM. The game will stream on Ravens TV.")," ",$.h("nav",{"class":"md-tags","aria-label":"Topics"},$.h("a",{"href":"Sport.dc.html"},"Men's Basketball"),$.h("a",{"href":"Player.dc.html"},"Malik Hayes"),$.h("a",{"href":"Player.dc.html"},"Sam Okoro"),$.h("a",{"href":"Schedule.dc.html"},"2026–27 season"))," ")," ",$.h("aside",{"class":"md-stack"}," ",$.h("div",{"class":"md-tile md-panel"}," ",$.h("div",{"class":"md-panel-head"},$.h("h3",{"class":"md-d"},"Top performers"))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Malik Hayes"),$.h("span",{},"24 pts · 7 ast")))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Sam Okoro"),$.h("span",{},"16 pts · 11 reb")))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Marcus Reed"),$.h("span",{},"12 pts · 9 reb · 3 blk")))," ")," ",$.h("a",{"href":"Tickets.dc.html","class":"md-tile md-acc md-panel"}," ",$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Next home game")," ",$.h("b",{"class":"md-d","style":"font-size: calc(26px * var(--display-k))"},"vs. Pellham")," ",$.h("span",{},"Wed, Dec 9 · 7:00 PM · Harmon Fieldhouse")," ",$.h("span",{"class":"md-btn","style":"background: var(--on-accent); color: var(--accent)"},"Get tickets")," ")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"rel-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"rel-h"},"Related stories"),$.h("a",{"href":"News.dc.html","class":"md-more"},"All news →"))," ",$.h("div",{"class":"md-newscards md-swipe","data-io":""}," ",$.each($.g(s,"related"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-ncard rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":$.g(s,"n.src"),"alt":$.g(s,"n.title"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"n.title")),$.h("span",{"class":"md-pill md-tag"},$.g(s,"n.sport")))," ",$.h("div",{"class":"md-tbody"},$.h("span",{"class":"md-meta"},$.g(s,"n.date")),$.h("h3",{},$.g(s,"n.title")))," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
