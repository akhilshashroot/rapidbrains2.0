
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
/* [label, title, text, image, page] */
const insightData={
blogs:[
 ["Dedicated teams · 7 min read · Dec 10, 2026", "Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense", "When a dedicated development team helps you scale engineering output and avoid long hiring delays.", "__RBA_26__", ""],
 ["Remote teams · 7 min read · Dec 7, 2026", "Offshore Team Management Best Practices: How Engineering Leaders Scale Without Friction", "Async work, 30-60-90 day onboarding, Agile inclusion and IP protection for offshore teams.", "__RBA_25__", ""],
 ["Hiring costs · 7 min read · Dec 1, 2026", "LATAM vs. Eastern Europe vs. India: Where Should Tech Leaders Hire Remote Developers in 2027?", "The three regions compared on developer rates, time-zone overlap and talent pool size.", "__RBA_24__", ""],
 ["Engagement models · 8 min read · Nov 24, 2026", "IT Staff Augmentation vs. Managed Contract Staffing: Control, Overhead and IP", "Engineering control, management effort and IP ownership compared, with four questions to pick a model.", "__RBA_23__", ""]
],
cases:[
 ["Pharmaceuticals · Germany · Case study", "How a German pharmaceutical leader scaled production AI, data and MLOps engineering", "Moving enterprise AI from isolated R&D prototypes to compliant production workloads with pre-vetted engineers across Python/PyTorch, RAG pipelines, Databricks/Airflow, Kubernetes and EU-sovereign cloud.", "__RBD_4e740b08141498f6f68b__", "RapidBrains Case Study.html#pharma"],
 ["Fintech · Netherlands · Case study", "How a European payments scale-up built a PCI DSS-ready payments engineering team", "Expanding card and account-to-account payments into new EU markets with pre-vetted backend, payments and security engineers across Java/Kotlin, Kafka, PostgreSQL and AWS EU regions.", "__RBD_fe3d6086568de9f8d507__", "RapidBrains Case Study.html#fintech"],
 ["Automotive · Germany · Case study", "How a German automotive supplier scaled embedded and AUTOSAR software capacity", "Protecting start-of-production dates for a new vehicle platform with pre-vetted embedded C/C++, AUTOSAR, functional safety and HIL/SIL test engineers.", "__RBD_021a40fe11f0d9708fe2__", "RapidBrains Case Study.html#automotive"],
 ["SaaS · United States · Case study", "How a US B2B SaaS company shipped enterprise SSO and SOC 2 readiness in one quarter", "Unblocking enterprise deals with a pre-vetted backend squad and security engineer who delivered SAML, SCIM and audit logging on a multi-tenant Node.js and PostgreSQL platform.", "__RBD_a1d10c0ffee5c2eeb1a7__", "RapidBrains Case Study.html#saas"],
 ["Logistics · Europe · Case study", "How a European logistics operator modernised its TMS and real-time shipment tracking", "Replacing batch updates with live tracking and ETAs by deploying pre-vetted backend, integration, data and mobile engineers across Kafka, EDI, React Native and Snowflake.", "__RBD_c0f1a9e2b7__", "RapidBrains Case Study.html#logistics"]
],
guides:[
 ["Hiring models · 12 min read · Dec 2026", "Hiring models explained: contract, dedicated team, permanent or EOR", "Compare the four ways to hire tech talent: what each model costs, when to use it and how to combine them.", "__RBA_7__", "RapidBrains Guide Hiring Models.html"],
 ["Global employment · 18 min read · Dec 2026", "Employer of Record: the complete guide", "How an EOR works, what it costs and when it beats setting up a local entity.", "__RBD_56363c2dc3062703cbe2__", "RapidBrains Guides Global Employment.html"],
 ["Hiring · 25 min read · Dec 2026", "The complete guide to hiring remote developers", "From sourcing and vetting to onboarding and paying remote developers.", "__RBD_e37bfb26bbdb84c2b6d4__", "RapidBrains Guides Hiring.html"],
 ["Remote teams · 20 min read · Dec 2026", "Building a dedicated development team", "Roles, structure and the first two weeks of a team that owns a product area.", "__RBD_d0e1a7b3c5__", "RapidBrains Guides Remote Teams.html"],
 ["Global employment · 16 min read · Dec 2026", "Global payroll, step by step", "Currencies, statutory deductions and payment schedules across countries.", "__RBD_98ad97872ac6796071ca__", "RapidBrains Guides Global Employment.html"]
]
};
/* A blog post opens its own page when it is published in Grow, otherwise the blogs on Insights. */
(function(){var tag=document.getElementById('rbCmsBlogs'),posts=tag?JSON.parse(tag.textContent):[];
const plain=t=>t.replace(/&#(\d+);/g,(m,c)=>String.fromCharCode(c)).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
insightData.blogs.forEach(x=>{const p=posts.find(p=>plain(p.t)===plain(x[1]));x[4]=p?p.h:'RapidBrains Insights.html#blogs'})})();
document.querySelectorAll('[data-insight]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-insight]').forEach(x=>x.classList.remove('active'));b.classList.add('active');rbRenderInsights(b.dataset.insight)}));
function rbRenderInsights(k){const box=document.getElementById('insightCards');if(!box)return;box.innerHTML=insightData[k].slice(0,3).map(x=>{const parts=x[0].split(' · ');return '<a class="case-card has-img" href="'+rbUrl(x[4])+'"><div class="case-image case-image-photo" style="--ci:url(\''+rbUrl(x[3])+'\')"></div><div class="case-content"><div class="case-client">'+parts[0].toUpperCase()+' <span>'+parts.slice(1).join(' · ')+'</span></div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div></a>'}).join('');}
rbRenderInsights('blogs');
const faqData=[
 [
  [
   "What is RapidBrains?",
   "RapidBrains is a global tech talent platform with built-in Employer of Record. We help companies hire remote tech talent, from <a href=\"RapidBrains Hire on Demand v11.html\">contract developers</a> and <a href=\"RapidBrains Dedicated Teams.html\">dedicated development teams</a> to <a href=\"RapidBrains Hire Permanently.html\">permanent hires</a>, and we handle contracts, payroll and compliance through our built-in EOR."
  ],
  [
   "How is RapidBrains different from a recruitment agency or freelance platform?",
   "Agencies send CVs and freelance platforms leave vetting to you. We pre-screen every professional through a 5-step vetting process, match them to your brief with <a href=\"RapidBrains Lens AI.html\">Lens AI</a>, have a recruiter check every match, and stay with you after the hire for payroll, compliance and replacements."
  ],
  [
   "Does your talent communicate well and work in my time zone?",
   "Yes. Written and verbal communication is assessed during vetting, and we match on working hours, so your talent can work your hours, overlap with CET or US time zones, or follow a shifted schedule."
  ],
  [
   "How do you protect our code, data and IP?",
   "Every engagement includes an NDA and IP assignment to you, signed before day one. Contracts are GDPR-compliant, and access to your systems is granted at onboarding and removed at offboarding."
  ]
 ],
 [
  [
   "Which hiring models can I choose from?",
   "Four. <a href=\"RapidBrains Hire on Demand v11.html\">Hire on Demand</a> for contract developers by the hour, part-time or full-time. <a href=\"RapidBrains Dedicated Teams.html\">Dedicated Teams</a> for a full development team. <a href=\"RapidBrains Hire Permanently.html\">Hire Permanently</a> for direct hires on your payroll. <a href=\"RapidBrains Employer of Record.html\">Employer of Record</a> to employ someone you’ve already chosen. You can combine models and switch as plans change."
  ],
  [
   "Can I hire talent in other countries without a local entity?",
   "Yes. Our <a href=\"RapidBrains Employer of Record.html\">employer of record</a> employs your hire in their country and runs contracts, payroll, taxes and benefits, so you can hire employees abroad without setting up an entity. Ask us about the country you need."
  ],
  [
   "Can I choose onshore, nearshore or offshore talent?",
   "Yes. Tell us where you want talent based, or the time-zone overlap you need. We source onshore, nearshore and offshore tech talent, and rates vary by location. <a href=\"RapidBrains Pricing.html\">See developer rates by location</a>."
  ],
  [
   "What happens after someone joins my team?",
   "We manage the full <a href=\"RapidBrains Process Talent Lifecycle v9.html\">talent lifecycle</a>: onboarding, timesheets, payroll, performance check-ins, contract renewals and offboarding. If a contractor isn’t the right fit, we find a free replacement with a 5-day handover overlap."
  ]
 ],
 [
  [
   "How do you vet tech talent?",
   "Every candidate goes through a 5-step vetting process: profile and experience review, communication check, technical assessment, structured technical interview and credential verification. Only those who pass every step join our global talent pool."
  ],
  [
   "How quickly can I see a shortlist?",
   "Matched profiles are typically shared within 24 hours of finalising your requirement. Contract talent can be onboarded in as little as 24 hours, depending on availability, interview scheduling and approvals on your side."
  ],
  [
   "Which technologies and roles do you cover?",
   "Frontend, backend, full-stack, mobile, DevOps, cloud, data, AI and machine learning, QA, cybersecurity and UI/UX design, across 40+ technologies including React.js, Python, Java, Node.js and .NET. <a href=\"RapidBrains Discover Browse by Technology.html\">Browse by technology</a> or <a href=\"RapidBrains Discover Browse by Role.html\">by role</a>."
  ],
  [
   "Who makes the final hiring decision?",
   "You do. Lens AI ranks profiles and our recruiters check every match, but you interview the candidates and choose who joins your team."
  ]
 ],
 [
  [
   "How much does it cost to hire remote tech talent?",
   "It depends on the model and location: contract talent from $25/hour, dedicated teams from $3,999 per tech per month, permanent hiring for a one-time 9% fee, and Employer of Record from $199 per employee per month, plus employment costs. <a href=\"RapidBrains Pricing.html\">See tech talent pricing</a>."
  ],
  [
   "Are there any upfront or hidden fees?",
   "No. There are no setup fees, and profiles and interviews are free. Contract rates are all-inclusive, and you pay only once your hire starts."
  ],
  [
   "How much can I save compared with a local hire?",
   "Savings depend on location, seniority and team mix. Companies save up to 70% compared with hiring locally when they choose offshore or nearshore talent. Use the cost estimator on this page to compare."
  ],
  [
   "Is there a minimum commitment or lock-in?",
   "There’s no lock-in on contract talent. Hire hourly, part-time or full-time, and extend, pause or end as plans change. Dedicated teams start at three members, and permanent hires come with a 90-day replacement window."
  ]
 ]
];
function renderFaq(i){document.getElementById('faqList').innerHTML=faqData[i].map((x,n)=>'<div class="faq-item '+(n===0?'open':'')+'"><div class="faq-question">'+x[0]+'<span>+</span></div><div class="faq-answer">'+rbUrl(x[1])+'</div></div>').join('');document.querySelectorAll('.faq-question').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')))}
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


