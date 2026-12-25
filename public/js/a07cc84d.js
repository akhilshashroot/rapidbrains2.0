
const nav=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
toggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const modal=document.getElementById('contactModal');
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();modal.classList.add('open')}));
document.getElementById('closeModal').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
function toast(){const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();modal.classList.remove('open');e.target.reset();toast()});

document.getElementById('newsletter').addEventListener('submit',e=>{e.preventDefault();e.target.reset();toast()});

const roleRates={Frontend:3000,Backend:3300,'Full-Stack':3500,'AI / ML':4500,DevOps:3700,QA:2500};
const levelRates=[1,1.4,1.8],engRates=[1,.55],marketRates=[.86,1,.8,.82],marketNames=['United States','United Kingdom','Germany','Australia'];
let role='Frontend',level=1,eng=0,market=1;
function pickGroup(id,cb){document.querySelectorAll('#'+id+' .choice').forEach((b,i)=>b.addEventListener('click',()=>{document.querySelectorAll('#'+id+' .choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');cb(b,i)}))}
function rbCount(id,to){const el=document.getElementById(id);if(!el)return;const from=el._v!=null?el._v:+(el.textContent.replace(/[^0-9.]/g,''))||0;el._v=to;cancelAnimationFrame(el._raf);const t0=performance.now(),d=650;const step=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent='$'+Math.round(from+(to-from)*e).toLocaleString('en-US');if(p<1)el._raf=requestAnimationFrame(step);};el._raf=requestAnimationFrame(step);}
function calcPrice(){const size=+document.getElementById('teamSize').value,dur=+document.getElementById('duration').value;const rb=roleRates[role]*levelRates[level]*engRates[eng]*size;const local=rb/(roleRates[role]===3000?.34:roleRates[role]===3300?.35:roleRates[role]===3500?.35:roleRates[role]===4500?.38:roleRates[role]===3700?.36:.33)*marketRates[market];const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');rbCount('monthlyCost',rb);rbCount('rbCost',rb);rbCount('localCost',local);document.getElementById('teamLabel').textContent=size+(size===1?' engineer':' engineers');document.getElementById('durationLabel').textContent=dur+(dur===1?' month':' months');document.getElementById('priceSummary').textContent='per month · '+size+' × '+['Mid','Senior','Lead'][level]+' '+role+' · '+['Full-time','Part-time'][eng]+' · '+dur+(dur===1?' month':' months');}
pickGroup('roleChoices',b=>{role=b.dataset.role;calcPrice()});
pickGroup('levelChoices',(b,i)=>{level=i;calcPrice()});
pickGroup('engChoices',(b,i)=>{eng=i;calcPrice()});
pickGroup('marketChoices',(b,i)=>{market=i;calcPrice()});
['teamSize','duration'].forEach(id=>document.getElementById(id).addEventListener('input',calcPrice));calcPrice();
const businessSolutions=[
[['By business type · Hire on Demand (Hourly Contract)','Startups & Founders','Senior full-stack, mobile and AI engineers on flexible hourly contracts, so you ship core features in days.'],['By business type · Hire on Demand + Dedicated Teams','Technology Companies','Pre-vetted specialists for Kubernetes migrations, data lakehouses and generative AI, embedded in your existing pods.'],['By business type · Dedicated Teams + Employ Globally (EOR)','Scale-ups','Launch dedicated engineering teams and employ international specialists via EOR, without a 9-month subsidiary setup.'],['By business type · Enterprise MSA · Employ Globally · Domain Experts for AI','Enterprise Organizations','Contract staffing, RPO, multi-country EOR and credentialed AI domain experts, with enterprise-grade compliance.']],
[['By industry · Hire on Demand (Hourly Contract) & Dedicated Pods','Technology & SaaS','SaaS-native full-stack architects, DevOps engineers and RAG specialists who know multi-tenant isolation and RBAC.'],['By industry · Domain Experts for AI + Dedicated Engineering Teams','Healthcare & Life Sciences','HIPAA-aware HL7/FHIR engineers and licensed physicians for clinical AI evaluation and red-teaming.'],['By industry · Hire on Demand + Domain Experts for AI','Biotechnology','Python, R, Spark and cloud engineers alongside PhD specialists to accelerate research data pipelines.'],['By industry · Dedicated Teams + Employ Globally (EOR)','Automotive','Engineering squads for embedded systems, IoT cloud ingestion and computer vision across global talent hubs.']]
];
document.querySelectorAll('[data-sol]').forEach((b,i)=>b.addEventListener('click',()=>{document.querySelectorAll('[data-sol]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('solutionGrid').innerHTML=businessSolutions[i].map(x=>'<article class="solution-card"><small>'+x[0]+'</small><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>').join('')}));
const insightData={
blogs:[['Contracts · 7 min read · Nov 23, 2026','Short-term vs long-term contracts: which one fits your remote team?','Contracts'],['Hiring · 6 min read · Nov 18, 2026','How to hire pre-vetted remote developers in under 24 hours','Hire a remote developer in 24 hours'],['Employer of Record · 8 min read · Nov 12, 2026','EOR vs PEO: what is the difference for companies hiring abroad?','EOR vs PEO, explained'],['Cost & payroll · 9 min read · Nov 05, 2026','What a senior engineer really costs in India, Poland and the US','The real cost of a senior engineer'],['Onboarding · 5 min read · Oct 29, 2026','Onboarding offshore developers: a 30-day checklist for engineering leads','Your first 30 days with an offshore team']],
cases:[['Engineering · Germany · Case study · Nov 20, 2026','How a Berlin SaaS scale-up built a dedicated engineering pod without opening a local entity','Engineering · Germany'],['AI & ML · United States · Case study · Nov 10, 2026','How a US fintech added AI and ML engineers to ship its fraud models faster','AI engineers, onboarded in a week'],['Design · United Kingdom · Case study · Oct 27, 2026','How a London product studio scaled its design team for peak client demand','A design team that scales with demand'],['Engineering · Israel · Case study · Oct 14, 2026','How an Israeli cybersecurity company extended its platform team offshore','Security engineers across three time zones']],
guides:[['Employer of Record · 12 min read · Nov 15, 2026','The complete guide to hiring through an Employer of Record in 2026','The complete guide to Employer of Record'],['Compliance · 10 min read · Nov 02, 2026','Hiring developers in India: contracts, taxes, benefits and payroll','Hiring in India: compliance and payroll'],['Vetting · 8 min read · Oct 21, 2026','The remote developer vetting playbook: skills tests, interviews and trials','How we vet remote engineers'],['Compliance · 9 min read · Oct 08, 2026','Contractor or employee? A guide to avoiding misclassification risk','Avoiding contractor misclassification'],['Payroll · 11 min read · Sep 30, 2026','Running global payroll: currencies, compliance and payment schedules','Global payroll, step by step']]
};
document.querySelectorAll('[data-insight]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-insight]').forEach(x=>x.classList.remove('active'));b.classList.add('active');rbRenderInsights(b.dataset.insight)}));
function rbRenderInsights(k){const box=document.getElementById('insightCards');if(!box)return;const lbl={blogs:'BLOGS',cases:'CASE STUDIES',guides:'GUIDES'}[k];const imgs=['case-image-one','case-image-two','case-image-three'];box.innerHTML=insightData[k].slice(0,3).map((x,i)=>{const parts=x[0].split(' · ');return '<article class="case-card"><div class="case-image '+imgs[i]+'"></div><div class="case-content"><div class="case-client">'+parts[0].toUpperCase()+' <span>'+parts.slice(1).join(' · ')+'</span></div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div></article>'}).join('');}
rbRenderInsights('blogs');
(function(){var srcs=[window.rbUrl('__RBA_0__'),window.rbUrl('__RBA_1__'),window.rbUrl('__RBA_2__')],step=0;
function build(){document.querySelectorAll('#insightCards .case-image').forEach(function(ci,c){if(ci.querySelector('.ci-track'))return;var t=document.createElement('div');t.className='ci-track';var order=[0,1,2,0].map(function(k){return srcs[(k+c)%3];});t.innerHTML=order.map(function(u){return '<i style="background-image:url('+u+')"></i>';}).join('');ci.insertBefore(t,ci.firstChild);});}
var box=document.getElementById('insightCards');if(!box)return;build();new MutationObserver(function(){build();step=0;}).observe(box,{childList:true});
setInterval(function(){step++;document.querySelectorAll('#insightCards .ci-track').forEach(function(t){t.style.transition='transform .7s cubic-bezier(.22,1,.36,1)';t.style.transform='translateX(-'+(step*100)+'%)';if(step===3){setTimeout(function(){t.style.transition='none';t.style.transform='translateX(0)';},720);}});if(step===3)setTimeout(function(){step=0;},720);rbAdvanceInsightText();},3000);
var T=0;new MutationObserver(function(){T=0;}).observe(box,{childList:true});
function rbAdvanceInsightText(){T++;var a=document.querySelector('[data-insight].active');var k=a?a.dataset.insight:'blogs';var items=insightData[k];if(!items)return;var n=items.length;
document.querySelectorAll('#insightCards .case-card').forEach(function(card,c){var idx=(c+T)%n,x=items[idx],parts=x[0].split(' · ');var cc=card.querySelector('.case-content'),b=card.querySelector('.case-image b');if(!cc)return;cc.style.transition='opacity .3s ease';cc.style.opacity='0';
setTimeout(function(){cc.innerHTML='<div class="case-client">'+parts[0].toUpperCase()+' <span>'+parts.slice(1).join(' · ')+'</span></div><h3>'+x[1]+'</h3><p>'+x[2]+'</p>';if(b)b.textContent=String(idx+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');cc.style.opacity='1';},300);});}})();
const faqData=[
[['What is RapidBrains?','RapidBrains is a technology talent platform. We source, screen and match technology professionals to your requirements, and support you through onboarding and beyond.'],['How is RapidBrains different from a typical recruitment agency?','We focus on fit, not volume. Every shortlist is created through a structured process, LENS-assisted matching and review by our team, so you meet candidates who match your requirement.'],['Who makes the final hiring decision?','You do. We recommend you interview and decide.']],
[['Can you hire for roles in other countries?','Yes. Our Employer of Record and payroll services help you employ talent without setting up a local entity.'],['What happens after someone joins my team?','We support onboarding and stay in touch. Extended services such as payroll, compliance and HR support are available if you need them.']],
[['What is LENS?','LENS is our matching tool. It scores profiles against your requirement using weighted criteria and produces a report showing matched skills, gaps and a summary. Our team reviews every match before it reaches you.'],['How quickly can I see a shortlist?','Shortlists are typically shared within 24 hours of finalising your requirement. Timing depends on the role and availability.'],['What technologies and roles do you cover?','Front-end, back-end, full-stack, DevOps, data, AI and machine learning, cybersecurity and cloud, across technologies including React.js, Python, Java, Node.js and .NET.']],
[['What engagement models do you offer?','Talent as a Service, staff augmentation, contract staffing, dedicated teams, on-demand talent, permanent, project and multi-role recruitment. We will help you choose the one that fits.']]
];
function renderFaq(i){document.getElementById('faqList').innerHTML=faqData[i].map((x,n)=>'<div class="faq-item '+(n===0?'open':'')+'"><div class="faq-question">'+x[0]+'<span>+</span></div><div class="faq-answer">'+x[1]+'</div></div>').join('');document.querySelectorAll('.faq-question').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')))}
document.querySelectorAll('[data-faq]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-faq]').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderFaq(+b.dataset.faq)}));
document.querySelectorAll('.faq-question').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));


const talentSearch=document.getElementById('talentSearch');
const talentLevel=document.getElementById('talentLevel');
if(talentSearch&&talentLevel){
 const filterTalent=()=>{
  const q=talentSearch.value.trim().toLowerCase(),level=talentLevel.value;
  let visible=0;
  document.querySelectorAll('.talent-card').forEach(card=>{
   const matchText=card.dataset.search.includes(q),matchLevel=level==='all'||card.dataset.level===level;
   card.hidden=!(matchText&&matchLevel);if(!card.hidden)visible++;
  });
  document.getElementById('talentEmpty').hidden=visible!==0;
 };
 talentSearch.addEventListener('input',filterTalent);talentLevel.addEventListener('change',filterTalent);
}


