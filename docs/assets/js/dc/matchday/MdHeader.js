// Generated from MdHeader.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';

const Component = (function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: null };
    this.timer = null;
  }
  componentWillUnmount() { clearTimeout(this.timer); }
  renderVals() {
    var self = this;
    var open = this.state.open;
    var current = this.props.current ?? 'home';
    var clear = function () { clearTimeout(self.timer); };
    var set = function (v) { clear(); self.setState({ open: v }); };
    var mouse = function (e) { return !e || !e.pointerType || e.pointerType === 'mouse'; };
    var link = function (n) { return n === 'Basketball' ? 'Sport.dc.html' : '#'; };
    var mens = ['Baseball', 'Basketball', 'Cross Country', 'Football', 'Golf', 'Soccer', 'Swimming & Diving', 'Track & Field'];
    var womens = ['Basketball', 'Cross Country', 'Golf', 'Lacrosse', 'Soccer', 'Softball', 'Swimming & Diving', 'Tennis', 'Track & Field', 'Volleyball'];
    var tab = function (k) { return 'md-tab' + (current === k ? ' is-on' : ''); };
    return {
      mens: mens.map(function (n) { return { name: n, href: link(n) }; }),
      womens: womens.map(function (n) { return { name: n, href: '#' }; }),
      megaOpen: open === 'mega' ? 'true' : 'false',
      megaCls: 'md-mega' + (open === 'mega' ? ' is-open' : ''),
      sportsBtn: 'md-nbtn' + (open === 'mega' ? ' is-open' : '') + (current === 'sports' ? ' is-on' : ''),
      cScores: current === 'scores' ? 'page' : null, cNews: current === 'news' ? 'page' : null, cFac: current === 'facilities' ? 'page' : null,
      cStaff: current === 'staff' ? 'page' : null, cTickets: current === 'tickets' ? 'page' : null,
      sheetOpen: open === 'sheet' ? 'true' : 'false',
      sheetHidden: open === 'sheet' ? 'false' : 'true',
      sheetTab: open === 'sheet' ? '0' : '-1',
      sheetCls: 'md-sheet' + (open === 'sheet' ? ' is-open' : ''),
      scrimCls: 'md-scrim-page' + (open ? ' is-on' : ''),
      toggleMega: function () { set(self.state.open === 'mega' ? null : 'mega'); },
      toggleSheet: function () { set(self.state.open === 'sheet' ? null : 'sheet'); },
      // Hover intent for a mouse only: open after 120 ms, close 200 ms after the pointer leaves.
      hoverMega: function (e) { if (!mouse(e)) return; clear(); if (self.state.open === 'mega') return; self.timer = setTimeout(function () { self.setState({ open: 'mega' }); }, 120); },
      hoverOff: function (e) { if (!mouse(e)) return; clear(); if (self.state.open !== 'mega') return; self.timer = setTimeout(function () { self.setState({ open: null }); }, 200); },
      keep: clear,
      leave: function (e) { if (!mouse(e) || self.state.open !== 'mega') { clear(); return; } clear(); self.timer = setTimeout(function () { self.setState({ open: null }); }, 200); },
      closeAll: function () { set(null); },
      onKey: function (e) { if (e.key === 'Escape' && self.state.open) set(null); },
      tHome: tab('home'), tScores: tab('scores'), tSports: tab('sports'), tNews: tab('news'), tTickets: tab('tickets')
    };
  }
}
return Component;
})(DCLogic);
export default define("MdHeader", Component, function (s) { return [
" ",
" ",
$.h("div",{"class":"md-headwrap","onKeyDown":$.g(s,"onKey")}," ",$.h("header",{"class":"md-head","onPointerLeave":$.g(s,"leave")}," ",$.h("div",{"class":"md-wrap md-head-in"}," ",$.h("a",{"href":"Main.dc.html","class":"md-brand","aria-label":"Ashcombe Ravens Athletics home"}," ",$.h("span",{"class":"md-mark","aria-hidden":"true"},"A")," ",$.h("span",{},$.h("b",{"class":"md-d"},"Ashcombe"),$.h("small",{},"Ravens Athletics"))," ")," ",$.h("nav",{"class":"md-nav","aria-label":"Main"}," ",$.h("button",{"type":"button","class":$.g(s,"sportsBtn"),"aria-expanded":$.g(s,"megaOpen"),"aria-controls":"md-mega","onClick":$.g(s,"toggleMega"),"onPointerEnter":$.g(s,"hoverMega")},"Sports ",$.h("svg",{"width":"12","height":"12","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M6 9l6 6 6-6"})))," ",$.h("a",{"href":"Schedule.dc.html","aria-current":$.g(s,"cScores"),"onPointerEnter":$.g(s,"hoverOff")},"Scores & schedule")," ",$.h("a",{"href":"News.dc.html","aria-current":$.g(s,"cNews"),"onPointerEnter":$.g(s,"hoverOff")},"News")," ",$.h("a",{"href":"Facilities.dc.html","aria-current":$.g(s,"cFac"),"onPointerEnter":$.g(s,"hoverOff")},"Facilities")," ",$.h("a",{"href":"Staff.dc.html","aria-current":$.g(s,"cStaff"),"onPointerEnter":$.g(s,"hoverOff")},"Staff")," ")," ",$.h("div",{"class":"md-head-act"}," ",$.h("button",{"type":"button","class":"md-icon","aria-label":"Search"},$.h("svg",{"width":"18","height":"18","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","aria-hidden":"true"},$.h("circle",{"cx":"11","cy":"11","r":"7"}),$.h("path",{"d":"M20 20l-3.5-3.5"})))," ",$.h("a",{"href":"Tickets.dc.html","class":"md-btn md-hide-sm","aria-current":$.g(s,"cTickets")},"Tickets")," ")," ")," ",$.h("div",{"class":$.g(s,"megaCls"),"id":"md-mega","onPointerEnter":$.g(s,"keep")}," ",$.h("div",{"class":"md-mega-in"}," ",$.h("div",{},$.h("h3",{},"Men's sports"),$.h("div",{"class":"md-mlist"},$.each($.g(s,"mens"),"s",s,function(s){return [$.h("a",{"href":$.g(s,"s.href")},$.g(s,"s.name"))];})))," ",$.h("div",{},$.h("h3",{},"Women's sports"),$.h("div",{"class":"md-mlist"},$.each($.g(s,"womens"),"s",s,function(s){return [$.h("a",{"href":$.g(s,"s.href")},$.g(s,"s.name"))];})))," ",$.h("a",{"href":"Sport.dc.html","class":"md-tile md-acc md-pad md-mfeat"}," ",$.h("span",{"class":"md-meta"},"Men's Basketball · 2026–27")," ",$.h("span",{"class":"md-num md-record"},"6–1")," ",$.h("span",{"style":"font-weight: 600"},"2–0 in conference")," ",$.h("span",{"class":"md-btn ghost","style":"margin-top: 10px"},"Team hub ",$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))," ")," ")," ")," ")," ",$.h("div",{"class":$.g(s,"scrimCls"),"aria-hidden":"true","onClick":$.g(s,"closeAll")})," ",$.h("div",{"class":$.g(s,"sheetCls"),"id":"md-sheet","role":"dialog","aria-modal":"false","aria-label":"Sports","aria-hidden":$.g(s,"sheetHidden")}," ",$.h("div",{"class":"md-sheet-top"},$.h("b",{"class":"md-d","style":"font-size: 26px"},"All sports"),$.h("button",{"type":"button","class":"md-icon","aria-label":"Close sports","onClick":$.g(s,"closeAll")},$.h("svg",{"width":"16","height":"16","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.4","stroke-linecap":"round","aria-hidden":"true"},$.h("path",{"d":"M6 6l12 12M18 6L6 18"}))))," ",$.h("h3",{},"Men's sports")," ",$.h("div",{"class":"md-mlist"},$.each($.g(s,"mens"),"s",s,function(s){return [$.h("a",{"href":$.g(s,"s.href"),"tabindex":$.g(s,"sheetTab")},$.g(s,"s.name"))];}))," ",$.h("h3",{},"Women's sports")," ",$.h("div",{"class":"md-mlist"},$.each($.g(s,"womens"),"s",s,function(s){return [$.h("a",{"href":$.g(s,"s.href"),"tabindex":$.g(s,"sheetTab")},$.g(s,"s.name"))];}))," ")," ",$.h("nav",{"class":"md-tabbar","aria-label":"App"}," ",$.h("a",{"href":"Main.dc.html","class":$.g(s,"tHome")},$.h("svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"})),$.h("span",{},"Home"))," ",$.h("a",{"href":"Schedule.dc.html","class":$.g(s,"tScores")},$.h("svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M4 5h16v14H4zM12 5v14M4 12h16"})),$.h("span",{},"Scores"))," ",$.h("button",{"type":"button","class":$.g(s,"tSports"),"aria-expanded":$.g(s,"sheetOpen"),"aria-controls":"md-sheet","onClick":$.g(s,"toggleSheet")},$.h("svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("circle",{"cx":"12","cy":"12","r":"9"}),$.h("path",{"d":"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})),$.h("span",{},"Sports"))," ",$.h("a",{"href":"News.dc.html","class":$.g(s,"tNews")},$.h("svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M5 4h11v16H5zM16 8h3v10a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h3"})),$.h("span",{},"News"))," ",$.h("a",{"href":"Tickets.dc.html","class":$.g(s,"tTickets")},$.h("svg",{"width":"22","height":"22","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},$.h("path",{"d":"M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3zM14 4v12"})),$.h("span",{},"Tickets"))," ")," "),
" "
]; }, {"current":"home"});
