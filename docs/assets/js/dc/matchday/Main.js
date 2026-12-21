// Generated from Main.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdStandings.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { filter: 'all' };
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
    // Reveal each block once as it scrolls into view.
    if (reduce || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-io]').forEach(function (el) { el.setAttribute('data-in', ''); });
      return;
    }
    this.io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.setAttribute('data-in', ''); obs.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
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
    var motion = this.props.motion ?? true;
    var ASH = { abbr: 'ASH', name: 'Ashcombe', ash: true };
    var team = function (abbr, name, color) { return { abbr: abbr, name: name, color: color }; };
    var all = [
      { cat: 'bb', sport: "Men's Basketball", status: 'Final', a: team('BRK', 'Brookline Tech', '#7C3AED'), as: 70, h: ASH, hs: 81, meta: 'Mon · Nov 30', link: 'Box score', href: 'Game.dc.html' },
      { cat: 'fb', sport: 'Football', status: 'Final', a: team('HSU', 'Halston State', '#2563EB'), as: 24, h: ASH, hs: 31, meta: 'Conf. semifinal · Nov 28', link: 'Recap', href: '#' },
      { cat: 'sc', sport: "Women's Soccer", status: 'Final / OT', a: ASH, as: 2, h: team('MER', 'Merrow College', '#0F766E'), hs: 1, meta: 'NCAA 2nd round · Nov 27', link: 'Highlights', href: '#' },
      { cat: 'bb', sport: "Women's Basketball", status: 'Sat · Dec 5', up: true, a: team('CAL', 'Calder University', '#B45309'), h: ASH, meta: '2:00 PM · Harmon Fieldhouse', link: 'Tickets', href: 'Tickets.dc.html' },
      { cat: 'ot', sport: 'Volleyball', status: 'Final', a: team('DUN', 'Dunmore', '#9333EA'), as: 1, h: ASH, hs: 3, meta: 'Home · Nov 28', link: 'Recap', href: '#' },
      { cat: 'ot', sport: 'Swimming & Diving', status: 'Final', a: team('PEL', 'Pellham', '#0F766E'), as: 138, h: ASH, hs: 162, meta: 'Double-dual · Nov 21', link: 'Results', href: '#' }
    ];
    var f = this.state.filter;
    var shown = all.filter(function (g) { return f === 'all' || g.cat === f; });
    // The Spotlight scores view leads with the next game, or the latest result if none is coming up.
    var lead = Math.max(0, shown.findIndex(function (g) { return g.up; }));
    var games = shown.map(function (g, i) {
      var row = function (tm, sc, other) {
        var win = !g.up && sc > other;
        return { abbr: tm.abbr, name: tm.name, color: tm.ash ? 'var(--accent)' : tm.color, crest: tm.ash ? 'md-crest ash' : 'md-crest',
          score: g.up ? '' : sc, cls: win || g.up ? 'md-team win' : 'md-team' };
      };
      return { sport: g.sport, status: g.status, meta: g.meta, link: g.link, href: g.href, d: i, cls: 'md-tile md-game rv' + (i === lead ? ' is-lead' : ''),
        statusCls: g.up ? 'md-up' : 'md-pill', rows: [row(g.a, g.as, g.hs), row(g.h, g.hs, g.as)] };
    });
    var chips = [['all', 'All'], ['fb', 'Football'], ['bb', 'Basketball'], ['sc', 'Soccer'], ['ot', 'More sports']];
    var names = ['Football', "Men's Basketball", "Women's Basketball", "Women's Soccer", 'Volleyball', 'Track & Field', 'Swimming & Diving', 'Baseball', 'Softball', 'Lacrosse', 'Tennis', 'Golf', 'Cross Country'];
    var st = function (v, l, suf) { return { v: v, l: l, suf: suf || '', w: String(v).length + 'ch' }; };
    var athletes = [
      { name: 'Maya Okafor', sport: "Women's Soccer", num: 1, meta: 'Goalkeeper · Fr. · Columbus, Ohio', stats: [st(9, 'Saves'), st(90, 'Save pct.', '%')], blurb: 'Nine saves, including a diving stop in the 104th minute, as the Ravens beat Merrow 2–1 in overtime.', href: '#' },
      { name: 'Jalen Brooks', sport: 'Football', num: 22, meta: 'Running back · Jr. · Tulsa, Okla.', stats: [st(184, 'Rush yds'), st(3, 'Touchdowns')], blurb: 'A career-high 184 yards and three scores in the 31–24 conference semifinal win over Halston State.', href: '#' },
      { name: 'Priya Raman', sport: 'Track & Field', num: 7, meta: 'Sprints · Sr. · Edison, N.J.', stats: [st(3, 'Golds'), st(26, 'Team pts')], blurb: 'Won the open 400m and anchored both winning relays to clinch a third straight conference title.', href: '#' }
    ];
    var stories = [
      { meta: "Women's Soccer · Nov 26", title: 'Freshman keeper named Conference Defensive Player of the Week', img: '../../assets/photos/hero-keeper-2400.jpg', alt: 'A goalkeeper dives to make a save' },
      { meta: 'Facilities · Nov 24', title: 'Harmon Fieldhouse renovation enters its final phase', img: '../../assets/photos/hero-huddle-2400.jpg', alt: 'Players huddle during a timeout at the fieldhouse' },
      { meta: 'Swimming & Diving · Nov 22', title: 'Swim & Dive opens the season with a double-dual win', img: '../../assets/photos/ash-swim-blocks.jpg', alt: 'Swimmers on the starting blocks' }
    ];
    var stats = [st(18, 'Varsity sports'), st(430, 'Student-athletes', '+'), st(27, 'Conference championships'), st(12, 'NCAA tournament trips since 2015')];
    var gallery = [
      { cap: 'Senior Night', img: '../../assets/photos/ash-stadium-night.jpg', alt: 'Stadium lights on Senior Night' },
      { cap: 'Midnight Madness', img: '../../assets/photos/ash-hoops-huddle.jpg', alt: 'Team huddle in front of a packed crowd' },
      { cap: 'Backstroke start', img: '../../assets/photos/ash-swim-backstroke.jpg', alt: 'Swimmers launch a backstroke start' },
      { cap: 'Golden goal', img: '../../assets/photos/hero-keeper-2400.jpg', alt: 'Goalkeeper diving save' },
      { cap: 'The Nest', img: '../../assets/photos/ash-fans.jpg', alt: 'Fans celebrating in the stands' },
      { cap: 'Goal-line stand', img: './photos/missing-photo.jpg', alt: 'Goal-line stand, fourth quarter' }
    ];
    var daysTo = Math.max(0, Math.ceil((Date.UTC(2027, 1, 26) - Date.now()) / 86400000));
    var withD = function (arr) { return arr.map(function (x, i) { return Object.assign({ d: i }, x); }); };
    // Sponsors are fictional; ids and viewBoxes come from tools/logos/logos.json.
    var SP = [['sp-northgate', 'Northgate Motors', '0 0 191.8 48'], ['sp-halcyon', 'Halcyon Credit Union', '0 0 182.2 48'], ['sp-lakeshore', 'Lakeshore Health', '0 0 288.8 48'], ['sp-brightwell', 'Brightwell Energy', '0 0 195.5 48'],
      ['sp-copperline', 'Copperline Coffee Co.', '0 0 232.5 48'], ['sp-pinecrest', 'Pinecrest Grocers', '0 0 197.3 48'], ['sp-vantage', 'Vantage Mobile', '0 0 270.1 48'], ['sp-redwood', 'Redwood Insurance', '0 0 183.4 48']];
    // The Scroll view loops the list, so it is rendered twice; the copy is hidden from screen readers and the Grid view.
    var partners = SP.concat(SP).map(function (s, i) {
      var dup = i >= SP.length;
      return { id: s[0], name: s[1], vb: s[2], cls: dup ? 'md-logo-dup' : '', dup: dup ? 'true' : 'false', tab: dup ? '-1' : '0' };
    });
    return {
      partners: partners,
      scoresBy: { id: 'sp-vantage', name: 'Vantage Mobile', vb: '0 0 270.1 48' },
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      filters: chips.map(function (c) {
        return { label: c[1], on: c[0] === f ? 'true' : 'false', pick: function () { self.setState({ filter: c[0] }); } };
      }),
      games: games,
      sports: names.map(function (n, i) { return { name: n, n: (i < 9 ? '0' : '') + (i + 1), d: i, href: n === "Men's Basketball" ? 'Sport.dc.html' : '#' }; }),
      athletes: withD(athletes),
      stories: withD(stories),
      stats: withD(stats),
      gallery: withD(gallery),
      daysTo: daysTo,
      daysW: String(daysTo).length + 'ch'
    };
  }
}
return Component;
})(DCLogic);
export default define("Main", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"home"})," ",$.h("section",{"class":"md-scores","id":"scores","aria-labelledby":"scores-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-scores-head"}," ",$.h("h2",{"class":"md-d","id":"scores-h","style":"font-size: calc(24px * var(--display-k))"},"This week")," ",($.g(s,"scoresBy")?[$.h("a",{"href":"#","class":"md-pby"},$.h("span",{},"Presented by"),$.h("svg",{"class":"md-logo","viewBox":$.g(s,"scoresBy.vb"),"role":"img","aria-label":$.g(s,"scoresBy.name")},$.h("use",{"href":$.cat(["../../assets/logos.svg#",$.g(s,"scoresBy.id")])})))]:null)," ",$.h("div",{"class":"md-chips","role":"group","aria-label":"Filter by sport"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [" ",$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))," "];})," ")," ",$.h("a",{"href":"Schedule.dc.html","class":"md-more"},"Full schedule →")," ")," ",$.h("div",{"class":"md-rail","data-io":""}," ",$.each($.g(s,"games"),"g",s,function(s){return [" ",$.h("a",{"href":$.g(s,"g.href"),"class":$.g(s,"g.cls"),"style":$.cat(["--d: ",$.g(s,"g.d")])}," ",$.h("span",{"class":"md-game-top"},$.h("span",{},$.g(s,"g.sport")),$.h("span",{"class":$.g(s,"g.statusCls")},$.g(s,"g.status")))," ",$.each($.g(s,"g.rows"),"t",s,function(s){return [" ",$.h("span",{"class":$.g(s,"t.cls")},$.h("span",{"class":$.g(s,"t.crest"),"style":$.cat(["background: ",$.g(s,"t.color")]),"aria-hidden":"true"},$.g(s,"t.abbr")),$.h("span",{"class":"tn"},$.g(s,"t.name")),$.h("span",{"class":"md-num ts"},$.g(s,"t.score")))," "];})," ",$.h("span",{"class":"md-game-foot"},$.h("span",{},$.g(s,"g.meta")),$.h("b",{},$.g(s,"g.link")))," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec md-hero","id":"hero","style":"padding-top: 40px","aria-label":"Featured"}," ",$.h("div",{"class":"md-wrap md-grid","data-io":""}," ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-ptile md-feature c8 r2 rv"}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",$.h("img",{"class":"md-photo","src":"../../assets/photos/hero-track-2400.jpg","alt":"Empty red running track lanes","loading":"eager","onError":$.g(s,"imgErr")})," ",$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Empty red running track lanes")," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",$.h("div",{"class":"md-pbody"}," ",$.h("span",{"class":"md-pill md-glass"},"Track & Field · Conference Championships")," ",$.h("span",{"class":"md-d md-head1"},"Three straight. One final lap.")," ",$.h("p",{"class":"md-onphoto"},"The Ravens swept both relays on the last day to lock up a third consecutive conference title.")," ",$.h("span",{"class":"md-btn"},"Read the recap ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ")," ",$.h("a",{"href":"Game.dc.html","class":"md-tile md-pad md-final c4 rv","style":"--d: 1"}," ",$.h("span",{"class":"md-game-top"},$.h("span",{},"Men's Basketball"),$.h("span",{"class":"md-pill"},"Final"))," ",$.h("span",{"class":"md-final-row"}," ",$.h("span",{"class":"md-side"},$.h("span",{"class":"md-crest lg ash","aria-hidden":"true"},"ASH"),"Ashcombe")," ",$.h("span",{"class":"md-num md-final-score"},$.h("span",{"class":"n","style":"--to: 81; min-width: 2ch"},$.h("span",{"class":"sr"},"81")),$.h("span",{"class":"dash","aria-hidden":"true"},"–"),$.h("span",{"class":"lose"},$.h("span",{"class":"n","style":"--to: 70; min-width: 2ch"},$.h("span",{"class":"sr"},"70"))))," ",$.h("span",{"class":"md-side"},$.h("span",{"class":"md-crest lg","style":"background: #7C3AED","aria-hidden":"true"},"BRK"),"Brookline Tech")," ")," ",$.h("span",{"class":"md-tile-title"},"Hayes scores 24 as Ravens pull away from Brookline Tech")," ",$.h("span",{"class":"md-tile-foot"},$.h("span",{},"Mon, Nov 30 · Harmon Fieldhouse"),$.h("b",{},"Box score →"))," ")," ",$.h("a",{"href":"Tickets.dc.html","class":"md-tile md-pad md-next c4 rv","style":"--d: 2"}," ",$.h("span",{"class":"md-meta"},"Next home game · Women's Basketball")," ",$.h("span",{"class":"md-next-opp"},$.h("span",{"class":"md-crest lg","style":"background: #B45309","aria-hidden":"true"},"CAL"),"vs. Calder University")," ",$.h("span",{"class":"md-num md-next-date"},"Sat · Dec 5")," ",$.h("span",{"class":"md-meta","style":"font-size: 14px"},"2:00 PM · Harmon Fieldhouse")," ",$.h("span",{"class":"md-btn","style":"margin-top: auto"},"Get tickets")," ")," ",$.h("a",{"href":"#","class":"md-tile md-ptile md-mid c4 rv","style":"--d: 3"}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",$.h("img",{"class":"md-photo","src":"../../assets/photos/hero-keeper-2400.jpg","alt":"A goalkeeper dives to make a save","loading":"lazy","onError":$.g(s,"imgErr"),"style":"object-position: 62% 35%"})," ",$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"A goalkeeper dives to make a save")," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",$.h("div",{"class":"md-pbody","style":"gap: 6px; padding: 22px"},$.h("span",{"class":"md-onphoto","style":"font-size: 13px"},"Women's Soccer · NCAA Tournament"),$.h("span",{"class":"md-d md-h3"},"Onward to the Sweet 16."))," ")," ",$.h("a",{"href":"Sport.dc.html","class":"md-tile md-pad md-acc md-mid c4 rv","style":"--d: 4"}," ",$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Men's Basketball · 2026–27")," ",$.h("span",{"class":"md-num md-record"},"6–1")," ",$.h("span",{"style":"font-weight: 600; font-size: 17px"},"2–0 in conference")," ",$.h("span",{"class":"md-meta","style":"margin-top: auto; font-size: 14px"},"Coach Dana Whitfield, 112–54 · Featured: Malik Hayes")," ")," ",$.h("a",{"href":"#","class":"md-tile md-pad md-soft md-mid c4 rv","style":"--d: 5"}," ",$.h("span",{"class":"md-meta"},"Coming to Ashcombe")," ",$.h("span",{"class":"md-d md-h3"},"Conference Indoor Championships")," ",$.h("span",{"class":"md-count"},$.h("span",{"class":"md-num"},$.h("span",{"class":"n","style":$.cat(["--to: ",$.g(s,"daysTo"),"; min-width: ",$.g(s,"daysW")])},$.h("span",{"class":"sr"},$.g(s,"daysTo")))),$.h("span",{"class":"md-meta","style":"font-size: 14px"},"days to go"))," ",$.h("span",{"class":"md-meta","style":"margin-top: auto; font-size: 14px"},"Feb 26–28, 2027 · Ravens Indoor Track Center")," ")," ")," ")," ",$.h("section",{"class":"md-sec","id":"sports","aria-labelledby":"sports-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"sports-h"},"Pick your sport"),$.h("a",{"href":"Sports.dc.html","class":"md-more"},"All 18 sports →"))," ",$.h("div",{"class":"md-rail md-sports","data-io":""}," ",$.each($.g(s,"sports"),"s",s,function(s){return [" ",$.h("a",{"href":$.g(s,"s.href"),"class":"md-tile md-sport rv","style":$.cat(["--d: ",$.g(s,"s.d")])},$.h("span",{"class":"md-num"},$.g(s,"s.n")),$.h("b",{},$.g(s,"s.name")))," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"aotw-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"aotw-h"},"Athletes of the Week"),$.h("span",{"class":"md-meta","style":"font-size: 14px; white-space: nowrap"},"Week of Nov 23–29"))," ",$.h("div",{"class":"md-grid md-swipe","data-io":""}," ",$.each($.g(s,"athletes"),"a",s,function(s){return [" ",$.h("a",{"href":$.g(s,"a.href"),"class":"md-tile md-ath c4 rv","style":$.cat(["--d: ",$.g(s,"a.d")])}," ",$.h("div",{"class":"md-ath-top"}," ",$.h("span",{"class":"md-avatar","aria-hidden":"true"},$.h("svg",{"viewBox":"0 0 200 220"},$.h("circle",{"cx":"100","cy":"70","r":"42"}),$.h("path",{"d":"M8 220 C14 158 52 126 100 126 C148 126 186 158 192 220 Z"})),$.h("i",{},$.g(s,"a.num")))," ",$.h("div",{},$.h("span",{"class":"md-ath-sport"},$.g(s,"a.sport")),$.h("h3",{"class":"md-d"},$.g(s,"a.name")),$.h("span",{"class":"md-meta"},$.g(s,"a.meta")))," ")," ",$.h("span",{"class":"md-stats2"}," ",$.each($.g(s,"a.stats"),"st",s,function(s){return [" ",$.h("span",{"class":"md-stat"},$.h("span",{"class":"md-num"},$.h("span",{"class":"n","style":$.cat(["--to: ",$.g(s,"st.v"),"; min-width: ",$.g(s,"st.w")])},$.h("span",{"class":"sr"},$.g(s,"st.v"))),$.g(s,"st.suf")),$.h("span",{},$.g(s,"st.l")))," "];})," ")," ",$.h("p",{},$.g(s,"a.blurb"))," ")," "];})," ")," ")," ")," ",$.imp("MdStandings",{"context":"home"})," ",$.h("section",{"class":"md-sec","id":"news","aria-labelledby":"news-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"news-h"},"From the sidelines"),$.h("a",{"href":"News.dc.html","class":"md-more"},"All stories →"))," ",$.h("div",{"class":"md-grid","data-io":""}," ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-story-feat c7 rv"}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":"../../assets/photos/ash-hurdles.jpg","alt":"Hurdles set out on an indoor track","loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Hurdles set out on an indoor track"))," ",$.h("div",{"class":"md-tbody"}," ",$.h("span",{"class":"md-meta"},"Track & Field · Nov 28, 2026 · 4 min read")," ",$.h("h3",{"class":"md-d"},"Ravens sweep the relays to clinch a third straight conference crown")," ",$.h("p",{},"A season-best 4x400 on the final afternoon turned a two-point deficit into the program's most decisive title win in a decade.")," ")," ")," ",$.h("div",{"class":"md-stories c5"}," ",$.each($.g(s,"stories"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-story rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":$.g(s,"n.img"),"alt":$.g(s,"n.alt"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable")))," ",$.h("div",{},$.h("span",{"class":"md-meta"},$.g(s,"n.meta")),$.h("h3",{},$.g(s,"n.title")))," ")," "];})," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec md-partners","id":"partners","aria-labelledby":"partners-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"partners-h"},"Proud partners of Ravens Athletics"),$.h("a",{"href":"#","class":"md-more"},"Become a partner →"))," ",$.h("div",{"class":"md-logo-strip","data-io":""}," ",$.h("div",{"class":"rv"}," ",$.h("ul",{"class":"md-logo-track"}," ",$.each($.g(s,"partners"),"l",s,function(s){return [$.h("li",{"class":$.g(s,"l.cls"),"aria-hidden":$.g(s,"l.dup")},$.h("a",{"href":"#","class":"md-tile md-logo-cell","tabindex":$.g(s,"l.tab")},$.h("svg",{"class":"md-logo","viewBox":$.g(s,"l.vb"),"role":"img","aria-label":$.g(s,"l.name")},$.h("use",{"href":$.cat(["../../assets/logos.svg#",$.g(s,"l.id")])}))))];})," ")," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","id":"spotlight","aria-labelledby":"spot-h"}," ",$.h("div",{"class":"md-wrap md-grid","data-io":""}," ",$.h("a",{"href":"Facilities.dc.html","class":"md-tile md-ptile md-spot c7 rv"}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",$.h("img",{"class":"md-photo","src":"../../assets/photos/ash-hoops-huddle.jpg","alt":"Players gather courtside inside a packed arena","loading":"lazy","onError":$.g(s,"imgErr")})," ",$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Players gather courtside inside a packed arena")," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",$.h("div",{"class":"md-pbody"}," ",$.h("span",{"class":"md-onphoto","style":"font-size: 13px; font-weight: 600"},"Facility spotlight")," ",$.h("span",{"class":"md-d md-head1","id":"spot-h"},"Harmon Fieldhouse, reimagined.")," ",$.h("p",{"class":"md-onphoto"},"New courtside seating, a center-hung videoboard and a student section that wraps the baseline.")," ",$.h("span",{"class":"md-btn light"},"Take the virtual tour")," ")," ")," ",$.h("div",{"class":"md-statgrid c5"}," ",$.each($.g(s,"stats"),"st",s,function(s){return [" ",$.h("div",{"class":"md-tile md-bigstat rv","style":$.cat(["--d: ",$.g(s,"st.d")])},$.h("span",{"class":"md-num"},$.h("span",{"class":"n","style":$.cat(["--to: ",$.g(s,"st.v"),"; min-width: ",$.g(s,"st.w")])},$.h("span",{"class":"sr"},$.g(s,"st.v"))),$.g(s,"st.suf")),$.h("span",{},$.g(s,"st.l")))," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"gal-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-sec-head"},$.h("h2",{"class":"md-d md-h2","id":"gal-h"},"Under the lights"),$.h("a",{"href":"#","class":"md-more"},"All galleries →"))," ",$.h("div",{"class":"md-rail md-gal","data-io":""}," ",$.each($.g(s,"gallery"),"p",s,function(s){return [" ",$.h("a",{"href":"#","class":"md-tile md-ptile md-gtile rv","style":$.cat(["--d: ",$.g(s,"p.d")])}," ",$.h("span",{"class":"md-art","aria-hidden":"true"})," ",$.h("img",{"class":"md-photo","src":$.g(s,"p.img"),"alt":$.g(s,"p.alt"),"loading":"lazy","onError":$.g(s,"imgErr")})," ",$.h("span",{"class":"md-fail"},$.h("svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2"}),$.h("path",{"d":"M3 16l5-5 4 4 3-3 6 6M4 4l16 16"})),$.h("b",{},"Image unavailable"),$.g(s,"p.alt"))," ",$.h("span",{"class":"md-scrim","aria-hidden":"true"})," ",$.h("b",{},$.g(s,"p.cap"))," ")," "];})," ")," ")," ")," ",$.h("section",{"class":"md-sec","id":"tickets","aria-labelledby":"cta-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("div",{"class":"md-tile md-acc md-cta rv"}," ",$.h("div",{}," ",$.h("span",{"class":"md-meta","style":"font-weight: 600"},"Season tickets · 2026–27")," ",$.h("h2",{"class":"md-d","id":"cta-h"},"Your seat for every kickoff.")," ",$.h("p",{},"Lock in the same seats all season, plus early access to postseason tickets. Packages from [PRICE].")," ")," ",$.h("div",{"class":"md-acts"}," ",$.h("a",{"href":"Tickets.dc.html","class":"md-btn"},"Get season tickets")," ",$.h("a",{"href":"Tickets.dc.html","class":"md-btn ghost"},"Single-game tickets")," ")," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
