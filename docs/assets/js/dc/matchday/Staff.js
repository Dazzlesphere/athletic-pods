// Generated from Staff.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';
import './MdHeader.js';
import './MdFooter.js';
const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { q: '', dept: 'all' };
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
      rootCls: motion ? 'ath md' : 'ath md motion-off',
      theme: this.props.theme ?? 'floodlight',
      q: s.q,
      onQ: function (e) { self.setState({ q: e.target.value }); },
      filters: depts.map(function (x) { return { label: x[1], on: s.dept === x[0] ? 'true' : 'false', pick: function () { self.setState({ dept: x[0] }); } }; }),
      groups: groups, none: total === 0,
      countLabel: total + (total === 1 ? ' staff member' : ' staff members')
    };
  }
}
return Component;
})(DCLogic);
export default define("Staff", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":$.g(s,"rootCls"),"data-theme":$.g(s,"theme"),"id":"top","ref":$.g(s,"setRoot")}," ",$.imp("MdHeader",{"current":"staff"})," ",$.h("section",{"class":"md-phead","aria-labelledby":"staff-h"}," ",$.h("div",{"class":"md-wrap","data-io":""}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Staff directory"))," ",$.h("h1",{"class":"md-d rv","id":"staff-h"},"Staff directory")," ",$.h("p",{"class":"rv","style":"--d: 1"},"Find the right person in Ashcombe Athletics administration, communications, compliance, sports medicine and more.")," ")," ")," ",$.h("section",{"class":"md-sec","aria-label":"Staff"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("div",{"class":"md-tile md-finder"}," ",$.h("label",{"class":"md-search"},$.h("span",{"class":"sr"},"Search staff"),$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},$.h("circle",{"cx":"11","cy":"11","r":"7"}),$.h("path",{"d":"M20 20l-3.5-3.5"})),$.h("input",{"type":"search","placeholder":"Search by name or title","value":$.g(s,"q"),"onInput":$.g(s,"onQ")}))," ",$.h("div",{"class":"md-chips md-finder-chips","role":"group","aria-label":"Filter by department"},$.each($.g(s,"filters"),"f",s,function(s){return [$.h("button",{"type":"button","class":"md-chip","onClick":$.g(s,"f.pick"),"aria-pressed":$.g(s,"f.on")},$.g(s,"f.label"))];}))," ")," ",$.h("p",{"class":"md-meta md-count-line","aria-live":"polite"},$.g(s,"countLabel"))," ",$.h("div",{"class":"md-depts"}," ",$.each($.g(s,"groups"),"g",s,function(s){return [" ",$.h("section",{"class":"md-dept","aria-label":$.g(s,"g.name")}," ",$.h("div",{"class":"md-dept-head"},$.h("h2",{"class":"md-d md-h3"},$.g(s,"g.name")),$.h("span",{"class":"md-pill"},$.g(s,"g.count")))," ",$.h("div",{"class":"md-staff-grid"}," ",$.each($.g(s,"g.people"),"p",s,function(s){return [" ",$.h("div",{"class":"md-tile md-staff"}," ",$.h("span",{"class":"md-initials","aria-hidden":"true"},$.g(s,"p.ini"))," ",$.h("div",{"class":"md-staff-t"},$.h("b",{},$.g(s,"p.name")),$.h("span",{},$.g(s,"p.title"))," ",$.h("span",{"class":"md-links"},$.h("a",{"href":"#"},"Email"),$.h("a",{"href":"#"},$.g(s,"p.phone"))))," ")," "];})," ")," ")," "];})," ")," ",($.g(s,"none")?[$.h("div",{"class":"md-tile md-empty"},"No staff match “",$.g(s,"q"),"”. Try a different name or department.")]:null)," ")," ")," ",$.imp("MdFooter",{})," "),
" "
]; }, {"theme":"floodlight","motion":true});
