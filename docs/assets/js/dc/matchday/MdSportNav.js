// Generated from MdSportNav.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';

const Component = (function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var a = this.props.active ?? 'home';
    var on = function (k) { return a === k ? 'page' : null; };
    return { aHome: on('home'), aSchedule: on('schedule'), aRoster: on('roster'), aStats: on('stats'), aNews: on('news'), aCoach: on('coach') };
  }
}
return Component;
})(DCLogic);
export default define("MdSportNav", Component, function (s) { return [
" ",
" ",
$.h("section",{"class":"md-sq","aria-label":"Men's Basketball"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("nav",{"class":"md-crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("span",{"aria-hidden":"true"},"/"),$.h("a",{"href":"Sports.dc.html"},"Sports"),$.h("span",{"aria-hidden":"true"},"/"),$.h("span",{},"Men's Basketball"))," ",$.h("div",{"class":"md-tile md-sq-card"}," ",$.h("div",{"class":"md-sq-id"}," ",$.h("span",{"class":"md-mark","aria-hidden":"true"},"A")," ",$.h("div",{}," ",$.h("h1",{"class":"md-d"},"Men's Basketball")," ",$.h("div",{"class":"md-chiprow"},$.h("span",{},"2026–27 season"),$.h("span",{},$.h("b",{},"6–1")," overall"),$.h("span",{},$.h("b",{},"2–0")," conference"),$.h("span",{},"Head coach ",$.h("b",{},"Dana Whitfield")))," ")," ")," ",$.h("a",{"href":"Schedule.dc.html","class":"md-sq-next"}," ",$.h("span",{"class":"md-crest lg","style":"background: #0F766E","aria-hidden":"true"},"PEL")," ",$.h("span",{},$.h("small",{},"Next game"),$.h("b",{},"vs. Pellham"),$.h("small",{},"Wed, Dec 9 · 7:00 PM · Harmon Fieldhouse"))," ")," ")," ")," ",$.h("div",{"class":"md-tabs"}," ",$.h("div",{"class":"md-wrap"}," ",$.h("nav",{"aria-label":"Men's Basketball sections"}," ",$.h("a",{"href":"Sport.dc.html","aria-current":$.g(s,"aHome")},"Overview")," ",$.h("a",{"href":"Schedule.dc.html","aria-current":$.g(s,"aSchedule")},"Schedule")," ",$.h("a",{"href":"Roster.dc.html","aria-current":$.g(s,"aRoster")},"Roster")," ",$.h("a",{"href":"Stats.dc.html","aria-current":$.g(s,"aStats")},"Stats")," ",$.h("a",{"href":"News.dc.html","aria-current":$.g(s,"aNews")},"News")," ",$.h("a",{"href":"Coach.dc.html","aria-current":$.g(s,"aCoach")},"Coaches")," ",$.h("a",{"href":"Tickets.dc.html"},"Tickets")," ",$.h("a",{"href":"#"},"Archives")," ")," ")," ")," "),
" "
]; }, {"active":"home"});
