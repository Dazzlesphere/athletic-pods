// Generated from Facilities.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { f: 0 };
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
    var PH = { hurdles: '../../assets/photos/ash-hurdles.jpg', stadium: '../../assets/photos/ash-stadium-night.jpg', huddle: '../../assets/photos/ash-hoops-huddle.jpg', keeper: '../../assets/photos/ash-keeper.jpg', swim: '../../assets/photos/ash-swim-blocks.jpg' };
    var F = [
      { name: 'Harmon Fieldhouse', kind: 'Basketball & volleyball arena', cap: '4,200', opened: '1968', reno: '2026', teams: ["Men's Basketball", "Women's Basketball", 'Volleyball'],
        about: 'The heart of Ravens athletics, reopening this winter after a two-year renovation that brought fans closer to the floor and added a wraparound student section.',
        amen: ['Center-hung videoboard', 'Courtside club seating', 'The Nest student section', 'Accessible seating on every level', 'Practice gym and film room', 'Hall of Fame concourse'], park: 'Lots B and C', gates: '60 min before tip-off', x: '52%', y: '40%', ph: 'huddle' },
      { name: 'Ravens Stadium', kind: 'Football & lacrosse stadium', cap: '12,500', opened: '1952', reno: '2019', teams: ['Football', "Women's Lacrosse"],
        about: 'A horseshoe stadium with a synthetic field, lights for night games and a west-side club level added in 2019.',
        amen: ['Synthetic turf field', 'LED field lighting', 'West-side club level', 'Family zone and kids area', 'Video scoreboard', 'Team store'], park: 'Lots A and D', gates: '90 min before kickoff', x: '22%', y: '22%', ph: 'stadium' },
      { name: 'Ravens Indoor Track Center', kind: 'Indoor track & field', cap: '1,800', opened: '2014', reno: '—', teams: ["Men's Track & Field", "Women's Track & Field"],
        about: 'A 200-meter hydraulically banked track that will host the 2027 Conference Indoor Championships.',
        amen: ['200m banked track', 'Eight-lane straightaway', 'Jumps and throws areas', 'Fully automatic timing', 'Warm-up track', 'Spectator balcony'], park: 'Lot E', gates: '60 min before first event', x: '76%', y: '62%', ph: 'hurdles' },
      { name: 'Linden Aquatic Center', kind: 'Swimming & diving', cap: '900', opened: '2009', reno: '2022', teams: ["Men's Swimming & Diving", "Women's Swimming & Diving"],
        about: 'An eight-lane, 50-meter pool with a separate diving well and seating along the full length of the deck.',
        amen: ['50m eight-lane pool', 'Diving well with 1m and 3m boards', 'Underwater cameras', 'Deck-level seating', 'Recovery room', 'Video board'], park: 'Lot C', gates: '45 min before first event', x: '44%', y: '74%', ph: 'swim' },
      { name: 'Northfield Soccer Complex', kind: 'Soccer', cap: '2,000', opened: '2016', reno: '—', teams: ["Men's Soccer", "Women's Soccer"],
        about: 'A natural-grass match pitch with a covered grandstand and a lighted practice field next door.',
        amen: ['Natural grass pitch', 'Covered grandstand', 'Lighted practice field', 'Press box', 'Concessions', 'Berm seating'], park: 'Lot F', gates: '60 min before kickoff', x: '14%', y: '66%', ph: 'keeper' },
      { name: 'Ashcombe Ballpark', kind: 'Baseball & softball', cap: '1,500', opened: '2011', reno: '2024', teams: ['Baseball', 'Softball'],
        about: 'Side-by-side diamonds sharing a central concourse, clubhouse and indoor batting cages.',
        amen: ['Twin diamonds', 'Shared concourse', 'Indoor batting cages', 'Bullpens on both fields', 'Picnic terrace', 'Video scoreboard'], park: 'Lot G', gates: '60 min before first pitch', x: '84%', y: '24%' }
    ];
    var sel = F[s.f];
    return {
      setRoot: this.setRoot,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      imgErr: this.imgErr,
      facs: F.map(function (f, i) {
        var on = s.f === i;
        return Object.assign({}, f, { n: i + 1, on: on, onS: on ? 'true' : 'false', tabId: 'md-vtab-' + (i + 1), src: PH[f.ph] || '', noPhoto: !PH[f.ph],
          teamsCount: f.teams.length + (f.teams.length === 1 ? ' team' : ' teams'),
          pick: function () { self.setState({ f: i }); } });
      }),
      selN: s.f + 1, selName: sel.name, selPark: sel.park, selGates: sel.gates
    };
  }
}
return Component;
})(DCLogic);
export default define("Facilities", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"facilities"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"fac-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Facilities"))," ",$.h("h1",{"class":"md-d rv","id":"fac-h"},"Where Ravens play")," ",$.h("p",{"class":"rv","style":"--d: 1"},"Six venues on one campus, from the newly renovated Harmon Fieldhouse to the banked indoor track.")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Venues"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-rail md-venues","role":"tablist","aria-label":"Facilities"}," ",$.each($.g(s,"facs"),"f",s,function(s){return [" ",$.h("button",{"type":"button","role":"tab","class":"md-tile md-vtab","id":$.g(s,"f.tabId"),"aria-selected":$.g(s,"f.onS"),"aria-controls":"md-venue","onClick":$.g(s,"f.pick")}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),($.g(s,"f.src")?[$.h("img",{"class":"md-photo","src":$.g(s,"f.src"),"alt":"","loading":"lazy","onError":$.g(s,"imgErr")})]:null),$.h("span",{"class":"md-vnum md-num","aria-hidden":"true"},$.g(s,"f.n")))," ",$.h("span",{"class":"md-vtab-t"},$.h("b",{},$.g(s,"f.name")),$.h("small",{},$.g(s,"f.kind")))," ")," "];})," ")," ",$.each($.g(s,"facs"),"f",s,function(s){return [" ",($.g(s,"f.on")?[" ",$.h("article",{"class":"md-tile md-venue","id":"md-venue","role":"tabpanel","aria-labelledby":$.g(s,"f.tabId")}," ",$.h("div",{"class":"md-venue-hero"}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",($.g(s,"f.src")?[$.h("img",{"class":"md-photo","src":$.g(s,"f.src"),"alt":$.g(s,"f.name"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"f.name"))]:null)," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",($.g(s,"f.noPhoto")?[$.h("span",{"class":"md-pill md-glass md-soon"},"Photo coming soon")]:null)," ",$.h("div",{"class":"md-pbody"}," ",$.h("span",{"class":"md-pill md-glass"},$.g(s,"f.kind"))," ",$.h("h2",{"class":"md-d md-venue-name"},$.g(s,"f.name"))," ")," ")," ",$.h("div",{"class":"md-venue-in"}," ",$.h("div",{"class":"md-facts4"}," ",$.h("div",{},$.h("span",{},"Capacity"),$.h("b",{},$.g(s,"f.cap")))," ",$.h("div",{},$.h("span",{},"Opened"),$.h("b",{},$.g(s,"f.opened")))," ",$.h("div",{},$.h("span",{},"Renovated"),$.h("b",{},$.g(s,"f.reno")))," ",$.h("div",{},$.h("span",{},"Home of"),$.h("b",{},$.g(s,"f.teamsCount")))," ")," ",$.h("div",{"class":"md-venue-body"}," ",$.h("div",{}," ",$.h("p",{"class":"md-venue-about"},$.g(s,"f.about"))," ",$.h("ul",{"class":"md-amen"}," ",$.each($.g(s,"f.amen"),"a",s,function(s){return [$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.g(s,"a"))];})," ")," ")," ",$.h("div",{"class":"md-venue-side"}," ",$.h("h3",{},"Home of")," ",$.h("div",{"class":"md-chiprow"},$.each($.g(s,"f.teams"),"t",s,function(s){return [$.h("span",{},$.g(s,"t"))];}))," ",$.h("div",{"class":"md-acts"},$.h("a",{"href":"#","class":"md-btn"},"Virtual tour ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))),$.h("a",{"href":"Tickets.dc.html","class":"md-btn ghost"},"Events & tickets"))," ")," ")," ")," ")," "]:null)," "];})," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"map-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"map-h"},"Campus map & parking"))," ",$.h("div",{"class":"md-tile md-campus","data-io":""}," ",$.h("div",{"class":"md-campus-info rv"}," ",$.h("span",{"class":"md-ath-sport"},"Venue ",$.g(s,"selN")," of 6")," ",$.h("h3",{"class":"md-d md-h3"},$.g(s,"selName"))," ",$.h("ul",{"class":"md-facts"}," ",$.h("li",{},$.h("span",{},"Address"),$.h("b",{},"[ADDRESS]"))," ",$.h("li",{},$.h("span",{},"Parking"),$.h("b",{},$.g(s,"selPark")))," ",$.h("li",{},$.h("span",{},"Gates open"),$.h("b",{},$.g(s,"selGates")))," ",$.h("li",{},$.h("span",{},"Accessible drop-off"),$.h("b",{},"Main entrance"))," ")," ",$.h("div",{"class":"md-acts"},$.h("a",{"href":"#","class":"md-btn"},"Get directions ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))),$.h("a",{"href":"#","class":"md-btn ghost"},"Parking map (PDF)"))," ")," ",$.h("div",{"class":"md-campus-map rv","style":"--d: 1"}," ",$.h("span",{"class":"md-road","style":"left: 0; right: 0; top: 48%; height: 18px"})," ",$.h("span",{"class":"md-road","style":"top: 0; bottom: 0; left: 38%; width: 18px"})," ",$.h("span",{"class":"md-road","style":"top: 0; bottom: 0; left: 72%; width: 12px"})," ",$.h("span",{"class":"md-road","style":"left: 38%; right: 0; top: 18%; height: 10px"})," ",$.each($.g(s,"facs"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-pin","style":$.cat(["left: ",$.g(s,"f.x"),"; top: ",$.g(s,"f.y")]),"aria-pressed":$.g(s,"f.onS"),"onClick":$.g(s,"f.pick"),"aria-label":$.g(s,"f.name")},$.g(s,"f.n"))];})," ")," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
