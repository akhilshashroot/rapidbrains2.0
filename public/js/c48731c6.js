const IMG = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`;
// Indicative country data. Employer costs are approximate statutory contributions; replace with approved figures.
const RATES = {
  europe:{label:'Europe',img:IMG('1497366754035-f200968a6e72'),desc:'Local contracts across the EU and UK, in local currency.',roles:[
    ['Germany',['EUR','Social insurance'],'~21%','Up to 6 months','5–10'],
    ['Netherlands',['EUR','Holiday allowance'],'~25%','Up to 2 months','5–10'],
    ['Poland',['PLN','ZUS contributions'],'~20%','Up to 3 months','5–8'],
    ['Portugal',['EUR','13th & 14th salary'],'~24%','Up to 180 days','5–8'],
    ['Spain',['EUR','Extra payments'],'~31%','Up to 6 months','5–10'],
    ['United Kingdom',['GBP','PAYE, pension'],'~15%','Contractual','5–8']]},
  asia:{label:'Asia-Pacific',img:IMG('1522071820081-009f0129c71c'),desc:'Large, skilled talent pools with strong English.',roles:[
    ['India',['INR','PF & gratuity'],'~13%','Up to 6 months','5–7'],
    ['Philippines',['PHP','13th month pay'],'~10%','Up to 6 months','5–8'],
    ['Vietnam',['VND','Social insurance'],'~22%','Up to 60 days','7–10'],
    ['Singapore',['SGD','CPF'],'~17%','Contractual','5–8']]},
  americas:{label:'Americas',img:IMG('1521737604893-d14cc237f11d'),desc:'Nearshore talent in US-friendly time zones.',roles:[
    ['Mexico',['MXN','Aguinaldo, profit sharing'],'~30%','Up to 6 months','7–10'],
    ['Brazil',['BRL','13th salary, FGTS'],'~35%+','Up to 90 days','7–12'],
    ['Colombia',['COP','Prima, cesantías'],'~30%','Up to 2 months','7–10'],
    ['Canada',['CAD','CPP, EI'],'~10%','By province','5–8']]}
};
const fmt = r => r;
let rcCat='europe', rcLvl=0;
function renderRates(){
  const c=RATES[rcCat], tb=document.querySelector('#rcTable tbody');
  tb.innerHTML=c.roles.map(([name,sk,...lv],ri)=>`<tr data-i="${ri}"><td>${name}</td><td class="sk">${sk.map(s=>`<span>${s}</span>`).join('')}</td>${lv.map((r,i)=>`<td class="rate${i===rcLvl?' hl':''}">${fmt(r)}<small>${i===2?' days':''}</small></td>`).join('')}<td class="go"><a href="#callback">Quote</a></td></tr>`).join('');
  document.querySelectorAll('#rcTable thead th[data-col]').forEach(th=>th.classList.toggle('hl',+th.dataset.col===rcLvl));
  const img=document.getElementById('rcImg'); img.style.opacity=0; setTimeout(()=>{img.src=c.img;img.alt=c.label;img.style.opacity=1;},180);
  document.getElementById('rcTitle').textContent=c.label;
  document.getElementById('rcDesc').textContent=c.desc;
  document.getElementById('rcCount').textContent=`${c.roles.length} COUNTRIES · $199/MO EOR FEE`;
}
const tabs=document.getElementById('rcTabs');
tabs.innerHTML=Object.entries(RATES).map(([k,v])=>`<button role="tab" data-cat="${k}" class="${k===rcCat?'on':''}">${v.label}</button>`).join('');
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rcCat=b.dataset.cat;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderRates();});
document.getElementById('rcSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rcLvl=+b.dataset.lvl;e.currentTarget.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));renderRates();});
renderRates();

// ---- Talent chips ----
document.getElementById('talentChips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  e.currentTarget.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('#talentGrid .talent-card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.level!==b.dataset.f));});

// ---- Counters ----
const counters=document.querySelectorAll('[data-count]');
const runCount=el=>{const end=+el.dataset.count,pre=el.dataset.prefix||'',suf=el.dataset.suffix||'';let t0=null;
  const step=t=>{t0??=t;const p=Math.min((t-t0)/1200,1),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=pre+v+suf;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);};
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){runCount(e.target);io.unobserve(e.target);}}),{threshold:.4});counters.forEach(c=>io.observe(c));}
else counters.forEach(runCount);

// ---- Vetting steps ----
const vet=[...document.querySelectorAll('#vetList li')];let vi=0,vt;
const setVet=i=>{vi=i;vet.forEach((l,j)=>l.classList.toggle('on',j===i));};
const autoVet=()=>{clearInterval(vt);vt=setInterval(()=>setVet((vi+1)%vet.length),3200);};
vet.forEach((l,i)=>l.addEventListener('click',()=>{setVet(i);autoVet();}));autoVet();

// ---- Time-zone overlap ----
function tz(){
  const you=+document.getElementById('tzYou').value, them=+document.getElementById('tzThem').value;
  const start=(9+(you-them)+48)%24, segs=start+9<=24?[[start,start+9]]:[[start,24],[0,start+9-24]];
  let ov=0;const ovs=[];segs.forEach(([a,b])=>{const s=Math.max(a,9),e=Math.min(b,18);if(e>s){ov+=e-s;ovs.push([s,e]);}});
  const bar=(a,b,cls)=>`<i class="${cls}" style="left:${a/24*100}%;width:${(b-a)/24*100}%"></i>`;
  document.getElementById('tzTrackYou').innerHTML=bar(9,18,'you')+ovs.map(([a,b])=>bar(a,b,'ov')).join('');
  document.getElementById('tzTrackThem').innerHTML=segs.map(([a,b])=>bar(a,b,'them')).join('')+ovs.map(([a,b])=>bar(a,b,'ov')).join('');
  const h=Math.round(ov*2)/2;
  document.getElementById('tzHours').textContent=`${h} h overlap`;
  document.getElementById('tzText').textContent=h>=4?'Good overlap for daily standups, pairing and reviews.':h>=1?'Enough for a daily standup. Plan async handoffs, or ask for engineers on shifted hours.':'No natural overlap. Choose engineers who work shifted hours; many do.';
}
if(document.getElementById('tzYou')){['tzYou','tzThem'].forEach(id=>document.getElementById(id).addEventListener('change',tz));tz();}

// ---- Carousel ----
const car=document.getElementById('car');
const slide=d=>car.scrollBy({left:d*(car.querySelector('.hod-case').offsetWidth+14),behavior:'smooth'});
document.getElementById('carPrev').addEventListener('click',()=>slide(-1));
document.getElementById('carNext').addEventListener('click',()=>slide(1));
// ---- Compare EOR with opening an entity (placeholder entity costs) ----
const EOR_FEE=199*12, ENTITY=30000; // placeholder: annual setup amortised + accounting, legal, payroll
const usd=v=>'$'+Math.round(v).toLocaleString('en-US');
let rcSel=0, lastCat=rcCat;
const mktSel=document.getElementById('cmpMkt'), sal=document.getElementById('cmpSal');
function fillCountries(){mktSel.innerHTML=Object.entries(RATES).map(([k,c])=>`<optgroup label="${c.label}">`+c.roles.map((r,i)=>`<option value="${k}:${i}">${r[0]}</option>`).join('')+'</optgroup>').join('');mktSel.value=rcCat+':'+rcSel;}
function cmp(){
  if(rcCat!==lastCat){rcSel=0;lastCat=rcCat;}mktSel.value=rcCat+':'+rcSel;
  const c=RATES[rcCat], r=c.roles[rcSel];
  [...document.querySelectorAll('#rcTable tbody tr')].forEach((tr,i)=>tr.classList.toggle('sel',i===rcSel));
  const pct=parseFloat(String(r[2]).replace(/[^0-9.]/g,''))/100||0;
  document.getElementById('cmpRole').textContent=r[0];
  document.getElementById('cmpRate').textContent=`Employer costs ${r[2]} · EOR fee $199/mo`;
  const s=+sal.value; document.getElementById('cmpSalOut').textContent=usd(s);
  const base=s*(1+pct), local=(base+ENTITY)/12, rb=(base+EOR_FEE)/12, save=Math.max(0,(local-rb)*12), p=local>0?Math.max(0,(1-rb/local)*100):0;
  document.getElementById('cmpLocal').textContent=usd(local)+'/mo';
  document.getElementById('cmpRb').textContent=usd(rb)+'/mo';
  document.getElementById('cmpSave').textContent=usd(save);
  document.getElementById('cmpPct').textContent=`${Math.round(p)}% lower than running your own entity`;
  document.getElementById('cmpFee').textContent=`Both include salary and ${r[2]} employer costs. The entity option adds an estimated ${usd(ENTITY)} a year for setup, accounting, legal and payroll.`;
  const mx=Math.max(local,rb); document.getElementById('cmpBarLocal').style.width=(local/mx*100)+'%'; document.getElementById('cmpBarRb').style.width=(rb/mx*100)+'%';
}
fillCountries();
const _renderRates=renderRates; renderRates=function(){_renderRates();cmp();};
document.querySelector('#rcTable tbody').addEventListener('click',e=>{const tr=e.target.closest('tr');if(!tr||e.target.closest('a'))return;rcSel=+tr.dataset.i;cmp();});
mktSel.addEventListener('change',()=>{const [k,i]=mktSel.value.split(':');rcSel=+i;if(k!==rcCat){rcCat=k;lastCat=k;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.cat===k));renderRates();}else cmp();});
sal.addEventListener('input',cmp);
cmp();
(function(){
 var g=document.getElementById('talentGrid'),p=document.getElementById('tPrev'),n=document.getElementById('tNext');
 if(!g) return;
 function step(){var c=g.querySelector('.talent-card:not(.hide)');return c?c.getBoundingClientRect().width+15:300;}
 function upd(){if(!p)return;p.disabled=g.scrollLeft<4;n.disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4;}
 p&&p.addEventListener('click',function(){g.scrollBy({left:-step(),behavior:'smooth'});});
 n&&n.addEventListener('click',function(){g.scrollBy({left:step(),behavior:'smooth'});});
 g.addEventListener('scroll',upd,{passive:true}); window.addEventListener('resize',upd);
 document.querySelectorAll('#talentChips button').forEach(function(b){b.addEventListener('click',function(){g.scrollTo({left:0});setTimeout(upd,50);});});
 upd();
})();


const nav=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
toggle&&toggle.addEventListener('click',()=>nav.classList.toggle('open'));
const mmItems=[...document.querySelectorAll('.mm-item')];
function mmClose(except){mmItems.forEach(x=>{if(x!==except){x.classList.remove('open');x.querySelector('.mm-trigger').setAttribute('aria-expanded','false');}});}
mmItems.forEach(it=>{const t=it.querySelector('.mm-trigger');t.addEventListener('click',e=>{e.stopPropagation();const o=!it.classList.contains('open');mmClose(it);it.classList.toggle('open',o);t.setAttribute('aria-expanded',String(o));});});
document.addEventListener('click',e=>{if(!e.target.closest('.mm-item'))mmClose();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')mmClose();});
document.querySelectorAll('#faqList .faq-question').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
const toast=document.getElementById('toast');
function showToast(){toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600);}
document.querySelectorAll('#hodForm,#newsletter').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.reset();showToast();}));
const links=[...document.querySelectorAll('.hod-subnav-links a')];
const pairs=links.map(a=>[a,document.querySelector(a.getAttribute('href'))]).filter(p=>p[1]);
const subnav=document.querySelector('.hod-subnav'),subLinks=document.querySelector('.hod-subnav-links'),firstSec=document.getElementById('what'),hdr=document.querySelector('header');
function hodSpy(){const hv=hdr?hdr.offsetHeight:78;document.documentElement.style.setProperty('--hh',hv+'px');
 if(subnav&&firstSec)subnav.classList.toggle('show',firstSec.getBoundingClientRect().top<=hv+120);
 const y=scrollY+180;let cur=null;pairs.forEach(p=>{if(p[1].getBoundingClientRect().top+scrollY<=y)cur=p[0]});
 const last=pairs.length&&pairs[pairs.length-1][1];if(last&&y>last.getBoundingClientRect().top+scrollY+last.offsetHeight)cur=null;
 pairs.forEach(p=>{const on=p[0]===cur;if(on&&!p[0].classList.contains('active')&&subLinks)subLinks.scrollTo({left:rbNavX(subLinks,p[0]),behavior:'smooth'});p[0].classList.toggle('active',on)});}
addEventListener('scroll',()=>requestAnimationFrame(hodSpy),{passive:true});addEventListener('resize',hodSpy);hodSpy();

