// Generated from SportNav.dc.html — do not edit by hand.
import { DCLogic, define, $ } from './runtime.js';

const Component = (function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var a = this.props.active ?? 'home';
    var t = function (k) { return a === k ? 'stab is-on' : 'stab'; };
    var c = function (k) { return a === k ? 'page' : 'false'; };
    return {
      tHome: t('home'), tSchedule: t('schedule'), tRoster: t('roster'), tStats: t('stats'), tNews: t('news'),
      aHome: c('home'), aSchedule: c('schedule'), aRoster: c('roster'), aStats: c('stats'), aNews: c('news')
    };
  }
}
return Component;
})(DCLogic);
export default define("SportNav", Component, function (s) { return [
" ",
" ",
$.h("section",{"class":"sb","style":"font-family: var(--f-body); color: #F3EFE6","aria-label":"Men's Basketball"}," ",$.h("div",{"class":"orbs","aria-hidden":"true"},$.h("span",{"class":"orb warm a o-1"}),$.h("span",{"class":"orb cool b o-2"}))," ",$.h("div",{"class":"wrap"}," ",$.h("nav",{"class":"crumbs","aria-label":"Breadcrumb"},$.h("a",{"href":"Main.dc.html"},"Home"),$.h("i",{},"/"),$.h("a",{"href":"Sports.dc.html"},"Sports"),$.h("i",{},"/"),$.h("span",{},"Men's Basketball"))," ",$.h("div",{"class":"sb-row"}," ",$.h("div",{}," ",$.h("h1",{"class":"sb-title display"},"Men's Basketball")," ",$.h("div",{"class":"sb-meta"},$.h("span",{},"2026–27 season"),$.h("span",{},$.h("b",{},"6–1")," overall"),$.h("span",{},$.h("b",{},"2–0")," conference"),$.h("span",{},"Head coach ",$.h("b",{},"Dana Whitfield")))," ")," ",$.h("a",{"href":"Schedule.dc.html","class":"next-mini"}," ",$.h("span",{"class":"tcrest","style":"background: #0F766E; color: #FFFFFF"},"PEL")," ",$.h("span",{},$.h("span",{"class":"nm-k"},"Next game"),$.h("span",{"class":"nm-t"},"vs. Pellham"),$.h("span",{"class":"nm-m"},"Wed, Dec 9 · 7:00 PM · Harmon Fieldhouse"))," ")," ")," ",$.h("nav",{"class":"stabs","aria-label":"Men's Basketball sections"}," ",$.h("a",{"href":"Sport.dc.html","class":$.g(s,"tHome"),"aria-current":$.g(s,"aHome")},"Overview")," ",$.h("a",{"href":"Schedule.dc.html","class":$.g(s,"tSchedule"),"aria-current":$.g(s,"aSchedule")},"Schedule")," ",$.h("a",{"href":"Roster.dc.html","class":$.g(s,"tRoster"),"aria-current":$.g(s,"aRoster")},"Roster")," ",$.h("a",{"href":"Stats.dc.html","class":$.g(s,"tStats"),"aria-current":$.g(s,"aStats")},"Stats")," ",$.h("a",{"href":"News.dc.html","class":$.g(s,"tNews"),"aria-current":$.g(s,"aNews")},"News")," ",$.h("a",{"href":"Coach.dc.html","class":"stab"},"Coaches")," ",$.h("a",{"href":"Tickets.dc.html","class":"stab"},"Tickets")," ",$.h("a",{"href":"#","class":"stab"},"Archives")," ")," ")," "),
" "
]; }, {"active":"home"});
