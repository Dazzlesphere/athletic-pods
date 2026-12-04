// Generated from Tickets.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { f: 'all', zone: 'court', faq: 0 };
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
    var G = [
      ['wbb', "W. Basketball", 'Calder University', 'CAL', '#B45309', 'Sat, Dec 5 · 2:00 PM', 'Harmon Fieldhouse', false],
      ['mbb', "M. Basketball", 'Pellham', 'PEL', '#0F766E', 'Wed, Dec 9 · 7:00 PM', 'Harmon Fieldhouse', false],
      ['vb', 'Volleyball', 'Dunmore', 'DUN', '#9333EA', 'Fri, Dec 11 · 6:00 PM', 'Harmon Fieldhouse', false],
      ['mbb', "M. Basketball", 'Kessler', 'KES', '#BE123C', 'Sat, Dec 19 · 2:00 PM', 'Harmon Fieldhouse', false],
      ['wbb', "W. Basketball", 'Ridgeway', 'RDG', '#1D4ED8', 'Sun, Dec 20 · 1:00 PM', 'Harmon Fieldhouse', false],
      ['mbb', "M. Basketball", 'Halston State', 'HSU', '#2563EB', 'Sat, Jan 9 · 7:00 PM · Rivalry Night', 'Harmon Fieldhouse', true]
    ];
    var f = s.f;
    var Z = {
      court: ['Courtside', '#5B4636', 'From [PRICE]', 'Floor-level seats along both sidelines, closest to the benches.'],
      lower: ['Lower baseline', '#8B93A1', 'From [PRICE]', 'Behind each basket, ten rows deep — great sightlines for set plays.'],
      upper: ['Upper bowl', '#B9B1A3', 'From [PRICE]', 'Full view of the court from the upper concourse, closest to concessions.'],
      student: ['Student section', '#12161C', 'Free with ID', 'The Nest: standing room behind the east basket, reserved for students.']
    };
    var col = function (k) { return s.zone === k ? 'var(--accent)' : Z[k][1]; };
    var pick = function (k) { return function () { self.setState({ zone: k }); }; };
    var FAQ = [
      ['Are tickets mobile only?', 'Yes. All tickets are delivered to your phone and scanned at the gate. You can add them to Apple Wallet or Google Wallet, or show them in the Ravens app.'],
      ['Can I transfer or resell my tickets?', 'Season ticket holders can transfer seats to friends for free or resell them through the official Ravens ticket exchange.'],
      ['What is the bag policy?', 'Clear bags up to 12 × 6 × 12 inches and small clutches are allowed. Bags are not permitted in the student section.'],
      ['Is there accessible seating?', 'Accessible seating is available in every zone at the same price as nearby seats. Choose it at checkout or call the ticket office.'],
      ['When do doors open?', 'Doors open 60 minutes before tip-off for basketball and volleyball, and 90 minutes before kickoff at Ravens Stadium.']
    ];
    return {
      setRoot: this.setRoot,
      filters: [['all', 'All'], ['mbb', "Men's Basketball"], ['wbb', "Women's Basketball"], ['vb', 'Volleyball']].map(function (x) {
        return { label: x[1], on: f === x[0], cls: f === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ f: x[0] }); } };
      }),
      games: G.filter(function (g) { return f === 'all' || g[0] === f; }).map(function (g, i) {
        return { sport: g[1], opp: g[2], ab: g[3], col: g[4], when: g[5], venue: g[6], avail: g[7] ? 'Few left' : 'Good availability', availCls: g[7] ? 'avail low' : 'avail', d: i % 3 };
      }),
      cCourt: col('court'), cLower: col('lower'), cUpper: col('upper'), cStudent: col('student'),
      pCourt: pick('court'), pLower: pick('lower'), pUpper: pick('upper'), pStudent: pick('student'),
      zones: ['court', 'lower', 'upper', 'student'].map(function (k) {
        return { name: Z[k][0], col: Z[k][1], price: Z[k][2], on: s.zone === k, cls: s.zone === k ? 'zone is-on' : 'zone', pick: pick(k) };
      }),
      zoneNote: Z[s.zone][3],
      faq: FAQ.map(function (q, i) {
        var open = s.faq === i;
        return { q: q[0], a: q[1], open: open, cls: open ? 'faq-q is-open' : 'faq-q', toggle: function () { self.setState({ faq: open ? -1 : i }); } };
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
export default define("Tickets", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"tickets"}))," ",$.h("section",{"class":"pg-hero"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap","data-io":""}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("span",{},"Tickets"))," ",$.h("h1",{"class":"pg-title display rv-up"},$.h("span",{},"Get in the Nest."))," ",$.h("p",{"class":"pg-lede rv","style":"--d: 1"},"Single-game tickets, season packages and student passes for every Ravens home event.")," ",$.h("div",{"class":"hero-cta rv","style":"--d: 2"},$.h("a",{"href":"#packages","class":"btn-solid"},"Season tickets ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))),$.h("a",{"href":"#students","class":"btn-ghost"},$.h("span",{"class":"roll"},$.h("span",{},"Student tickets"),$.h("span",{"aria-hidden":"true"},"Student tickets"))))," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("section",{}," ",$.h("div",{"class":"h-row"},$.h("div",{},$.h("span",{"class":"eyebrow"},"Single-game tickets"),$.h("h2",{"class":"h2"},"Upcoming home events"))," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter by sport"},$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];})))," ",$.h("div",{"class":"tk-grid","data-io":""}," ",$.each($.g(s,"games"),"g",s,function(s){return [" ",$.h("article",{"class":"box tk-card lift rv","style":$.cat(["--d: ",$.g(s,"g.d")])}," ",$.h("div",{"class":"tk-card-top"},$.h("span",{"class":"tk-teams"},$.h("span",{"class":"tcrest","style":"background: var(--accent); color: var(--on-accent)"},"ASH"),$.h("em",{},"vs."),$.h("span",{"class":"tcrest","style":$.cat(["background: ",$.g(s,"g.col"),"; color: #FFFFFF"])},$.g(s,"g.ab"))),$.h("span",{"class":"badge conf"},$.g(s,"g.sport")))," ",$.h("h3",{},"vs. ",$.g(s,"g.opp"))," ",$.h("div",{"class":"tk-meta"},$.h("span",{},$.g(s,"g.when")),$.h("span",{},$.g(s,"g.venue")))," ",$.h("div",{"class":"tk-foot"},$.h("span",{"class":"tk-price"},"From",$.h("b",{},"[PRICE]")),$.h("span",{"class":$.g(s,"g.availCls")},$.h("i",{}),$.g(s,"g.avail")),$.h("a",{"href":"#","class":"btn-dark","style":"height: 44px; padding: 0 18px"},"Buy"))," ")," "];})," ")," ")," ",$.h("section",{"class":"pg-sec","id":"packages","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"2026–27 season tickets"),$.h("h2",{"class":"h2"},"Pick your package")))," ",$.h("div",{"class":"pkg-grid"}," ",$.h("div",{"class":"pkg rv","style":"--d: 0"},$.h("span",{"class":"pkg-k"},"Men's Basketball"),$.h("h3",{"class":"pkg-name"},"Courtside Season"),$.h("div",{"class":"pkg-price"},"[PRICE] ",$.h("small",{},"per seat")),$.h("ul",{},$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"All 15 regular-season home games")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Same seat every game")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Priority for postseason tickets")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"10% off at the team store"))),$.h("a",{"href":"#","class":"btn-dark"},"Choose Courtside Season ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ",$.h("div",{"class":"pkg rv featured","style":"--d: 1"},$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"})),$.h("span",{"class":"badge live flag"},"Most popular"),$.h("span",{"class":"pkg-k"},"Any sport"),$.h("h3",{"class":"pkg-name"},"Ravens Flex 10"),$.h("div",{"class":"pkg-price"},"[PRICE] ",$.h("small",{},"10 tickets")),$.h("ul",{},$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Use on any regular-season home event")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Bring friends — redeem several at once")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Swap games up to 24 hours before")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Free parking for two games"))),$.h("a",{"href":"#","class":"btn-solid"},"Choose Ravens Flex 10 ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ",$.h("div",{"class":"pkg rv","style":"--d: 2"},$.h("span",{"class":"pkg-k"},"Every sport"),$.h("h3",{"class":"pkg-name"},"All-Access Pass"),$.h("div",{"class":"pkg-price"},"[PRICE] ",$.h("small",{},"per person")),$.h("ul",{},$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Every regular-season home event, all 18 sports")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Members-only entrance at Harmon Fieldhouse")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Invite to the season tip-off reception")),$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.h("span",{},"Priority for postseason tickets"))),$.h("a",{"href":"#","class":"btn-dark"},"Choose All-Access Pass ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ")," ")," ",$.h("section",{"class":"pg-sec","data-io":""}," ",$.h("div",{"class":"h-row"},$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Harmon Fieldhouse"),$.h("h2",{"class":"h2"},"Choose where you sit")))," ",$.h("div",{"class":"box seatmap rv"}," ",$.h("svg",{"viewBox":"0 0 600 400","role":"img","aria-label":"Harmon Fieldhouse seating map"}," ",$.h("rect",{"class":"sec","x":"150","y":"40","width":"300","height":"52","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"class":"sec","x":"150","y":"308","width":"300","height":"52","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"class":"sec","x":"80","y":"100","width":"62","height":"200","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"class":"sec","x":"458","y":"100","width":"62","height":"200","rx":"10","style":$.cat(["fill: ",$.g(s,"cStudent")]),"onClick":$.g(s,"pStudent")})," ",$.h("rect",{"class":"sec","x":"150","y":"140","width":"42","height":"120","rx":"8","style":$.cat(["fill: ",$.g(s,"cLower")]),"onClick":$.g(s,"pLower")})," ",$.h("rect",{"class":"sec","x":"408","y":"140","width":"42","height":"120","rx":"8","style":$.cat(["fill: ",$.g(s,"cLower")]),"onClick":$.g(s,"pLower")})," ",$.h("rect",{"class":"sec","x":"200","y":"100","width":"200","height":"32","rx":"8","style":$.cat(["fill: ",$.g(s,"cCourt")]),"onClick":$.g(s,"pCourt")})," ",$.h("rect",{"class":"sec","x":"200","y":"268","width":"200","height":"32","rx":"8","style":$.cat(["fill: ",$.g(s,"cCourt")]),"onClick":$.g(s,"pCourt")})," ",$.h("rect",{"x":"200","y":"140","width":"200","height":"120","rx":"4","fill":"#C98B4E"})," ",$.h("path",{"d":"M300 140 V260","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("circle",{"cx":"300","cy":"200","r":"18","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("rect",{"x":"200","y":"176","width":"34","height":"48","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("rect",{"x":"366","y":"176","width":"34","height":"48","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("text",{"x":"489","y":"204","text-anchor":"middle","font-family":"Inter, sans-serif","font-size":"11","font-weight":"700","fill":"#12161C","transform":"rotate(90 489 204)"},"STUDENT SECTION")," ")," ",$.h("div",{}," ",$.h("div",{"class":"zones","role":"group","aria-label":"Seating zones"}," ",$.each($.g(s,"zones"),"z",s,function(s){return [$.h("button",{"class":$.g(s,"z.cls"),"onClick":$.g(s,"z.pick"),"aria-pressed":$.g(s,"z.on")},$.h("i",{"style":$.cat(["background: ",$.g(s,"z.col")])}),$.g(s,"z.name"),$.h("span",{},$.g(s,"z.price")))];})," ")," ",$.h("p",{"class":"zone-note"},$.g(s,"zoneNote"))," ")," ")," ")," ",$.h("section",{"class":"pg-sec","id":"students","data-io":""}," ",$.h("div",{"class":"hub-top"}," ",$.h("div",{"class":"box box-pad rv"},$.h("span",{"class":"eyebrow"},"Students"),$.h("h2",{"class":"h2","style":"font-size: 40px"},"Free with your campus ID"),$.h("p",{"class":"c-dek"},"Students get in free to every regular-season home event. Claim a ticket in the Ravens app up to two hours before tip-off, then scan your mobile ID at the student gate."),$.h("div",{"class":"nc-actions"},$.h("a",{"href":"#","class":"btn-dark"},"Claim student tickets ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))))," ",$.h("div",{"class":"box box-pad rv","style":"--d: 1"},$.h("span",{"class":"eyebrow"},"Groups"),$.h("h2",{"class":"h2","style":"font-size: 40px"},"Bring 15 or more"),$.h("p",{"class":"c-dek"},"Group packages include reserved seating, a scoreboard welcome and optional pre-game hospitality. Ideal for schools, youth teams and alumni chapters."),$.h("div",{"class":"nc-actions"},$.h("a",{"href":"#","class":"btn-line"},"Request group pricing")))," ")," ")," ",$.h("section",{"class":"pg-sec"}," ",$.h("div",{"class":"h-row"},$.h("div",{},$.h("span",{"class":"eyebrow"},"Help"),$.h("h2",{"class":"h2"},"Ticket FAQ")),$.h("a",{"href":"Staff.dc.html","class":"more"},"Contact the ticket office ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ",$.h("div",{"class":"faq"}," ",$.each($.g(s,"faq"),"q",s,function(s){return [" ",$.h("button",{"class":$.g(s,"q.cls"),"onClick":$.g(s,"q.toggle"),"aria-expanded":$.g(s,"q.open")},$.g(s,"q.q"),$.h("svg",{"width":"20","height":"20","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M12 5v14M5 12h14"})))," ",($.g(s,"q.open")?[$.h("p",{"class":"faq-a"},$.g(s,"q.a"))]:null)," "];})," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
