// Generated from Sport.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdSportNav.js';
import './MdStandings.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { t: 0 };
    this.root = null;
    this.setRoot = function (el) { self.root = el; };
    // If a photo fails to load, mark its frame so the designed fallback shows.
    this.imgErr = function (e) { var box = e.currentTarget.parentElement; if (box) box.classList.add('is-broken'); };
  }
  componentDidMount() {
    var root = this.root, me = this;
    if (!root) return;
    this.tick = setInterval(function () { me.setState({ t: Date.now() }); }, 30000);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-io]').forEach(function (el) { el.setAttribute('data-in', ''); });
      return;
    }
    this.io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    this.observeAll();
    root.setAttribute('data-ready', '');
  }
  componentDidUpdate() { this.observeAll(); }
  componentWillUnmount() { if (this.io) this.io.disconnect(); clearInterval(this.tick); }
  observeAll() {
    var io = this.io, root = this.root;
    if (!io || !root) return;
    root.querySelectorAll('[data-io]:not([data-in])').forEach(function (el) { io.observe(el); });
  }
  renderVals() {
    var motion = this.props.motion ?? true;
    var tip = new Date(2026, 11, 9, 19, 0, 0).getTime();
    var left = Math.max(0, tip - Date.now());
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var up = [
      ['RDG', '#1D4ED8', 'at Ridgeway', 'away', 'Sat, Dec 12 · 4:00 PM', 'ESPN+'],
      ['KES', '#BE123C', 'vs. Kessler', 'home', 'Sat, Dec 19 · 2:00 PM', 'Ravens TV'],
      ['WHT', '#4D7C0F', 'vs. Whitcombe', 'neutral', 'Tue, Dec 22 · 6:30 PM', 'Holiday Showcase · NESN'],
      ['MAR', '#A16207', 'at Marlowe State', 'away', 'Sat, Jan 2 · 1:00 PM', 'ESPN+'],
      ['DUN', '#9333EA', 'vs. Dunmore', 'home', 'Wed, Jan 6 · 7:00 PM', 'Ravens TV']
    ];
    var five = [
      [0, 'Malik', 'Hayes', 'G', "6'3\"", 'Jr.'], [3, 'Ezra', 'Collins', 'G', "6'4\"", 'Sr.'], [5, 'Andre', 'Lucas', 'F', "6'7\"", 'Sr.'],
      [10, 'Sam', 'Okoro', 'F', "6'8\"", 'Jr.'], [32, 'Marcus', 'Reed', 'C', "6'11\"", 'Jr.']
    ];
    var news = [
      ['Hayes scores 24 as Ravens pull away from Brookline Tech', 'Recap · Nov 30, 2026', '../../assets/photos/ash-hoops-huddle.jpg'],
      ['Okoro posts third double-double in road win at Halston State', 'Recap · Nov 25, 2026', '../../assets/photos/ash-fans.jpg'],
      ['Pellham preview: Ravens open December with a conference test', 'Preview · Dec 1, 2026', '../../assets/photos/ash-stadium-night.jpg']
    ];
    return {
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      cdD: pad(Math.floor(left / 86400000)),
      cdH: pad(Math.floor(left / 3600000) % 24),
      cdM: pad(Math.floor(left / 60000) % 60),
      upcoming: up.map(function (g, i) {
        return { ab: g[0], col: g[1], opp: g[2], ha: g[3] === 'home' ? 'Home' : (g[3] === 'away' ? 'Away' : 'Neutral'), haCls: 'md-ha ' + g[3], when: g[4], tv: g[5], d: i };
      }),
      five: five.map(function (p, i) { return { n: p[0], first: p[1], last: p[2], pos: p[3], ht: p[4], yr: p[5], d: i }; }),
      news: news.map(function (n, i) { return { title: n[0], meta: n[1], src: n[2], d: i }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("Sport", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.imp("MdSportNav",{"active":"home"})," ",$.h("section",{"class":"md-sec","aria-label":"Next game and latest result"}," ",$.h("div",{"class":"md-wrap md-grid","data-io":""}," ",$.h("div",{"class":"md-tile md-nextgame c7 rv"}," ",$.h("span",{"class":"md-game-top"},$.h("span",{},"Next game · Conference"),$.h("span",{"class":"md-ha home"},"Home"))," ",$.h("div",{"class":"md-vs"},$.h("span",{"class":"md-crest lg ash","aria-hidden":"true"},"ASH"),$.h("em",{},"vs."),$.h("span",{"class":"md-crest lg","style":"background: #0F766E","aria-hidden":"true"},"PEL"))," ",$.h("h2",{"class":"md-d"},"Ravens vs. Pellham")," ",$.h("span",{"class":"md-meta","style":"font-size: 15px"},"Wed, Dec 9 · 7:00 PM · Harmon Fieldhouse · Ravens TV")," ",$.h("div",{"class":"md-clock","aria-label":"Time until tip-off"}," ",$.h("div",{},$.h("b",{},$.g(s,"cdD")),$.h("span",{},"Days"))," ",$.h("div",{},$.h("b",{},$.g(s,"cdH")),$.h("span",{},"Hours"))," ",$.h("div",{},$.h("b",{},$.g(s,"cdM")),$.h("span",{},"Mins"))," ")," ",$.h("div",{"class":"md-acts","style":"margin-top: auto"},$.h("a",{"href":"Tickets.dc.html","class":"md-btn"},"Get tickets"),$.h("a",{"href":"#","class":"md-btn ghost"},"Game preview"))," ")," ",$.h("div",{"class":"md-tile md-result c5 rv","style":"--d: 1"}," ",$.h("span",{"class":"md-game-top"},$.h("span",{},"Latest result · Mon, Nov 30"),$.h("span",{"class":"md-pill"},"Final"))," ",$.h("div",{"class":"md-result-row win"},$.h("span",{"class":"md-crest lg ash","aria-hidden":"true"},"ASH"),$.h("b",{},"Ashcombe"),$.h("strong",{"class":"md-num"},"81"))," ",$.h("div",{"class":"md-result-row"},$.h("span",{"class":"md-crest lg","style":"background: #7C3AED","aria-hidden":"true"},"BRK"),$.h("b",{},"Brookline Tech"),$.h("strong",{"class":"md-num"},"70"))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Malik Hayes"),$.h("span",{},"24 pts · 7 ast · 3-6 3PT")))," ",$.h("a",{"href":"Player.dc.html","class":"md-perf"},$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"}))),$.h("div",{},$.h("b",{},"Sam Okoro"),$.h("span",{},"16 pts · 11 reb")))," ",$.h("div",{"class":"md-links","style":"margin-top: auto"},$.h("a",{"href":"Game.dc.html"},"Box score"),$.h("a",{"href":"Article.dc.html"},"Recap"),$.h("a",{"href":"#"},"Highlights"))," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"upc-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"upc-h"},"On the schedule"),$.h("a",{"href":"Schedule.dc.html","class":"md-more"},"Full schedule →"))," ",$.h("div",{"class":"md-rail","data-io":""}," ",$.each($.g(s,"upcoming"),"g",s,function(s){return [" ",$.h("a",{"href":"#","class":"md-tile md-upc rv","style":$.cat(["--d: ",$.g(s,"g.d")])}," ",$.h("span",{"class":"md-game-top"},$.h("span",{"class":"md-crest","style":$.cat(["background: ",$.g(s,"g.col")]),"aria-hidden":"true"},$.g(s,"g.ab")),$.h("span",{"class":$.g(s,"g.haCls")},$.g(s,"g.ha")))," ",$.h("b",{},$.g(s,"g.opp")),$.h("small",{},$.g(s,"g.when")),$.h("small",{},$.g(s,"g.tv"))," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"num-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"num-h"},"By the numbers"),$.h("a",{"href":"Stats.dc.html","class":"md-more"},"Full stats →"))," ",$.h("div",{"class":"md-statgrid4","data-io":""}," ",$.h("div",{"class":"md-tile md-bigstat rv"},$.h("span",{"class":"md-num"},"76.4"),$.h("span",{},"Points per game"))," ",$.h("div",{"class":"md-tile md-bigstat rv","style":"--d: 1"},$.h("span",{"class":"md-num"},"+10.0"),$.h("span",{},"Scoring margin"))," ",$.h("div",{"class":"md-tile md-bigstat rv","style":"--d: 2"},$.h("span",{"class":"md-num"},"48.9%"),$.h("span",{},"Field goal percentage"))," ",$.h("div",{"class":"md-tile md-bigstat rv","style":"--d: 3"},$.h("span",{"class":"md-num"},"W3"),$.h("span",{},"Current streak"))," ")," ")," ")," ",$.imp("MdStandings",{"context":"hub"})," ",$.h("section",{"class":"md-sec","aria-labelledby":"five-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"five-h"},"Starting five"),$.h("a",{"href":"Roster.dc.html","class":"md-more"},"Full roster →"))," ",$.h("div",{"class":"md-rail md-players","data-io":""}," ",$.each($.g(s,"five"),"p",s,function(s){return [" ",$.h("a",{"href":"Player.dc.html","class":"md-tile md-player rv","style":$.cat(["--d: ",$.g(s,"p.d")])}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})),$.h("i",{},$.g(s,"p.n")))," ",$.h("h3",{"class":"md-d"},$.h("small",{},$.g(s,"p.first")),$.g(s,"p.last"))," ",$.h("span",{"class":"md-chiprow"},$.h("span",{},$.g(s,"p.pos")),$.h("span",{},$.g(s,"p.ht")),$.h("span",{},$.g(s,"p.yr")))," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"mnews-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"mnews-h"},"Men's Basketball news"),$.h("a",{"href":"News.dc.html","class":"md-more"},"All stories →"))," ",$.h("div",{"class":"md-newscards md-swipe","data-io":""}," ",$.each($.g(s,"news"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-ncard rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":$.g(s,"n.src"),"alt":$.g(s,"n.title"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"n.title")))," ",$.h("div",{"class":"md-tbody"},$.h("span",{"class":"md-meta"},$.g(s,"n.meta")),$.h("h3",{},$.g(s,"n.title")))," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
