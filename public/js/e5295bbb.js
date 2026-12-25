(function(){
/* Hourly contract rates by engineer location, per currency (price chart, Dec 2026). null = on request */
var RATE={de:{EUR:99,USD:108,GBP:83},uk:{EUR:79,USD:86,GBP:66},ee:{EUR:49,USD:54,GBP:41},us:{EUR:99,USD:108,GBP:83},latam:{EUR:39,USD:43,GBP:33},"in":{EUR:23,USD:25,GBP:19},sea:{EUR:35,USD:38,GBP:30},mena:null};
/* Other plan prices are USD bases, converted at the chart's rate (EUR 99/108, GBP 83/108) */
var FX={USD:1,EUR:99/108,GBP:83/108},SYM={USD:'$',EUR:'€',GBP:'£'};
var REG={de:{t:17299,p:12,e:549},uk:{t:13799,p:12,e:499},ee:{t:8699,p:10,e:349},us:{t:17299,p:15,e:599},latam:{t:6899,p:10,e:299},"in":{t:3999,p:9,e:199},sea:{t:6099,p:9,e:249},mena:{t:null,p:null,e:null}};
function tp(k){var r=RATE[k];return r?Math.round(r[CUR]*160/100)*100-1:null}
function tmm(){var a=Object.keys(RATE).map(tp).filter(function(x){return x!=null});return [Math.min.apply(0,a),Math.max.apply(0,a)]}
function guess(){try{var l=(navigator.language||'').toLowerCase(),tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||'');
 if(/^en-gb/.test(l)||/Europe\/London/.test(tz))return 'GBP';
 if(/^en-us/.test(l)&&/^America\//.test(tz))return 'USD';
 if(/^Europe\//.test(tz))return 'EUR';
 if(/^America\//.test(tz))return 'USD';}catch(e){}return 'USD'}
var CUR='USD';
var KEY='all';
function q(s){return document.querySelector(s)}function qa(s){return [].slice.call(document.querySelectorAll(s))}
function fm(n){return SYM[CUR]+Math.round(n).toLocaleString('en-US')}
function cv(usd){return usd*FX[CUR]}
function rates(){return Object.keys(RATE).filter(function(x){return RATE[x]}).map(function(x){return RATE[x][CUR]})}
function mm(f){var a=Object.keys(REG).map(function(x){return REG[x][f]}).filter(function(x){return x!=null});return [Math.min.apply(0,a),Math.max.apply(0,a)]}
function set(k){KEY=k;var all=k==='all',r,v,onreq=k==='mena';
 if(all){var c=rates(),t=tmm(),p=mm('p'),e=mm('e');var cl=Math.min.apply(0,c),ch=Math.max.apply(0,c);
  v={c:fm(cl),t:fm(t[0]),p:p[0]+'%',e:fm(cv(e[0]))};
  r={all:true,cur:CUR,sym:SYM[CUR],fx:FX[CUR],lo:{c:cl,t:t[0],p:p[0],e:cv(e[0])},hi:{c:ch,t:t[1],p:p[1],e:cv(e[1])}}}
 else if(onreq){v={c:'On request',t:'On request',p:'On request',e:'On request'};r={onreq:true,cur:CUR,sym:SYM[CUR],fx:FX[CUR]}}
 else{var g=REG[k];v={c:fm(RATE[k][CUR]),t:fm(tp(k)),p:g.p+'%',e:fm(cv(g.e))};r={cur:CUR,sym:SYM[CUR],fx:FX[CUR],c:RATE[k][CUR],t:tp(k),p:g.p,e:cv(g.e)}}
 var cm=q('.pr-card[data-k="contract"] .pr-price small');if(cm){if(!cm.dataset.o)cm.dataset.o=cm.textContent;cm.textContent=all?'Starts From':(onreq?'':cm.dataset.o)}
 var map={contract:'c',teams:'t',permanent:'p',eor:'e'};
 Object.keys(map).forEach(function(card){var s=q('.pr-card[data-k="'+card+'"] .pr-price strong');if(s){s.textContent=v[map[card]];s.classList.toggle('rng',onreq)}var sm=q('.pr-card[data-k="'+card+'"] .pr-price small');if(sm&&card!=='contract'){if(sm.dataset.o==null)sm.dataset.o=sm.textContent;sm.textContent=onreq?'':sm.dataset.o}var u=q('.pr-card[data-k="'+card+'"] .pr-price span');if(u){if(u.dataset.o==null)u.dataset.o=u.textContent;u.textContent=onreq?'':u.dataset.o}});
 qa('[data-rp]').forEach(function(el){el.textContent=(all&&el.dataset.rp==='c'?'Starts From ':'')+v[el.dataset.rp]});
 qa('[data-cmin]').forEach(function(el){el.textContent=fm(Math.min.apply(0,rates()))});
 qa('[data-usd]').forEach(function(el){el.textContent=fm(cv(+el.dataset.usd))});
 qa('#prRegion button').forEach(function(b){b.classList.toggle('on',b.dataset.r===k)});
 qa('#prCur button,.pr-cur-sn button').forEach(function(b){b.classList.toggle('on',b.dataset.c===CUR)});
 var sel=q('#eReg');if(sel)sel.value=k;
 if(window.prSetRegion)window.prSetRegion(r);}
qa('#prRegion button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.r)})});
qa('#prCur button,.pr-cur-sn button').forEach(function(b){b.addEventListener('click',function(){CUR=b.dataset.c;set(KEY)})});
var sel=q('#eReg');if(sel)sel.addEventListener('change',function(){set(sel.value)});
set('all');})();
