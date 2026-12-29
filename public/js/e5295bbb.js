(function(){
/* Prices by region, edited in the CRM: hourly rate per currency, permanent fee in %, EOR fee in USD. null = on request */
var DATA=JSON.parse(document.getElementById('pricingData').textContent),RATE={},REG={};
DATA.regions.forEach(function(r){var no=r.on_request;RATE[r.code]=no?null:{EUR:r.hourly_eur,USD:r.hourly_usd,GBP:r.hourly_gbp};REG[r.code]={name:r.name,p:no?null:r.permanent_fee,e:no?null:r.eor_usd}});
/* EOR fees are in USD, converted at the same rate as in currency.js */
var FX={USD:1,EUR:99/108,GBP:83/108},SYM={USD:'$',EUR:'€',GBP:'£'};
function tp(k){var r=RATE[k];return r?Math.round(r[CUR]*160/100)*100-1:null}
function tmm(){var a=Object.keys(RATE).map(tp).filter(function(x){return x!=null});return [Math.min.apply(0,a),Math.max.apply(0,a)]}
var CUR='USD';try{var saved=sessionStorage.getItem('rb-currency');if(FX.hasOwnProperty(saved))CUR=saved}catch(e){}
var KEY='all';
function q(s){return document.querySelector(s)}function qa(s){return [].slice.call(document.querySelectorAll(s))}
function fm(n){return SYM[CUR]+Math.round(n).toLocaleString('en-US')}
function cv(usd){return usd*FX[CUR]}
function rates(){return Object.keys(RATE).filter(function(x){return RATE[x]}).map(function(x){return RATE[x][CUR]})}
function mm(f){var a=Object.keys(REG).map(function(x){return REG[x][f]}).filter(function(x){return x!=null});return [Math.min.apply(0,a),Math.max.apply(0,a)]}
function set(k){KEY=k;var all=k==='all',r,v,onreq=!all&&!RATE[k];
 if(all){var c=rates(),t=tmm(),p=mm('p'),e=mm('e');var cl=Math.min.apply(0,c),ch=Math.max.apply(0,c);
  v={c:fm(cl),t:fm(t[0]),p:p[0]+'%',e:fm(cv(e[0]))};
  r={all:true,cur:CUR,sym:SYM[CUR],fx:FX[CUR],lo:{c:cl,t:t[0],p:p[0],e:cv(e[0])},hi:{c:ch,t:t[1],p:p[1],e:cv(e[1])}}}
 else if(onreq){v={c:'On request',t:'On request',p:'On request',e:'On request'};r={onreq:true,name:REG[k].name,cur:CUR,sym:SYM[CUR],fx:FX[CUR]}}
 else{var g=REG[k];v={c:fm(RATE[k][CUR]),t:fm(tp(k)),p:g.p+'%',e:fm(cv(g.e))};r={cur:CUR,sym:SYM[CUR],fx:FX[CUR],c:RATE[k][CUR],t:tp(k),p:g.p,e:cv(g.e)}}
 var cm=q('.pr-card[data-k="contract"] .pr-price small');if(cm){if(!cm.dataset.o)cm.dataset.o=cm.textContent;cm.textContent=onreq?'':cm.dataset.o}
 var map={contract:'c',teams:'t',permanent:'p',eor:'e'};
 Object.keys(map).forEach(function(card){var s=q('.pr-card[data-k="'+card+'"] .pr-price strong');if(s){s.textContent=v[map[card]];s.classList.toggle('rng',onreq)}var sm=q('.pr-card[data-k="'+card+'"] .pr-price small');if(sm&&card!=='contract'){if(sm.dataset.o==null)sm.dataset.o=sm.textContent;sm.textContent=onreq?'':sm.dataset.o}var u=q('.pr-card[data-k="'+card+'"] .pr-price span');if(u){if(u.dataset.o==null)u.dataset.o=u.textContent;u.textContent=onreq?'':u.dataset.o}});
 qa('[data-rp]').forEach(function(el){el.textContent=(all&&el.dataset.rp==='c'?(DATA.from+' ').trimStart():'')+v[el.dataset.rp]});
 qa('[data-cmin]').forEach(function(el){el.textContent=fm(Math.min.apply(0,rates()))});
 qa('[data-usd]').forEach(function(el){el.textContent=fm(cv(+el.dataset.usd))});
 qa('#prRegion button').forEach(function(b){b.classList.toggle('on',b.dataset.r===k)});
 var sel=q('#eReg');if(sel)sel.value=k;
 if(window.prSetRegion)window.prSetRegion(r);}
qa('#prRegion button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.r)})});
/* chosen in the header menu or the currency bar, see currency.js */
addEventListener('rbcur',function(e){CUR=e.detail;set(KEY)});
var sel=q('#eReg');if(sel)sel.addEventListener('change',function(){set(sel.value)});
set('all');})();
