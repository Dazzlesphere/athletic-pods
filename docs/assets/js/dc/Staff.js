// Generated from Staff.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './SiteHeader.js';
import './SiteFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { q: '', dept: 'all' };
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
    var D = [
      ['admin', 'Administration', [['Laura Bennett', 'Director of Athletics'], ['Marcus Hale', 'Deputy Athletics Director & COO'], ['Priya Natarajan', 'Senior Associate AD & Senior Woman Administrator'], ['Tom Gallagher', 'Associate AD, Facilities & Operations']]],
      ['comms', 'Communications', [['Jamie Ortega', 'Director of Athletics Communications'], ['Sofia Reyes', "Assistant Director — Men's Basketball, Volleyball"], ['Ben Carter', 'Digital Media Coordinator, Ravens TV']]],
      ['compliance', 'Compliance', [['Rachel Kim', 'Director of Compliance'], ['Omar Haddad', 'Compliance Coordinator']]],
      ['med', 'Sports Medicine', [['Dr. Elena Vasquez', 'Head Team Physician'], ['Kyle Morgan', 'Director of Sports Medicine'], ['Aisha Brooks', 'Assistant Athletic Trainer — Basketball']]],
      ['tickets', 'Ticketing & Fan Experience', [['Nick Romero', 'Director of Ticket Operations'], ['Hannah Lee', 'Fan Experience Manager']]],
      ['sas', 'Student-Athlete Services', [['Grace Thompson', 'Director of Academic Services'], ['David Osei', 'Life Skills & Career Coordinator']]]
    ];
    var q = (s.q || '').toLowerCase().trim();
    var n = 140;
    var total = 0;
    var groups = D.filter(function (d) { return s.dept === 'all' || d[0] === s.dept; }).map(function (d) {
      var people = d[2].map(function (p) {
        n += 1;
        var ini = p[0].replace('Dr. ', '').split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2);
        return { name: p[0], title: p[1], ini: ini, phone: '555-0' + n };
      }).filter(function (p) { return !q || (p.name + ' ' + p.title).toLowerCase().indexOf(q) !== -1; });
      total += people.length;
      return { name: d[1], count: people.length + (people.length === 1 ? ' person' : ' people'), people: people };
    }).filter(function (g) { return g.people.length; });
    var depts = [['all', 'All'], ['admin', 'Administration'], ['comms', 'Communications'], ['compliance', 'Compliance'], ['med', 'Sports Medicine'], ['tickets', 'Ticketing'], ['sas', 'Student-Athlete Services']];
    return {
      setRoot: this.setRoot,
      q: s.q,
      onQ: function (e) { self.setState({ q: e.target.value }); },
      filters: depts.map(function (x) { return { label: x[1], on: s.dept === x[0], cls: s.dept === x[0] ? 'chip-btn is-on' : 'chip-btn', pick: function () { self.setState({ dept: x[0] }); } }; }),
      groups: groups, none: total === 0,
      countLabel: total + (total === 1 ? ' staff member' : ' staff members')
    };
    }).call(this);
    out.imgErr = this.imgErr;
    out.theme = this.props.theme ?? 'stadium';
    return out;
  }
}
return Component;
})(DCLogic);
export default define("Staff", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"ath","id":"top","data-theme":$.g(s,"theme"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":"site-head"},$.imp("SiteHeader",{"current":"dept"}))," ",$.h("section",{"class":"pg-hero"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap","data-io":""}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("span",{},"Department"),$.h("i",{},"/"),$.h("span",{},"Staff directory"))," ",$.h("h1",{"class":"pg-title display rv-up"},$.h("span",{},"Staff directory"))," ",$.h("p",{"class":"pg-lede rv","style":"--d: 1"},"Find the right person in Ashcombe Athletics administration, communications, compliance, sports medicine and more.")," ")," ")," ",$.h("main",{"class":"pg"}," ",$.h("div",{"class":"wrap"}," ",$.h("div",{"class":"toolbar","style":"justify-content: space-between"}," ",$.h("label",{"class":"search-l"},$.h("span",{"class":"sr"},"Search staff"),$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},$.h("circle",{"cx":"11","cy":"11","r":"7"}),$.h("path",{"d":"M20 20l-3.5-3.5"})),$.h("input",{"type":"search","placeholder":"Search by name or title","value":$.g(s,"q"),"onChange":$.g(s,"onQ")}))," ",$.h("div",{"class":"chips","role":"group","aria-label":"Filter by department"},$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"class":$.g(s,"f.cls"),"onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];}))," ")," ",$.h("p",{"style":"margin: 18px 0 0; font-size: 13px; color: var(--mute-d)","aria-live":"polite"},$.g(s,"countLabel"))," ",$.each($.g(s,"groups"),"g",s,function(s){return [" ",$.h("section",{"class":"dept-sec view-in"}," ",$.h("h3",{},$.g(s,"g.name")," ",$.h("span",{},$.g(s,"g.count")))," ",$.h("div",{"class":"staff-grid"}," ",$.each($.g(s,"g.people"),"p",s,function(s){return [" ",$.h("div",{"class":"box staff lift"},$.h("span",{"class":"avatar","style":"width: 56px; height: 56px"},$.g(s,"p.ini")),$.h("div",{},$.h("b",{},$.g(s,"p.name")),$.h("span",{"class":"staff-t"},$.g(s,"p.title")),$.h("div",{"class":"staff-links"},$.h("a",{"href":"#","class":"tlink"},"Email"),$.h("a",{"href":"#","class":"tlink"},$.g(s,"p.phone")))))," "];})," ")," ")," "];})," ",($.g(s,"none")?[$.h("div",{"class":"box empty","style":"margin-top: 32px"},"No staff match “",$.g(s,"q"),"”. Try a different name or department.")]:null)," ")," ")," ",$.imp("SiteFooter",{})," "),
" "
]; }, {"theme":"stadium"});
