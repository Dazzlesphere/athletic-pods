// Generated from Tickets.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { f: 'all', zone: 'court', faq: 0 };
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
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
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
      court: ['Courtside', '#8A6A50', 'From [PRICE]', 'Floor-level seats along both sidelines, closest to the benches.'],
      lower: ['Lower baseline', '#7C8696', 'From [PRICE]', 'Behind each basket, ten rows deep — great sightlines for set plays.'],
      upper: ['Upper bowl', '#A59D8F', 'From [PRICE]', 'Full view of the court from the upper concourse, closest to concessions.'],
      student: ['Student section', '#4B5563', 'Free with ID', 'The Nest: standing room behind the east basket, reserved for students.']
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
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      filters: [['all', 'All'], ['mbb', "Men's Basketball"], ['wbb', "Women's Basketball"], ['vb', 'Volleyball']].map(function (x) {
        return { label: x[1], on: f === x[0] ? 'true' : 'false', pick: function () { self.setState({ f: x[0] }); } };
      }),
      games: G.filter(function (g) { return f === 'all' || g[0] === f; }).map(function (g, i) {
        return { sport: g[1], opp: g[2], ab: g[3], col: g[4], when: g[5], venue: g[6], avail: g[7] ? 'Few left' : 'Good availability', availCls: g[7] ? 'md-avail low' : 'md-avail', d: i % 3 };
      }),
      pkgA: ['All 15 regular-season home games', 'Same seat every game', 'Priority for postseason tickets', '10% off at the team store'],
      pkgB: ['Use on any regular-season home event', 'Bring friends — redeem several at once', 'Swap games up to 24 hours before', 'Free parking for two games'],
      pkgC: ['Every regular-season home event, all 18 sports', 'Members-only entrance at Harmon Fieldhouse', 'Invite to the season tip-off reception', 'Priority for postseason tickets'],
      cCourt: col('court'), cLower: col('lower'), cUpper: col('upper'), cStudent: col('student'),
      pCourt: pick('court'), pLower: pick('lower'), pUpper: pick('upper'), pStudent: pick('student'),
      zones: ['court', 'lower', 'upper', 'student'].map(function (k) {
        return { name: Z[k][0], col: Z[k][1], price: Z[k][2], on: s.zone === k ? 'true' : 'false', pick: pick(k) };
      }),
      zoneNote: Z[s.zone][3],
      faq: FAQ.map(function (q, i) {
        var open = s.faq === i;
        return { q: q[0], a: q[1], open: open, openS: open ? 'true' : 'false', toggle: function () { self.setState({ faq: open ? -1 : i }); } };
      })
    };
  }
}
return Component;
})(DCLogic);
export default define("Tickets", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"tickets"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"tix-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Tickets"))," ",$.h("h1",{"class":"md-d rv","id":"tix-h"},"Get in the Nest.")," ",$.h("p",{"class":"rv","style":"--d: 1"},"Single-game tickets, season packages and student passes for every Ravens home event.")," ",$.h("div",{"class":"md-acts rv","style":"--d: 2"},$.h("a",{"href":"#packages","class":"md-btn"},"Season tickets"),$.h("a",{"href":"#students","class":"md-btn ghost"},"Student tickets"))," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"games-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-toolbar"}," ",$.h("h2",{"class":"md-d md-h2","id":"games-h"},"Upcoming home events")," ",$.h("div",{"class":"md-chips md-push","role":"group","aria-label":"Filter by sport"},$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];}))," ")," ",$.h("div",{"class":"md-tix","data-io":""}," ",$.each($.g(s,"games"),"g",s,function(s){return [" ",$.h("article",{"class":"md-tile md-tic rv","style":$.cat(["--d: ",$.g(s,"g.d")])}," ",$.h("div",{"class":"md-tic-top"},$.h("span",{"class":"md-tic-vs"},$.h("span",{"class":"md-crest ash","aria-hidden":"true"},"ASH"),$.h("em",{},"vs."),$.h("span",{"class":"md-crest","style":$.cat(["background: ",$.g(s,"g.col")]),"aria-hidden":"true"},$.g(s,"g.ab"))),$.h("span",{"class":"md-pill"},$.g(s,"g.sport")))," ",$.h("h3",{"class":"md-d"},"vs. ",$.g(s,"g.opp"))," ",$.h("div",{"class":"md-tic-when"},$.h("span",{},$.g(s,"g.when")),$.h("span",{},$.g(s,"g.venue")))," ",$.h("div",{"class":"md-tic-buy"},$.h("div",{},$.h("small",{},"From"),$.h("b",{},"[PRICE]")),$.h("span",{"class":$.g(s,"g.availCls")},$.h("i",{"aria-hidden":"true"}),$.g(s,"g.avail")),$.h("a",{"href":"#","class":"md-btn","aria-label":$.cat(["Buy tickets for ",$.g(s,"g.sport")," vs. ",$.g(s,"g.opp")])},"Buy"))," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","id":"packages","aria-labelledby":"pkg-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"pkg-h"},"Pick your package"),$.h("span",{"class":"md-meta","style":"font-size: 14px; white-space: nowrap"},"2026–27 season tickets"))," ",$.h("div",{"class":"md-pkgs","data-io":""}," ",$.h("div",{"class":"md-tile md-pkg rv"}," ",$.h("span",{"class":"md-ath-sport"},"Men's Basketball")," ",$.h("h3",{"class":"md-d"},"Courtside Season")," ",$.h("div",{"class":"md-price"},"[PRICE]",$.h("small",{},"per seat"))," ",$.h("ul",{},$.each($.g(s,"pkgA"),"li",s,function(s){return [$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.g(s,"li"))];}))," ",$.h("a",{"href":"#","class":"md-btn"},"Choose Courtside")," ")," ",$.h("div",{"class":"md-tile md-pkg md-acc rv","style":"--d: 1"}," ",$.h("span",{"style":"display: flex; justify-content: space-between; gap: 8px"},$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Any sport"),$.h("span",{"class":"md-pill"},"Most popular"))," ",$.h("h3",{"class":"md-d"},"Ravens Flex 10")," ",$.h("div",{"class":"md-price"},"[PRICE]",$.h("small",{},"10 tickets"))," ",$.h("ul",{},$.each($.g(s,"pkgB"),"li",s,function(s){return [$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.g(s,"li"))];}))," ",$.h("a",{"href":"#","class":"md-btn"},"Choose Flex 10")," ")," ",$.h("div",{"class":"md-tile md-pkg rv","style":"--d: 2"}," ",$.h("span",{"class":"md-ath-sport"},"Every sport")," ",$.h("h3",{"class":"md-d"},"All-Access Pass")," ",$.h("div",{"class":"md-price"},"[PRICE]",$.h("small",{},"per person"))," ",$.h("ul",{},$.each($.g(s,"pkgC"),"li",s,function(s){return [$.h("li",{},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12l5 5 9-10"})),$.g(s,"li"))];}))," ",$.h("a",{"href":"#","class":"md-btn"},"Choose All-Access")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"seat-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"seat-h"},"Choose where you sit"),$.h("span",{"class":"md-meta","style":"font-size: 14px; white-space: nowrap"},"Harmon Fieldhouse"))," ",$.h("div",{"class":"md-tile md-map","data-io":""}," ",$.h("svg",{"class":"rv","viewBox":"0 0 600 400","role":"img","aria-label":"Harmon Fieldhouse seating map"}," ",$.h("rect",{"data-zone":"upper","x":"150","y":"40","width":"300","height":"52","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"data-zone":"upper","x":"150","y":"308","width":"300","height":"52","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"data-zone":"upper","x":"80","y":"100","width":"62","height":"200","rx":"10","style":$.cat(["fill: ",$.g(s,"cUpper")]),"onClick":$.g(s,"pUpper")})," ",$.h("rect",{"data-zone":"student","x":"458","y":"100","width":"62","height":"200","rx":"10","style":$.cat(["fill: ",$.g(s,"cStudent")]),"onClick":$.g(s,"pStudent")})," ",$.h("rect",{"data-zone":"lower","x":"150","y":"140","width":"42","height":"120","rx":"8","style":$.cat(["fill: ",$.g(s,"cLower")]),"onClick":$.g(s,"pLower")})," ",$.h("rect",{"data-zone":"lower","x":"408","y":"140","width":"42","height":"120","rx":"8","style":$.cat(["fill: ",$.g(s,"cLower")]),"onClick":$.g(s,"pLower")})," ",$.h("rect",{"data-zone":"court","x":"200","y":"100","width":"200","height":"32","rx":"8","style":$.cat(["fill: ",$.g(s,"cCourt")]),"onClick":$.g(s,"pCourt")})," ",$.h("rect",{"data-zone":"court","x":"200","y":"268","width":"200","height":"32","rx":"8","style":$.cat(["fill: ",$.g(s,"cCourt")]),"onClick":$.g(s,"pCourt")})," ",$.h("rect",{"x":"200","y":"140","width":"200","height":"120","rx":"4","fill":"#C98B4E"})," ",$.h("path",{"d":"M300 140 V260","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("circle",{"cx":"300","cy":"200","r":"18","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("rect",{"x":"200","y":"176","width":"34","height":"48","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("rect",{"x":"366","y":"176","width":"34","height":"48","stroke":"#FFFFFF","stroke-width":"2","fill":"none"})," ",$.h("text",{"x":"489","y":"204","text-anchor":"middle","font-family":"Inter, sans-serif","font-size":"11","font-weight":"700","fill":"#FFFFFF","transform":"rotate(90 489 204)"},"STUDENT SECTION")," ")," ",$.h("div",{"class":"rv","style":"--d: 1"}," ",$.h("div",{"class":"md-zones","role":"group","aria-label":"Seating zones"}," ",$.each($.g(s,"zones"),"z",s,function(s){return [$.h("button",{"type":"button","class":"md-zone","onClick":$.g(s,"z.pick"),"aria-pressed":$.g(s,"z.on")},$.h("i",{"style":$.cat(["background: ",$.g(s,"z.col")]),"aria-hidden":"true"}),$.g(s,"z.name"),$.h("span",{},$.g(s,"z.price")))];})," ")," ",$.h("p",{"class":"md-zone-note","aria-live":"polite"},$.g(s,"zoneNote"))," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","id":"students","aria-label":"Students and groups"}," ",$.h("div",{"class":"md-wrap md-two","data-io":""}," ",$.h("div",{"class":"md-tile md-acc rv"}," ",$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Students")," ",$.h("h2",{"class":"md-d"},"Free with your campus ID")," ",$.h("p",{},"Students get in free to every regular-season home event. Claim a ticket in the Ravens app up to two hours before tip-off, then scan your mobile ID at the student gate.")," ",$.h("div",{"class":"md-acts","style":"margin-top: auto; padding-top: 8px"},$.h("a",{"href":"#","class":"md-btn","style":"background: var(--on-accent); color: var(--accent)"},"Claim student ticket"))," ")," ",$.h("div",{"class":"md-tile rv","style":"--d: 1"}," ",$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Groups")," ",$.h("h2",{"class":"md-d"},"Bring 15 or more")," ",$.h("p",{},"Group packages include reserved seating, a scoreboard welcome and optional pre-game hospitality. Ideal for schools, youth teams and alumni chapters.")," ",$.h("div",{"class":"md-acts","style":"margin-top: auto; padding-top: 8px"},$.h("a",{"href":"#","class":"md-btn ghost"},"Request group pricing"))," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"faq-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"faq-h"},"Ticket FAQ"),$.h("a",{"href":"Staff.dc.html","class":"md-more"},"Contact the ticket office →"))," ",$.h("div",{"class":"md-tile md-faq"}," ",$.each($.g(s,"faq"),"q",s,function(s){return [" ",$.h("button",{"type":"button","class":"md-q","onClick":$.g(s,"q.toggle"),"aria-expanded":$.g(s,"q.openS")},$.g(s,"q.q"),$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M12 5v14M5 12h14"})))," ",($.g(s,"q.open")?[$.h("p",{"class":"md-a"},$.g(s,"q.a"))]:null)," "];})," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
