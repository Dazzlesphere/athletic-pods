// Generated from News.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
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
    var motion = this.props.motion ?? true;
    var PH = { track: '../../assets/photos/ash-track.jpg', hurdles: '../../assets/photos/ash-hurdles.jpg', stadium: '../../assets/photos/ash-stadium-night.jpg', huddle: '../../assets/photos/ash-hoops-huddle.jpg', keeper: '../../assets/photos/ash-keeper.jpg', swim: '../../assets/photos/ash-swim-blocks.jpg', fans: '../../assets/photos/ash-fans.jpg', broken: './photos/missing-photo.jpg' };
    // Stories with no photo show the pattern art: the designed "none" state.
    var N = [
      ['mbb', "Men's Basketball", 'Hayes scores 24 as Ravens pull away from Brookline Tech', 'Nov 30', 'Recap', 'huddle'],
      ['fb', 'Football', 'Brooks runs for 184 as Ravens reach the conference final', 'Nov 28', 'Recap', 'stadium'],
      ['ws', "Women's Soccer", 'Overtime winner sends Ravens to the Sweet 16', 'Nov 27', 'Recap', 'keeper'],
      ['ws', "Women's Soccer", 'Freshman keeper named Conference Defensive Player of the Week', 'Nov 26', 'Honors', ''],
      ['mbb', "Men's Basketball", 'Okoro posts third double-double in road win at Halston State', 'Nov 25', 'Recap', 'fans'],
      ['dept', 'Department', 'Harmon Fieldhouse renovation enters its final phase', 'Nov 24', 'Facilities', 'huddle'],
      ['mbb', "Men's Basketball", 'Hayes named Conference Player of the Week', 'Nov 23', 'Honors', ''],
      ['sd', 'Swimming & Diving', 'Swim & Dive opens the season with a double-dual win', 'Nov 22', 'Recap', 'swim'],
      ['dept', 'Department', 'Hall of Fame Class of 2027 announced', 'Nov 20', 'Announcement', 'stadium'],
      ['fb', 'Football', 'Senior Night: 24 Ravens honored before the finale', 'Nov 19', 'Feature', 'fans'],
      ['vb', 'Volleyball', 'Volleyball earns the No. 2 seed for the conference tournament', 'Nov 17', 'Announcement', 'broken'],
      ['tf', 'Track & Field', 'Indoor season schedule released', 'Nov 15', 'Announcement', 'hurdles']
    ];
    var f = this.state.f;
    var list = N.filter(function (x) { return f === 'all' || x[0] === f; });
    return {
      setRoot: this.setRoot,
      imgErr: this.imgErr,
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      filters: [['all', 'All'], ['mbb', "Men's Basketball"], ['fb', 'Football'], ['ws', "Women's Soccer"], ['sd', 'Swimming & Diving'], ['dept', 'Department']].map(function (x) {
        return { label: x[1], on: f === x[0] ? 'true' : 'false', pick: function () { self.setState({ f: x[0] }); } };
      }),
      stories: list.map(function (x, i) { return { sport: x[1], title: x[2], date: x[3] + ', 2026', kind: x[4], d: i % 3, hasPhoto: !!x[5], src: PH[x[5]] || '', alt: x[1] + ' — ' + x[2] }; })
    };
  }
}
return Component;
})(DCLogic);
export default define("News", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"news"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"news-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"News"))," ",$.h("h1",{"class":"md-d rv","id":"news-h"},"Ravens news")," ",$.h("p",{"class":"rv","style":"--d: 1"},"Recaps, features and announcements from across Ashcombe Athletics.")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Top story"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-topstory rv"}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),$.h("img",{"class":"md-photo","src":"../../assets/photos/ash-track.jpg","alt":"Empty red running track lanes","loading":"eager","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),"Empty red running track lanes"),$.h("span",{"class":"md-pill md-tag"},"Track & Field"))," ",$.h("div",{"class":"md-tbody"}," ",$.h("span",{"class":"md-ath-sport"},"Top story")," ",$.h("h2",{"class":"md-d"},"Ravens sweep the relays to clinch a third straight conference crown")," ",$.h("span",{"class":"md-meta"},"Nov 28, 2026 · 4 min read")," ",$.h("p",{},"A season-best 4x400 on the final afternoon turned a two-point deficit into the program's most decisive title win in a decade.")," ",$.h("span",{"class":"md-btn","style":"margin-top: 6px"},"Read story ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ")," ")," ")," ",$.h("section",{"class":"md-sec","aria-labelledby":"latest-h"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("h2",{"class":"sr","id":"latest-h"},"Latest stories")," ",$.h("div",{"class":"md-toolbar"}," ",$.h("div",{"class":"md-chips","role":"group","aria-label":"Filter by sport"}," ",$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];})," ")," ",$.h("label",{"class":"md-select md-push"},$.h("span",{},"Sort"),$.h("select",{},$.h("option",{},"Newest first"),$.h("option",{},"Oldest first"),$.h("option",{},"Most read")))," ")," ",$.h("div",{"class":"md-newscards","data-io":""}," ",$.each($.g(s,"stories"),"n",s,function(s){return [" ",$.h("a",{"href":"Article.dc.html","class":"md-tile md-ncard rv","style":$.cat(["--d: ",$.g(s,"n.d")])}," ",$.h("span",{"class":"md-thumb"},$.h("span",{"class":"md-art","aria-hidden":"true"}),($.g(s,"n.hasPhoto")?[$.h("img",{"class":"md-photo","src":$.g(s,"n.src"),"alt":$.g(s,"n.alt"),"loading":"lazy","onError":$.g(s,"imgErr")}),$.h("span",{"class":"md-fail"},$.h("b",{},"Image unavailable"),$.g(s,"n.alt"))]:null),$.h("span",{"class":"md-pill md-tag"},$.g(s,"n.sport")))," ",$.h("div",{"class":"md-tbody"},$.h("span",{"class":"md-meta"},$.g(s,"n.date")," · ",$.g(s,"n.kind")),$.h("h3",{},$.g(s,"n.title")))," ")," "];})," ")," ",$.h("nav",{"class":"md-pages","aria-label":"Pagination"}," ",$.h("a",{"href":"#","aria-label":"Previous page"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M15 6l-6 6 6 6"})))," ",$.h("a",{"href":"#","aria-current":"page"},"1"),$.h("a",{"href":"#"},"2"),$.h("a",{"href":"#"},"3"),$.h("span",{},"…"),$.h("a",{"href":"#"},"12")," ",$.h("a",{"href":"#","aria-label":"Next page"},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M9 6l6 6-6 6"})))," ")," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
