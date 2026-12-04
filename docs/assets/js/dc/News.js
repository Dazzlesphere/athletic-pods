// Generated from News.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { f: 'all' };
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
    var N = [
      ['mbb', "Men's Basketball", 'p-court', 'Hayes scores 24 as Ravens pull away from Brookline Tech', 'Nov 30', 'Recap', 'huddle'],
      ['fb', 'Football', 'p-field', 'Brooks runs for 184 as Ravens reach the conference final', 'Nov 28', 'Recap', 'stadium'],
      ['ws', "Women's Soccer", 'p-pitch', 'Overtime winner sends Ravens to the Sweet 16', 'Nov 27', 'Recap', 'keeper'],
      ['ws', "Women's Soccer", 'p-pitch', 'Freshman keeper named Conference Defensive Player of the Week', 'Nov 26', 'Honors', ''],
      ['mbb', "Men's Basketball", 'p-crowd', 'Okoro posts third double-double in road win at Halston State', 'Nov 25', 'Recap', 'fans'],
      ['dept', 'Department', 'p-court', 'Harmon Fieldhouse renovation enters its final phase', 'Nov 24', 'Facilities', 'huddle'],
      ['mbb', "Men's Basketball", 'p-lights', 'Hayes named Conference Player of the Week', 'Nov 23', 'Honors', ''],
      ['sd', 'Swimming & Diving', 'p-pool', 'Swim & Dive opens the season with a double-dual win', 'Nov 22', 'Recap', 'swim'],
      ['dept', 'Department', 'p-lights', 'Hall of Fame Class of 2027 announced', 'Nov 20', 'Announcement', 'stadium'],
      ['fb', 'Football', 'p-crowd', 'Senior Night: 24 Ravens honored before the finale', 'Nov 19', 'Feature', 'fans'],
      ['vb', 'Volleyball', 'p-court', 'Volleyball earns the No. 2 seed for the conference tournament', 'Nov 17', 'Announcement', 'broken'],
      ['tf', 'Track & Field', 'p-track', 'Indoor season schedule released', 'Nov 15', 'Announcement', 'hurdles']
    ];
    var f = s.f;
    var list = N.filter(function (x) { return f === 'all' || x[0] === f; });
    return {
      setRoot: this.setRoot,
      filters: [['all', 'All'], ['mbb', "Men's Basketball"], ['fb', 'Football'], ['ws', "Women's Soccer"], ['sd', 'Swimming & Diving'], ['dept', 'Department']].map(function (x) {
        return { label: x[1], on: f === x[0], cls: f === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ f: x[0] }); } };
      }),
      stories: list.map(function (x, i) { return { sport: x[1], pat: x[2], title: x[3], date: x[4] + ', 2026', kind: x[5], d: i % 3, hasPhoto: !!x[6], src: PH[x[6]] || '', alt: x[1] + ' — ' + x[3] }; })
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("News", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"news"}))," ",$.h("section",{"class":"pg-hero"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap","data-io":""}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("span",{},"News"))," ",$.h("h1",{"class":"pg-title display rv-up"},$.h("span",{},"Ravens news"))," ",$.h("p",{"class":"pg-lede rv","style":"--d: 1"},"Recaps, features and announcements from across Ashcombe Athletics.")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("section",{"data-io":""}," ",$.h("a",{"href":"Article.dc.html","class":"card feature-row rv"}," ",$.h("div",{"class":"thumb"},$.h("div",{"class":"art-p p-track"}),$.h("img",{"class":"photo","src":"../assets/photos/ash-track.jpg","alt":"Empty red running track lanes","loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"img-fail"},$.h("svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2"}),$.h("path",{"d":"M3 16l5-5 4 4 3-3 6 6"}),$.h("path",{"d":"M3 3l18 18"})),$.h("b",{},"Image unavailable"),$.h("small",{},"Empty red running track lanes")),$.h("span",{"class":"chip"},"Track & Field"))," ",$.h("div",{}," ",$.h("span",{"class":"eyebrow"},"Top story")," ",$.h("h2",{"class":"c-title"},$.h("span",{"class":"u"},"Ravens sweep the relays to clinch a third straight conference crown"))," ",$.h("div",{"class":"c-meta"},$.h("span",{},"Nov 28, 2026"),$.h("i",{}),$.h("span",{},"4 min read"))," ",$.h("p",{"class":"c-dek"},"A season-best 4x400 on the final afternoon turned a two-point deficit into the program's most decisive title win in a decade.")," ",$.h("span",{"class":"read"},"Read story ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ")," ")," ",$.h("section",{"class":"pg-sec"}," ",$.h("div",{"class":"h-row","style":"margin-bottom: 30px"}," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter by sport"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];})," ")," ",$.h("label",{"class":"sr","for":"sort"},"Sort stories"),$.h("span",{"class":"sel"},$.h("select",{"id":"sort"},$.h("option",{},"Newest first"),$.h("option",{},"Oldest first"),$.h("option",{},"Most read")),$.h("svg",{"width":"14","height":"14","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"})))," ")," ",$.h("div",{"class":"n-grid","data-io":""}," ",$.each($.g(s,"stories"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"card n-card rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("div",{"class":"thumb"},$.h("div",{"class":$.cat(["art-p ",$.g(s,"n.pat")])}),($.g(s,"n.hasPhoto")?[$.h("img",{"class":"photo","src":$.g(s,"n.src"),"alt":$.g(s,"n.alt"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"img-fail"},$.h("svg",{"width":"28","height":"28","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("rect",{"x":"3","y":"4","width":"18","height":"16","rx":"2"}),$.h("path",{"d":"M3 16l5-5 4 4 3-3 6 6"}),$.h("path",{"d":"M3 3l18 18"})),$.h("b",{},"Image unavailable"),$.h("small",{},$.g(s,"n.alt")))]:null),$.h("span",{"class":"chip"},$.g(s,"n.sport")))," ",$.h("h3",{"class":"c-title"},$.h("span",{"class":"u"},$.g(s,"n.title")))," ",$.h("div",{"class":"c-meta"},$.h("span",{},$.g(s,"n.date")),$.h("i",{}),$.h("span",{},$.g(s,"n.kind")))," ")," "];})," ")," ",$.h("nav",{"class":"pager","aria-label":"Pagination"}," ",$.h("a",{"href":"#","aria-label":"Previous page"},$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M19 12H5M11 6l-6 6 6 6"})))," ",$.h("a",{"href":"#","class":"is-on","aria-current":"page"},"1"),$.h("a",{"href":"#"},"2"),$.h("a",{"href":"#"},"3"),$.h("span",{},"…"),$.h("a",{"href":"#"},"12")," ",$.h("a",{"href":"#","aria-label":"Next page"},$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ")," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
