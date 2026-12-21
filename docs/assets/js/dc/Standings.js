// Generated from Standings.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';

const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { sport: 'mbb' };
    this.root = null;
    this.setRoot = function (el) { self.root = el; };
  }
  componentDidMount() {
    // Reveal its own blocks: a component can mount after the page's observer has run.
    var self = this;
    var root = this.root;
    if (!root) return;
    var els = root.querySelectorAll('[data-io]');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.setAttribute('data-in', ''); }); return; }
    this.io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); obs.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    els.forEach(function (el) { self.io.observe(el); });
  }
  componentWillUnmount() { if (this.io) this.io.disconnect(); }
  renderVals() {
    var self = this;
    var hub = (this.props.context ?? 'home') === 'hub';
    // Northern Lakes Conference (fictional). Conference wins equal losses in every table;
    // Ashcombe's rows match the rest of the site (Men's Basketball 6–1, 2–0 in conference).
    var T = { ASH: ['Ashcombe', 'var(--accent)', 'var(--on-accent)'], HSU: ['Halston State', '#2563EB'], BRK: ['Brookline Tech', '#7C3AED'], PEL: ['Pellham', '#0F766E'],
      RDG: ['Ridgeway', '#1D4ED8'], MAR: ['Marlowe State', '#A16207'], DUN: ['Dunmore', '#9333EA'], KNG: ['Kingsbury', '#475569'] };
    var S = {
      mbb: { label: "Men's Basketball", note: 'Updated Dec 1 · 14 conference games each', rows: [
        ['ASH', 2, 0, 6, 1, 'W3'], ['PEL', 2, 0, 6, 2, 'W4'], ['RDG', 1, 0, 5, 2, 'W2'], ['HSU', 1, 1, 5, 3, 'L1'],
        ['BRK', 1, 1, 4, 4, 'L1'], ['MAR', 1, 1, 3, 4, 'W1'], ['DUN', 0, 2, 3, 5, 'L3'], ['KNG', 0, 3, 2, 6, 'L4']] },
      wbb: { label: "Women's Basketball", note: 'Updated Dec 1 · 14 conference games each', rows: [
        ['RDG', 2, 0, 6, 1, 'W5'], ['ASH', 1, 0, 5, 2, 'W2'], ['HSU', 2, 1, 5, 3, 'W1'], ['PEL', 1, 1, 4, 3, 'L1'],
        ['BRK', 1, 1, 4, 4, 'W1'], ['MAR', 1, 1, 3, 4, 'L2'], ['DUN', 0, 2, 2, 5, 'L3'], ['KNG', 0, 2, 1, 6, 'L4']] },
      vb: { label: 'Volleyball', note: 'Final regular season · Ashcombe are regular-season champions', rows: [
        ['ASH', 13, 1, 22, 6, 'W9'], ['HSU', 11, 3, 19, 9, 'W2'], ['RDG', 9, 5, 17, 11, 'L1'], ['PEL', 8, 6, 15, 13, 'W1'],
        ['BRK', 6, 8, 12, 15, 'L2'], ['MAR', 5, 9, 10, 17, 'W1'], ['DUN', 3, 11, 7, 20, 'L4'], ['KNG', 1, 13, 4, 23, 'L6']] },
      fb: { label: 'Football', note: 'Final regular season · Conference final Dec 5', rows: [
        ['ASH', 6, 1, 9, 2, 'W5'], ['HSU', 5, 2, 7, 4, 'L1'], ['RDG', 5, 2, 7, 4, 'W2'], ['PEL', 4, 3, 6, 5, 'W1'],
        ['BRK', 3, 4, 5, 6, 'L2'], ['MAR', 2, 5, 4, 7, 'L1'], ['DUN', 2, 5, 3, 8, 'W1'], ['KNG', 1, 6, 2, 9, 'L5']] }
    };
    var key = hub ? 'mbb' : this.state.sport;
    var d = S[key];
    var lead = d.rows[0];
    var rows = d.rows.map(function (r, i) {
      var gb = ((lead[1] - r[1]) + (r[2] - lead[2])) / 2;
      var gp = r[1] + r[2];
      return { rank: i + 1, ab: r[0], name: T[r[0]][0], col: T[r[0]][1], ink: T[r[0]][2] || '#FFFFFF', conf: r[1] + '–' + r[2], ovr: r[3] + '–' + r[4],
        gb: gb === 0 ? '—' : String(gb), pct: gp ? (r[1] / gp).toFixed(3).replace(/^0/, '') : '.000', strk: r[5],
        strkCls: r[5].charAt(0) === 'W' ? 'st-w' : 'st-l', cls: r[0] === 'ASH' ? 'st-row is-us' : 'st-row' };
    });
    var order = ['mbb', 'wbb', 'vb', 'fb'];
    return {
      setRoot: this.setRoot,
      isHome: !hub, isHub: hub,
      secCls: hub ? 'pg-sec standings is-hub' : 'standings',
      wrapCls: hub ? 'st-inset' : 'wrap',
      hId: hub ? 'st-title-hub' : 'st-title-home',
      caption: 'Northern Lakes Conference standings, ' + d.label,
      note: d.note,
      rows: rows,
      sports: order.map(function (k) {
        var on = k === key;
        return { label: S[k].label, on: on ? 'true' : 'false', cls: on ? 'is-on' : '', pick: function () { self.setState({ sport: k }); } };
      })
    };
  }
}
return Component;
})(DCLogic);
export default define("Standings", Component, function (s) { return [
" ",
" ",
$.h("section",{"class":$.g(s,"secCls"),"id":"standings","aria-labelledby":$.g(s,"hId"),"ref":$.g(s,"setRoot")}," ",$.h("div",{"class":$.g(s,"wrapCls")}," ",($.g(s,"isHome")?[" ",$.h("div",{"class":"sec-head","data-io":""}," ",$.h("div",{}," ",$.h("span",{"class":"eyebrow"},"Northern Lakes Conference")," ",$.h("h2",{"class":"sec-title display rv-up","id":"st-title-home"},$.h("span",{},"Standings"))," ",$.h("a",{"href":"#","class":"pby rv","style":"--d: 1"},$.h("span",{},"Presented by"),$.h("svg",{"class":"logo","viewBox":"0 0 182.2 48","role":"img","aria-label":"Halcyon Credit Union"},$.h("use",{"href":"../assets/logos.svg#sp-halcyon"})))," ")," ",$.h("div",{"class":"seg","role":"group","aria-label":"Sport"}," ",$.each($.g(s,"sports"),"s",s,function(s){return [$.h("button",{"type":"button","class":$.g(s,"s.cls"),"onClick":$.g(s,"s.pick"),"aria-pressed":$.g(s,"s.on")},$.g(s,"s.label"))];})," ")," ")," "]:null)," ",($.g(s,"isHub")?[" ",$.h("div",{"class":"h-row"}," ",$.h("div",{"class":"rv"},$.h("span",{"class":"eyebrow"},"Northern Lakes Conference"),$.h("h2",{"class":"h2","id":"st-title-hub"},"Conference standings")," ",$.h("a",{"href":"#","class":"pby"},$.h("span",{},"Presented by"),$.h("svg",{"class":"logo","viewBox":"0 0 182.2 48","role":"img","aria-label":"Halcyon Credit Union"},$.h("use",{"href":"../assets/logos.svg#sp-halcyon"}))))," ",$.h("a",{"href":"#","class":"more"},"Full standings ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," "]:null)," ",$.h("div",{"class":"st-box","data-io":""}," ",$.h("div",{"class":"tbl-wrap rv"}," ",$.h("table",{"class":"tbl st-tbl"}," ",$.h("caption",{"class":"sr"},$.g(s,"caption"))," ",$.h("thead",{},$.h("tr",{},$.h("th",{"scope":"col","class":"st-rank"},"#"),$.h("th",{"scope":"col"},"Team"),$.h("th",{"scope":"col","class":"num"},"Conf."),$.h("th",{"scope":"col","class":"num st-gb"},"GB"),$.h("th",{"scope":"col","class":"num st-pct"},"Pct."),$.h("th",{"scope":"col","class":"num"},"Overall"),$.h("th",{"scope":"col","class":"num st-strk"},"Streak")))," ",$.h("tbody",{}," ",$.each($.g(s,"rows"),"r",s,function(s){return [$.h("tr",{"class":$.g(s,"r.cls")},$.h("td",{"class":"st-rank"},$.g(s,"r.rank")),$.h("td",{},$.h("span",{"class":"st-team"},$.h("span",{"class":"st-crest","style":$.cat(["background: ",$.g(s,"r.col"),"; color: ",$.g(s,"r.ink")]),"aria-hidden":"true"},$.g(s,"r.ab")),$.h("b",{},$.g(s,"r.name")))),$.h("td",{"class":"num"},$.h("b",{},$.g(s,"r.conf"))),$.h("td",{"class":"num st-gb"},$.g(s,"r.gb")),$.h("td",{"class":"num st-pct"},$.g(s,"r.pct")),$.h("td",{"class":"num"},$.g(s,"r.ovr")),$.h("td",{"class":"num st-strk"},$.h("span",{"class":$.g(s,"r.strkCls")},$.g(s,"r.strk"))))];})," ")," ")," ")," ",$.h("div",{"class":"st-foot rv","style":"--d: 1"},$.h("span",{},$.g(s,"note")),$.h("a",{"href":"#","class":"more st-full"},"Full standings ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ")," ")," "),
" "
]; }, {"context":"home"});
