// ---- Sample rate card data (USD/hour, all-inclusive). Replace with approved rates. ----
const IMG = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`;
const RATES = {
  frontend:{label:'Frontend',img:IMG('1497366754035-f200968a6e72'),desc:'Interfaces, design systems and web apps.',roles:[
    ['React Developer',['React','TypeScript','Next.js'],[19,25],[25,31],[30,37]],
    ['Angular Developer',['Angular','RxJS','TypeScript'],[19,24],[24,30],[29,35]],
    ['Vue.js Developer',['Vue 3','Nuxt','Pinia'],[19,24],[24,30],[29,35]]]},
  backend:{label:'Backend',img:IMG('1522071820081-009f0129c71c'),desc:'APIs, services and the systems behind your product.',roles:[
    ['Node.js Developer',['Node.js','NestJS','PostgreSQL'],[19,25],[25,31],[30,37]],
    ['Python Developer',['Django','FastAPI','Celery'],[19,25],[26,32],[31,38]],
    ['Java Developer',['Spring Boot','Kafka','AWS'],[19,25],[25,31],[30,38]],
    ['.NET Developer',['C#','ASP.NET Core','Azure'],[19,25],[25,31],[30,37]]]},
  mobile:{label:'Mobile',img:IMG('1521737604893-d14cc237f11d'),desc:'Native and cross-platform apps for iOS and Android.',roles:[
    ['iOS Developer',['Swift','SwiftUI'],[19,25],[25,31],[30,37]],
    ['Android Developer',['Kotlin','Jetpack Compose'],[19,25],[25,31],[30,37]],
    ['Flutter Developer',['Dart','Firebase'],[19,25],[25,31],[30,36]],
    ['React Native Developer',['React Native','Expo'],[19,25],[25,31],[30,36]]]},
  ai:{label:'AI & ML',img:IMG('1552664730-d307ca884978'),desc:'LLM features, RAG pipelines and production ML.',roles:[
    ['AI Engineer',['LLMs','RAG','LangChain'],[22,30],[30,40],[38,50]],
    ['ML Engineer',['PyTorch','MLOps'],[21,28],[28,38],[36,48]],
    ['Data Scientist',['Python','Statistics','Experimentation'],[19,26],[26,34],[33,43]]]},
  data:{label:'Data',img:IMG('1497366754035-f200968a6e72'),desc:'Pipelines, warehouses and analytics you can trust.',roles:[
    ['Data Engineer',['Spark','Airflow','Snowflake'],[19,25],[25,33],[31,40]],
    ['Analytics Engineer',['dbt','BigQuery'],[19,25],[25,32],[30,38]],
    ['BI Developer',['Power BI','SQL'],[19,24],[24,30],[29,35]]]},
  cloud:{label:'Cloud & DevOps',img:IMG('1521737711867-e3b97375f902'),desc:'Infrastructure, CI/CD and reliability.',roles:[
    ['DevOps Engineer',['Kubernetes','Terraform','CI/CD'],[19,25],[25,31],[31,39]],
    ['Site Reliability Engineer',['Observability','Incident response'],[19,25],[25,32],[31,40]],
    ['Cloud Architect',['AWS','Azure','GCP'],null,[28,36],[34,44]]]},
  qa:{label:'QA',img:IMG('1522071820081-009f0129c71c'),desc:'Automation, regression and performance testing.',roles:[
    ['QA Automation Engineer',['Playwright','Cypress','Selenium'],[19,24],[24,29],[28,34]],
    ['Performance Tester',['JMeter','k6'],[19,24],[24,30],[29,35]],
    ['Manual QA Engineer',['Test plans','Regression'],[19,22],[22,26],[25,30]]]},
  design:{label:'Design & Product',img:IMG('1552664730-d307ca884978'),desc:'UX, product design and product management.',roles:[
    ['UI/UX Designer',['Figma','Design systems'],[19,24],[24,30],[29,36]],
    ['Product Designer',['Research','Prototyping'],[19,24],[24,31],[30,37]],
    ['Product Manager',['Roadmaps','Discovery'],[19,25],[25,33],[31,40]]]}
};
const fmt = r => r ? `$${r[0]}–${r[1]}` : '—';
let rcCat='frontend', rcLvl=1;

function renderRates(){
  const c=RATES[rcCat], tb=document.querySelector('#rcTable tbody');
  tb.innerHTML=c.roles.map(([name,sk,...lv],ri)=>`<tr data-i="${ri}"><td>${name}</td><td class="sk">${sk.map(s=>`<span>${s}</span>`).join('')}</td>${lv.map((r,i)=>`<td class="rate${i===rcLvl?' hl':''}">${fmt(r)}<small>${r?'/hr':''}</small></td>`).join('')}<td class="go"><a href="#callback">Hire</a></td></tr>`).join('');
  document.querySelectorAll('#rcTable thead th[data-col]').forEach(th=>th.classList.toggle('hl',+th.dataset.col===rcLvl));
  const img=document.getElementById('rcImg'); img.style.opacity=0; setTimeout(()=>{img.src=c.img;img.alt=c.label+' engineers at work';img.style.opacity=1;},180);
  document.getElementById('rcTitle').textContent=c.label;
  document.getElementById('rcDesc').textContent=c.desc;
  const lows=c.roles.map(r=>(r[2]||r[3])[0]);
  document.getElementById('rcCount').textContent=`${c.roles.length} ROLES · FROM $${Math.min(...lows)}/HR`;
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
// ---- Rate card: compare with a local hire ----
const OVERHEAD=.25, FEE=.20;
// Placeholder salary benchmarks (USD / year) by market and seniority [Mid, Senior, Lead]. Replace with approved data.
const MKT={us:['United States',[115000,150000,185000]],uk:['United Kingdom',[70000,90000,115000]],de:['Germany',[75000,95000,120000]],ca:['Canada',[90000,115000,145000]],au:['Australia',[85000,110000,140000]]};
const usd=v=>'$'+Math.round(v).toLocaleString('en-US');
let rcSel=0, lastCat=rcCat, salTouched=false;
const mktSel=document.getElementById('cmpMkt'), sal=document.getElementById('cmpSal');
mktSel.innerHTML=Object.entries(MKT).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
function cmp(){
  const c=RATES[rcCat]; if(rcCat!==lastCat){rcSel=0;lastCat=rcCat;}
  const rows=[...document.querySelectorAll('#rcTable tbody tr')];
  rows.forEach((tr,i)=>tr.classList.toggle('sel',i===rcSel));
  const r=c.roles[rcSel], rng=r[2+rcLvl]||r[3+rcLvl]||r[3], mid=(rng[0]+rng[1])/2;
  const lvlName=['Mid','Senior','Lead'][rcLvl];
  document.getElementById('cmpRole').textContent=`${lvlName} ${r[0]}`;
  document.getElementById('cmpRate').textContent=`$${rng[0]}–${rng[1]}/hr all-inclusive`;
  if(!salTouched){sal.value=MKT[mktSel.value][1][rcLvl];}
  const s=+sal.value; document.getElementById('cmpSalOut').textContent=usd(s);
  const local=s*(1+OVERHEAD+FEE)/12, rb=mid*40*52/12, save=Math.max(0,(local-rb)*12), pct=local>0?Math.max(0,(1-rb/local)*100):0;
  document.getElementById('cmpLocal').textContent=usd(local)+'/mo';
  document.getElementById('cmpRb').textContent=usd(rb)+'/mo';
  document.getElementById('cmpSave').textContent=usd(save);
  document.getElementById('cmpPct').textContent=`${Math.round(pct)}% lower than a local hire`;
  document.getElementById('cmpFee').textContent=`Includes ${usd(s*FEE)} in recruitment fees you won’t pay. RapidBrains charges no hiring fee.`;
  const mx=Math.max(local,rb); document.getElementById('cmpBarLocal').style.width=(local/mx*100)+'%'; document.getElementById('cmpBarRb').style.width=(rb/mx*100)+'%';
}
const _renderRates=renderRates; renderRates=function(){_renderRates();cmp();};
document.querySelector('#rcTable tbody').addEventListener('click',e=>{const tr=e.target.closest('tr');if(!tr||e.target.closest('a'))return;rcSel=+tr.dataset.i;cmp();});
mktSel.addEventListener('change',()=>{salTouched=false;cmp();});
sal.addEventListener('input',()=>{salTouched=true;cmp();});
document.getElementById('rcSeg').addEventListener('click',()=>{salTouched=false;});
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

