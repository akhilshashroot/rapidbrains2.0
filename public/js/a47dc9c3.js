(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* ---------- estimator ---------- */
var RB=[21.5,28,37,48.5],R=RB.slice(),L=['junior','mid-level','senior','lead'],FEE=.09,TEAM=3999,EOR=199,svc='contract',lvl=1,hrs=160;
var SYMB='$',CFX=1,ONREQ=false;function money(n){return SYMB+Math.round(n).toLocaleString('en-US')}
var INC={contract:['Professional\'s pay and vetting','Payroll, taxes and compliance','Account manager and free replacement'],
 teams:['A vetted team that works only on your product','Payroll and compliance for every member','Account manager and one monthly invoice'],
 permanent:['Search, screening and assessment','Interview and offer support','Replacement guarantee'],
 eor:['Local employment contract','Payroll, taxes and benefits admin','Compliance and offboarding']};
var RNG=null;
function calc(){if(ONREQ){$$('.pr-f').forEach(function(f){f.hidden=f.dataset.for.split(' ').indexOf(svc)<0});$('#eLab').textContent='MENA pricing';$('#eOut').textContent='On request';$('#eSub').textContent='Rates for talent based in MENA are quoted per role. Book a call for a quote.';$('#eInc').innerHTML=INC[svc].map(function(x){return '<li>'+x+'</li>'}).join('');return}if(RNG&&svc!=='contract'){var k2=[R,FEE,EOR];R=RNG.lo.R;FEE=RNG.lo.FEE;EOR=RNG.lo.EOR;calc1();R=k2[0];FEE=k2[1];EOR=k2[2];return}if(RNG){var keep=[R,FEE,TEAM,EOR];R=RNG.lo.R;FEE=RNG.lo.FEE;EOR=RNG.lo.EOR;calc1();var a=$('#eOut').textContent.replace('From ','');R=RNG.hi.R;FEE=RNG.hi.FEE;EOR=RNG.hi.EOR;calc1();var b=$('#eOut').textContent.replace('From ','');$('#eOut').innerHTML='<span style="font-size:12px;font-weight:500;letter-spacing:0;margin-right:6px;white-space:nowrap">Starts From</span>'+a;if(svc==='permanent')$('#eSub').textContent=Math.round(RNG.lo.FEE*100)+'–'+Math.round(RNG.hi.FEE*100)+'% of a '+money(+$('#eS').value)+' annual gross base salary, by location. No monthly fees.';if(svc==='eor'){var n2=+$('#eN').value;$('#eSub').textContent=n2+' employee'+(n2>1?'s':'')+' at '+money(RNG.lo.EOR)+'–'+Math.round(RNG.hi.EOR)+' each, by location, plus their salary and employer costs'}R=keep[0];FEE=keep[1];TEAM=keep[2];EOR=keep[3];return}calc1()}
function calc1(){var eN=$('#eN');eN.min=svc==='eor'?10:1;eN.max=svc==='eor'?50:20;if(svc==='eor'&&+eN.value<10)eN.value=10;if(svc!=='eor'&&+eN.value>20)eN.value=20;var n=+$('#eN').value,s=+$('#eS').value,out,sub,lab='Estimated monthly cost';
 $('#eNv').textContent=n;$('#eSv').textContent=money(s);
 $$('.pr-f').forEach(function(f){f.hidden=f.dataset.for.split(' ').indexOf(svc)<0});
 if(svc==='contract'){out=R[lvl]*hrs;sub='1 '+L[lvl]+' professional, '+(hrs===160?'full-time':'part-time')+', all-inclusive'}
 else if(svc==='teams'){out=R[lvl]*160*n;sub=n+' '+L[lvl]+' team member'+(n>1?'s':'')+', full-time, all-inclusive'}
 else if(svc==='permanent'){out=s*FEE;lab='One-time fee, paid on hire';sub=Math.round(FEE*100)+'% of a '+money(s)+' annual gross base salary. No monthly fees.'}
 else {out=EOR*n;lab='Monthly EOR fee';sub=n+' employee'+(n>1?'s':'')+' at '+money(EOR)+' each, plus their salary and employer costs'}
 $('#eLab').textContent=lab;$('#eOut').textContent=(svc==='teams'?'From ':'')+money(out);$('#eSub').textContent=sub;
 $('#eInc').innerHTML=INC[svc].map(function(x){return '<li>'+x+'</li>'}).join('');}
function seg(id,cb){$$('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){$$('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b)});cb(b.dataset.v);calc()})})}
seg('eSvc',function(v){svc=v});seg('eLvl',function(v){lvl=+v});seg('eHrs',function(v){hrs=+v});
['eN','eS'].forEach(function(id){$('#'+id).addEventListener('input',calc)});
window.prSetRegion=function(r){SYMB=r.sym||'$';CFX=r.fx||1;ONREQ=!!r.onreq;TEAM=3999*CFX;var M=[1,1.3,1.72,2.26];if(r.all){RNG={lo:{R:M.map(function(x){return x*r.lo.c}),FEE:r.lo.p/100,EOR:r.lo.e},hi:{R:M.map(function(x){return x*r.hi.c}),FEE:r.hi.p/100,EOR:r.hi.e}}}else if(r.onreq){RNG=null}else{RNG=null;R=M.map(function(x){return x*r.c});FEE=r.p/100;EOR=r.e}calc()};
calc();
})();

