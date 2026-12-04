// Generated from Sports.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { g: 'all' };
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
    var PH = {"track": "../assets/photos/ash-track.jpg", "hurdles": "../assets/photos/ash-hurdles.jpg", "stadium": "../assets/photos/ash-stadium-night.jpg", "huddle": "../assets/photos/ash-hoops-huddle.jpg", "keeper": "../assets/photos/ash-keeper.jpg", "swim": "../assets/photos/ash-swim-blocks.jpg", "backstroke": "../assets/photos/ash-swim-backstroke.jpg", "fans": "../assets/photos/ash-fans.jpg", "broken": "./photos/missing-photo.jpg"};
    var PIC = { Basketball: 'huddle', Soccer: 'keeper', 'Swimming & Diving': 'swim', 'Track & Field': 'track', 'Cross Country': 'hurdles', Football: 'stadium' };
    var S = [
      ['m', 'Baseball', 'p-field', false, 'Season opens Feb 20'],
      ['m', 'Basketball', 'p-court', true, '6–1 · 2–0 conference'],
      ['m', 'Cross Country', 'p-track', false, '3rd at conference championships'],
      ['m', 'Football', 'p-field', true, '9–2 · Conference final Dec 5'],
      ['m', 'Golf', 'p-pitch', false, 'Spring season opens Mar 6'],
      ['m', 'Soccer', 'p-pitch', false, '11–5–2 · NCAA first round'],
      ['m', 'Swimming & Diving', 'p-pool', true, '3–0 in dual meets'],
      ['m', 'Track & Field', 'p-track', true, 'Indoor season opens Jan 9'],
      ['w', 'Basketball', 'p-court', true, '5–2 · Next: vs. Calder, Dec 5'],
      ['w', 'Cross Country', 'p-track', false, 'Conference champions'],
      ['w', 'Golf', 'p-pitch', false, 'Spring season opens Mar 6'],
      ['w', 'Lacrosse', 'p-pitch', false, 'Season opens Feb 14'],
      ['w', 'Soccer', 'p-pitch', true, '15–3–1 · NCAA Sweet 16'],
      ['w', 'Softball', 'p-field', false, 'Season opens Feb 21'],
      ['w', 'Swimming & Diving', 'p-pool', true, '2–1 in dual meets'],
      ['w', 'Tennis', 'p-court', false, 'Spring season opens Feb 7'],
      ['w', 'Track & Field', 'p-track', true, 'Conference champions · Indoor opens Jan 9'],
      ['w', 'Volleyball', 'p-court', true, '22–6 · Conference tournament']
    ];
    var f = s.g;
    var list = S.filter(function (x) { return f === 'all' || x[0] === f; });
    var count = function (k) { return S.filter(function (x) { return k === 'all' || x[0] === k; }).length; };
    return {
      setRoot: this.setRoot,
      filters: [['all', 'All sports'], ['m', "Men's"], ['w', "Women's"]].map(function (x) {
        return { label: x[1], count: count(x[0]), on: f === x[0], cls: f === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ g: x[0] }); } };
      }),
      sports: list.map(function (x, i) {
        return { g: x[0] === 'm' ? "Men's" : "Women's", name: x[1], pat: x[2], src: PH[PIC[x[1]]] || '', st: x[3] ? 'In season' : 'Off-season', stCls: x[3] ? 'sp-st' : 'sp-st off', rec: x[4], d: i % 4 };
      })
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Sports", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"sports"}))," ",$.h("section",{"class":"pg-hero"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap","data-io":""}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("span",{},"Sports"))," ",$.h("h1",{"class":"pg-title display rv-up"},$.h("span",{},"18 programs. One flock."))," ",$.h("p",{"class":"pg-lede rv","style":"--d: 1"},"Every Ashcombe varsity team in one place — schedules, rosters, results and news.")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"h-row"}," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter sports"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label")," ",$.h("span",{"style":"opacity: .6"},$.g(s,"f.count")))];})," ")," ",$.h("div",{"class":"legend","style":"margin-top: 0"},$.h("span",{},$.h("span",{"class":"sp-st","style":"color: var(--l-ink)"},$.h("i",{}),"In season")),$.h("span",{},$.h("span",{"class":"sp-st off","style":"color: var(--mute-d)"},$.h("i",{}),"Off-season")))," ")," ",$.h("div",{"class":"sp-grid","data-io":""}," ",$.each($.g(s,"sports"),"sp",s,function(s){return [" ",$.h("a",{"href":"Sport.dc.html","class":"sp-card rv","style":$.cat(["--d: ",$.g(s,"sp.d")])}," ",$.h("div",{"class":$.cat(["art-p ",$.g(s,"sp.pat")])}),($.g(s,"sp.src")?[$.h("img",{"class":"photo","src":$.g(s,"sp.src"),"alt":"","loading":"lazy","onError":$.g(s,"imgErr")})]:null)," ",$.h("div",{"class":"sp-top"},$.h("span",{"class":"sp-g"},$.g(s,"sp.g")),$.h("span",{"class":$.g(s,"sp.stCls")},$.h("i",{}),$.g(s,"sp.st")))," ",$.h("div",{"class":"sp-body"}," ",$.h("span",{"class":"sp-name"},$.g(s,"sp.name"))," ",$.h("span",{"class":"sp-rec"},$.g(s,"sp.rec"))," ",$.h("span",{"class":"sp-links"},$.h("span",{},"Schedule"),$.h("span",{},"Roster"),$.h("span",{},"News"))," ")," ")," "];})," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
