// Generated from Facilities.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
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
    var F = [
      { name: 'Harmon Fieldhouse', kind: 'Basketball & volleyball arena', pat: 'p-court', cap: '4,200', opened: '1968', reno: '2026', teams: ["Men's Basketball", "Women's Basketball", 'Volleyball'],
        about: 'The heart of Ravens athletics, reopening this winter after a two-year renovation that brought fans closer to the floor and added a wraparound student section.',
        amen: ['Center-hung videoboard', 'Courtside club seating', 'The Nest student section', 'Accessible seating on every level', 'Practice gym and film room', 'Hall of Fame concourse'], park: 'Lots B and C', gates: '60 min before tip-off', x: '52%', y: '40%', ph: 'huddle' },
      { name: 'Ravens Stadium', kind: 'Football & lacrosse stadium', pat: 'p-field', cap: '12,500', opened: '1952', reno: '2019', teams: ['Football', "Women's Lacrosse"],
        about: 'A horseshoe stadium with a synthetic field, lights for night games and a west-side club level added in 2019.',
        amen: ['Synthetic turf field', 'LED field lighting', 'West-side club level', 'Family zone and kids area', 'Video scoreboard', 'Team store'], park: 'Lots A and D', gates: '90 min before kickoff', x: '22%', y: '22%', ph: 'stadium' },
      { name: 'Ravens Indoor Track Center', kind: 'Indoor track & field', pat: 'p-track', cap: '1,800', opened: '2014', reno: '—', teams: ["Men's Track & Field", "Women's Track & Field"],
        about: 'A 200-meter hydraulically banked track that will host the 2027 Conference Indoor Championships.',
        amen: ['200m banked track', 'Eight-lane straightaway', 'Jumps and throws areas', 'Fully automatic timing', 'Warm-up track', 'Spectator balcony'], park: 'Lot E', gates: '60 min before first event', x: '76%', y: '62%', ph: 'hurdles' },
      { name: 'Linden Aquatic Center', kind: 'Swimming & diving', pat: 'p-pool', cap: '900', opened: '2009', reno: '2022', teams: ["Men's Swimming & Diving", "Women's Swimming & Diving"],
        about: 'An eight-lane, 50-meter pool with a separate diving well and seating along the full length of the deck.',
        amen: ['50m eight-lane pool', 'Diving well with 1m and 3m boards', 'Underwater cameras', 'Deck-level seating', 'Recovery room', 'Video board'], park: 'Lot C', gates: '45 min before first event', x: '44%', y: '74%', ph: 'swim' },
      { name: 'Northfield Soccer Complex', kind: 'Soccer', pat: 'p-pitch', cap: '2,000', opened: '2016', reno: '—', teams: ["Men's Soccer", "Women's Soccer"],
        about: 'A natural-grass match pitch with a covered grandstand and a lighted practice field next door.',
        amen: ['Natural grass pitch', 'Covered grandstand', 'Lighted practice field', 'Press box', 'Concessions', 'Berm seating'], park: 'Lot F', gates: '60 min before kickoff', x: '14%', y: '66%', ph: 'keeper' },
      { name: 'Ashcombe Ballpark', kind: 'Baseball & softball', pat: 'p-lights', cap: '1,500', opened: '2011', reno: '2024', teams: ['Baseball', 'Softball'],
        about: 'Side-by-side diamonds sharing a central concourse, clubhouse and indoor batting cages.',
        amen: ['Twin diamonds', 'Shared concourse', 'Indoor batting cages', 'Bullpens on both fields', 'Picnic terrace', 'Video scoreboard'], park: 'Lot G', gates: '60 min before first pitch', x: '84%', y: '24%' }
    ];
    var sel = F[s.f];
    return {
      setRoot: this.setRoot,
      facs: F.map(function (f, i) {
        var on = s.f === i;
        return Object.assign({}, f, { n: i + 1, on: on, src: PH[f.ph] || '', noPhoto: !PH[f.ph], teamsCount: f.teams.length + (f.teams.length === 1 ? ' team' : ' teams'),
          itemCls: on ? 'fac-item is-on' : 'fac-item', pinCls: on ? 'map-pin is-on' : 'map-pin',
          pick: function () { self.setState({ f: i }); } });
      }),
      selName: sel.name, selPark: sel.park, selGates: sel.gates
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Facilities", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"dept"}))," ",$.h("section",{"class":"pg-hero"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap","data-io":""}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("a",{"href":"Staff.dc.html"},"Department"),$.h("i",{},"/"),$.h("span",{},"Facilities"))," ",$.h("h1",{"class":"pg-title display rv-up"},$.h("span",{},"Where Ravens play"))," ",$.h("p",{"class":"pg-lede rv","style":"--d: 1"},"Six venues on one campus, from the newly renovated Harmon Fieldhouse to the banked indoor track.")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("section",{"class":"fac"}," ",$.h("div",{"class":"fac-list","role":"tablist","aria-label":"Facilities"}," ",$.each($.g(s,"facs"),"f",s,function(s){return [" ",$.h("button",{"role":"tab","class":$.g(s,"f.itemCls"),"aria-selected":$.g(s,"f.on"),"onClick":$.g(s,"f.pick")},$.h("span",{"class":"fac-thumb"},$.h("span",{"class":$.cat(["art-p ",$.g(s,"f.pat")])}),($.g(s,"f.src")?[$.h("img",{"class":"photo","src":$.g(s,"f.src"),"alt":"","loading":"lazy","onError":$.g(s,"imgErr")})]:null)),$.h("span",{},$.h("b",{},$.g(s,"f.name")),$.h("small",{},$.g(s,"f.kind"))))," "];})," ")," ",$.h("div",{}," ",$.each($.g(s,"facs"),"f",s,function(s){return [" ",($.g(s,"f.on")?[" ",$.h("article",{"class":"box fac-detail view-in","role":"tabpanel"}," ",$.h("div",{"class":"fac-hero"},$.h("div",{"class":$.cat(["art-p ",$.g(s,"f.pat")])}),($.g(s,"f.src")?[$.h("img",{"class":"photo","src":$.g(s,"f.src"),"alt":$.g(s,"f.name"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"img-fail"},$.h("svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2"}),$.h("path",{"d":"M3 16l5-5 4 4 3-3 6 6"}),$.h("path",{"d":"M3 3l18 18"})),$.h("b",{},"Image unavailable"),$.h("small",{},$.g(s,"f.name")))]:null),($.g(s,"f.noPhoto")?[$.h("span",{"class":"ph","style":"top: 14px; bottom: auto; z-index: 2"},$.h("svg",{"width":"12","height":"12","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","aria-hidden":"true"},$.h("path",{"d":"M4 7h3l2-3h6l2 3h3v13H4z"}),$.h("circle",{"cx":"12","cy":"13","r":"4"})),"Photo coming soon")]:null)," ",$.h("div",{"class":"fac-hero-txt"},$.h("span",{"class":"eyebrow"},$.g(s,"f.kind")),$.h("h2",{},$.g(s,"f.name"))))," ",$.h("div",{"class":"fac-facts"},$.h("div",{},$.h("span",{},"Capacity"),$.h("b",{},$.g(s,"f.cap"))),$.h("div",{},$.h("span",{},"Opened"),$.h("b",{},$.g(s,"f.opened"))),$.h("div",{},$.h("span",{},"Renovated"),$.h("b",{},$.g(s,"f.reno"))),$.h("div",{},$.h("span",{},"Home of"),$.h("b",{},$.g(s,"f.teamsCount"))))," ",$.h("div",{"class":"fac-body"}," ",$.h("div",{}," ",$.h("p",{},$.g(s,"f.about"))," ",$.h("ul",{"class":"amen"},$.each($.g(s,"f.amen"),"a",s,function(s){return [$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.g(s,"a"))];}))," ")," ",$.h("div",{}," ",$.h("span",{"class":"lbl"},"Home of")," ",$.h("div",{"class":"hosts"},$.each($.g(s,"f.teams"),"t",s,function(s){return [$.h("span",{},$.g(s,"t"))];}))," ",$.h("div",{"style":"display: flex; flex-direction: column; gap: 10px; margin-top: 22px"},$.h("a",{"href":"#","class":"btn-dark"},"Virtual tour ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))),$.h("a",{"href":"Tickets.dc.html","class":"btn-line"},"Events & tickets"))," ")," ")," ")," "]:null)," "];})," ")," ")," ",$.h("section",{"class":"pg-sec","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Getting here"),$.h("h2",{"class":"h2"},"Campus map & parking")))," ",$.h("div",{"class":"box map-box rv"}," ",$.h("div",{"class":"box-pad","style":"display: flex; flex-direction: column; gap: 14px"}," ",$.h("h3",{"style":"margin: 0; font: 800 28px/1 var(--f-display); text-transform: uppercase"},$.g(s,"selName"))," ",$.h("ul",{"class":"side-list","style":"padding: 0"}," ",$.h("li",{},$.h("span",{},"Address"),$.h("b",{},"[ADDRESS]"))," ",$.h("li",{},$.h("span",{},"Parking"),$.h("b",{},$.g(s,"selPark")))," ",$.h("li",{},$.h("span",{},"Gates open"),$.h("b",{},$.g(s,"selGates")))," ",$.h("li",{},$.h("span",{},"Accessible drop-off"),$.h("b",{},"Main entrance"))," ")," ",$.h("div",{"style":"display: flex; gap: 10px; flex-wrap: wrap"},$.h("a",{"href":"#","class":"btn-dark"},"Get directions ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))),$.h("a",{"href":"#","class":"btn-line"},"Parking map (PDF)"))," ")," ",$.h("div",{"class":"map-art"}," ",$.h("span",{"class":"road","style":"left: 0; right: 0; top: 48%; height: 18px"})," ",$.h("span",{"class":"road","style":"top: 0; bottom: 0; left: 38%; width: 18px"})," ",$.h("span",{"class":"road","style":"top: 0; bottom: 0; left: 72%; width: 12px"})," ",$.h("span",{"class":"road","style":"left: 38%; right: 0; top: 18%; height: 10px"})," ",$.each($.g(s,"facs"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.pinCls"),"style":$.cat(["left: ",$.g(s,"f.x"),"; top: ",$.g(s,"f.y"),"; border: 0; cursor: pointer"]),"onClick":$.g(s,"f.pick"),"aria-label":$.g(s,"f.name")},$.h("span",{},$.g(s,"f.n")))];})," ")," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
