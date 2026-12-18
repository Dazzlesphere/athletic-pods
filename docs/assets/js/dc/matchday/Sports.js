// Generated from Sports.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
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
    var PH = { track: '../../assets/photos/ash-track.jpg', hurdles: '../../assets/photos/ash-hurdles.jpg', stadium: '../../assets/photos/ash-stadium-night.jpg', huddle: '../../assets/photos/ash-hoops-huddle.jpg', keeper: '../../assets/photos/ash-keeper.jpg', swim: '../../assets/photos/ash-swim-blocks.jpg' };
    var PIC = { Basketball: 'huddle', Soccer: 'keeper', 'Swimming & Diving': 'swim', 'Track & Field': 'track', 'Cross Country': 'hurdles', Football: 'stadium' };
    var S = [
      ['m', 'Baseball', false, 'Season opens Feb 20'],
      ['m', 'Basketball', true, '6–1 · 2–0 conference'],
      ['m', 'Cross Country', false, '3rd at conference championships'],
      ['m', 'Football', true, '9–2 · Conference final Dec 5'],
      ['m', 'Golf', false, 'Spring season opens Mar 6'],
      ['m', 'Soccer', false, '11–5–2 · NCAA first round'],
      ['m', 'Swimming & Diving', true, '3–0 in dual meets'],
      ['m', 'Track & Field', true, 'Indoor season opens Jan 9'],
      ['w', 'Basketball', true, '5–2 · Next: vs. Calder, Dec 5'],
      ['w', 'Cross Country', false, 'Conference champions'],
      ['w', 'Golf', false, 'Spring season opens Mar 6'],
      ['w', 'Lacrosse', false, 'Season opens Feb 14'],
      ['w', 'Soccer', true, '15–3–1 · NCAA Sweet 16'],
      ['w', 'Softball', false, 'Season opens Feb 21'],
      ['w', 'Swimming & Diving', true, '2–1 in dual meets'],
      ['w', 'Tennis', false, 'Spring season opens Feb 7'],
      ['w', 'Track & Field', true, 'Conference champions · Indoor opens Jan 9'],
      ['w', 'Volleyball', true, '22–6 · Conference tournament']
    ];
    var f = s.g;
    var list = S.filter(function (x) { return f === 'all' || x[0] === f; });
    var count = function (k) { return S.filter(function (x) { return k === 'all' || x[0] === k; }).length; };
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      imgErr: this.imgErr,
      inSeason: list.filter(function (x) { return x[2]; }).length,
      filters: [['all', 'All sports'], ['m', "Men's"], ['w', "Women's"]].map(function (x) {
        return { label: x[1], count: count(x[0]), on: f === x[0] ? 'true' : 'false', pick: function () { self.setState({ g: x[0] }); } };
      }),
      sports: list.map(function (x, i) {
        var g = x[0] === 'm' ? "Men's" : "Women's";
        return { g: g, name: x[1], full: g + ' ' + x[1], src: PH[PIC[x[1]]] || '', st: x[2] ? 'In season' : 'Off-season', stCls: x[2] ? 'md-st on' : 'md-st', rec: x[3], d: i % 4 };
      })
    };
  }
}
return Component;
})(DCLogic);
export default define("Sports", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"sports"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"sports-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Sports"))," ",$.h("h1",{"class":"md-d rv","id":"sports-h"},"18 programs. One flock.")," ",$.h("p",{"class":"rv","style":"--d: 1"},"Every Ashcombe varsity team in one place — schedules, rosters, results and news.")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Teams"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("div",{"class":"md-chips","role":"group","aria-label":"Filter sports"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"),$.h("span",{"class":"ct"},$.g(s,"f.count")))];})," ")," ",$.h("div",{"class":"md-push md-legend-in"},$.h("span",{},$.h("i",{"class":"md-dot on","aria-hidden":"true"}),"In season · ",$.g(s,"inSeason")),$.h("span",{},$.h("i",{"class":"md-dot","aria-hidden":"true"}),"Off-season"))," ")," ",$.h("div",{"class":"md-spgrid","data-io":""}," ",$.each($.g(s,"sports"),"sp",s,function(s){return [" ",$.h("a",{"href":"Sport.dc.html","class":"md-tile md-ptile md-spcard rv","style":$.cat(["--d: ",$.g(s,"sp.d")])}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",($.g(s,"sp.src")?[$.h("img",{"class":"md-photo","src":$.g(s,"sp.src"),"alt":"","loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"sp.full"))]:null)," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",$.h("span",{"class":"md-sp-top"},$.h("span",{"class":"md-pill md-glass"},$.g(s,"sp.g")),$.h("span",{"class":$.g(s,"sp.stCls")},$.h("i",{"aria-hidden":"true"}),$.g(s,"sp.st")))," ",$.h("span",{"class":"md-sp-body"}," ",$.h("b",{"class":"md-d"},$.g(s,"sp.name"))," ",$.h("span",{"class":"md-onphoto"},$.g(s,"sp.rec"))," ",$.h("span",{"class":"md-sp-links","aria-hidden":"true"},$.h("span",{},"Schedule"),$.h("span",{},"Roster"),$.h("span",{},"News"))," ")," ")," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
