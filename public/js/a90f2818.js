(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PH=['1500648767791-00dcc994a43e','1573496359142-b8d87734a5a2','1507003211169-0a1dd7228f2d','1580489944761-15a19d654956','1506794778202-cad84cf45f1d','1494790108377-be9c29b29330'];
const av=(i,n)=>`<span class="lx-av"><em>${n.split(' ').map(w=>w[0]).join('')}</em><img src="https://images.unsplash.com/photo-${PH[i%PH.length]}?auto=format&fit=crop&w=120&h=120&q=70" alt="" loading="lazy" onerror="this.remove()"></span>`;

// ---------- HERO console ----------
const HQ='Senior React developers, AWS, 5+ years, remote';
const HC=[['skill','React'],['skill','AWS'],['exp','5+ yrs'],['loc','Remote'],['aug','+ Next.js'],['aug','+ TypeScript']];
const HL=[['Arjun K.','Senior Frontend Engineer · 7 yrs',94],['Riya S.','React Lead · 9 yrs',91],['Lucas C.','Full-stack Engineer · 6 yrs',87]];
function hero(){
 const q=$('#lxHeroQ'),ch=$('#lxHeroChips'),li=$('#lxHeroList'),ct=$('#lxHeroCount');
 q.textContent='';ch.innerHTML='';li.innerHTML='';ct.textContent='';
 let i=0;
 const type=()=>{if(i<=HQ.length){q.textContent=HQ.slice(0,i++);setTimeout(type,RM?0:32);}else chips();};
 const chips=()=>{HC.forEach(([t,v],k)=>setTimeout(()=>ch.insertAdjacentHTML('beforeend',`<span class="lx-chip lx-chip--${t}">${v}</span>`),RM?0:k*140));setTimeout(list,RM?0:HC.length*140+200);};
 const list=()=>{HL.forEach(([n,r,s],k)=>setTimeout(()=>{li.insertAdjacentHTML('beforeend',`<div class="lx-row">${av(k,n)}<div><b>${n}</b><small>${r}</small></div><span class="lx-pct" style="--p:${s}%"><b>${s}</b></span></div>`);},RM?0:k*260));setTimeout(()=>{ct.innerHTML='<b>128</b> profiles scanned · <b>3</b> shortlisted';setTimeout(hero,RM?1e9:5200);},RM?0:HL.length*260+300);};
 type();
}
hero();

// ---------- PIPELINE ----------
const ST=[
 ['Ingest','Resumes arrive from uploads, applications and connected inboxes. Lens checks each file is a real resume and skips anything it has already seen.',['PDF & Word','Inbox monitoring','Duplicate check'],'📥'],
 ['Understand','AI reads every resume like a recruiter would and builds a structured profile: skills, roles, dates, education, links, plus a completeness score.',['Structured profile','Years of experience','Confidence score'],'🧠'],
 ['Match','Your job description is turned into skill tags. Lens widens each skill to related technologies and ranks the talent pool by fit.',['Auto skill tags','Skill augmentation','Ranked matches'],'🎯'],
 ['Score','Each candidate gets a 0–100 score against your role, with matched skills, missing skills and a written verdict.',['70/20/5/5 weighting','Gap analysis','Manager summary'],'📊'],
 ['Screen','Shortlisted candidates take a short AI voice interview on five role-specific questions, at a time they choose.',['5 tailored questions','Transcript','Scorecard'],'🎙'],
 ['Shortlist','A RapidBrains recruiter reviews scores, screens and profiles, then sends you the few worth interviewing, in one consistent format.',['Recruiter-verified','RapidBrains format','Ready to interview'],'✅']
];
let si=0,st;
function stage(i){si=i;$$('.lx-steps button').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});
 $('#lxStepBar').style.width=((i+1)/ST.length*100)+'%';
 const [t,d,p,ic]=ST[i];
 $('#lxStage').innerHTML=`<div class="lx-stage-in"><div><small>Stage ${i+1} of 6</small><h3>${t}</h3><p>${d}</p><div class="lx-stage-p">${p.map(x=>`<span>${x}</span>`).join('')}</div></div><div class="lx-stage-viz">${viz(i)}</div></div>`;}
function viz(i){
 if(i===0) return `<div class="lx-v-files">${['resume_arjun.pdf','cv_riya.docx','lucas-cv.pdf','invoice.pdf'].map((f,k)=>`<span class="${k===3?'x':''}">${f}<em>${k===3?'Not a resume':'✓'}</em></span>`).join('')}</div>`;
 if(i===1) return `<div class="lx-v-prof"><b>Arjun K.</b><small>Senior Frontend Engineer</small><div><span>React</span><span>TypeScript</span><span>AWS</span><span>GraphQL</span></div><i style="--w:92%"></i><small>Profile completeness 0.92</small></div>`;
 if(i===2) return `<div class="lx-v-tags"><span class="s">React</span><span class="a">Next.js</span><span class="a">React Native</span><span class="s">AWS</span><span class="a">Lambda</span><span class="a">CloudFront</span></div>`;
 if(i===3) return `<div class="lx-v-bars">${[['Skills',91],['Experience',85],['Education',80],['Stability',90]].map(([l,v])=>`<div><span>${l}</span><i style="--w:${v}%"></i></div>`).join('')}</div>`;
 if(i===4) return `<div class="lx-v-q">${['How would you design a zero-downtime deploy?','When would you choose Kubernetes over ECS?','Walk us through a production incident you led.'].map((q,k)=>`<span><em>Q${k+1}</em>${q}</span>`).join('')}</div>`;
 return `<div class="lx-v-short">${HL.map(([n,r,s],k)=>`<div>${av(k,n)}<b>${n}</b><em>${s}</em></div>`).join('')}</div>`;
}
$$('.lx-steps button').forEach(b=>b.onclick=()=>{clearInterval(st);stage(+b.dataset.i);});
stage(0);
const pipe=$('#how');
new IntersectionObserver(es=>es.forEach(e=>{clearInterval(st);if(e.isIntersecting&&!RM)st=setInterval(()=>stage((si+1)%ST.length),4200);}),{threshold:.35}).observe(pipe);

// ---------- SEARCH DEMO ----------
const PR=[
 {q:'3 senior React developers with AWS, remote',f:[['Skills','React, AWS'],['Seniority','Senior · 5+ yrs'],['Location','Remote'],['Headcount','3']],b:[['React',['React.js','Next.js','React Native','Redux']],['AWS',['Lambda','EC2','S3','CloudFront']]],r:[['Arjun K.','Senior Frontend Engineer','Next.js, React, AWS Lambda',96],['Riya S.','React Lead','React, Redux, S3, EC2',92],['Lucas C.','Full-stack Engineer','React Native, Node.js, AWS',88]]},
 {q:'Python data engineers in Pune, 3–5 years',f:[['Skills','Python, data pipelines'],['Seniority','Mid · 3–5 yrs'],['Location','Pune'],['Headcount','Not set']],b:[['Python',['Pandas','PySpark','FastAPI','NumPy']],['Data pipelines',['Airflow','dbt','Kafka','Snowflake']]],r:[['Nisha V.','Data Engineer','Python, Airflow, Snowflake',94],['Manoj P.','Analytics Engineer','dbt, Pandas, SQL',89],['Omar H.','Data Engineer','PySpark, Kafka',85]]},
 {q:'DevOps engineer, Kubernetes and Terraform, 4+ years',f:[['Skills','Kubernetes, Terraform'],['Seniority','4+ yrs'],['Location','Any'],['Headcount','1']],b:[['Kubernetes',['Helm','EKS','GKE','ArgoCD']],['Terraform',['IaC','Pulumi','CloudFormation','Terragrunt']]],r:[['Jakub D.','Senior DevOps Engineer','EKS, Helm, Terraform',95],['Sofia R.','Platform Engineer','Kubernetes, ArgoCD, Pulumi',90],['Ana M.','SRE','GKE, Terraform',86]]}
];
$('#lxPresets').innerHTML=PR.map((p,i)=>`<button type="button" data-p="${i}">${p.q}</button>`).join('');
let pt=[];
function search(i){pt.forEach(clearTimeout);pt=[];const p=PR[i];
 $$('#lxPresets button').forEach(b=>b.classList.toggle('on',+b.dataset.p===i));
 const P=$('#lxParse'),B=$('#lxBucket'),R=$('#lxResults');P.innerHTML='';B.innerHTML='';R.innerHTML='';
 const d=RM?0:1;
 pt.push(setTimeout(()=>{P.innerHTML=`<small>Lens understood</small><div>${p.f.map(([k,v])=>`<span><em>${k}</em>${v}</span>`).join('')}</div>`;P.classList.add('in');},250*d));
 pt.push(setTimeout(()=>{B.innerHTML=`<small>Skills widened to</small>${p.b.map(([s,a])=>`<div class="lx-bk"><b>${s}</b>${a.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}`;},700*d));
 p.r.forEach(([n,r,s,m],k)=>pt.push(setTimeout(()=>{R.insertAdjacentHTML('beforeend',`<div class="lx-res">${av(k+i*2,n)}<div><b>${n}</b><small>${r}</small><em>${s}</em></div><span class="lx-pct" style="--p:${m}%"><b>${m}</b></span></div>`);},(1100+k*220)*d)));
}
$$('#lxPresets button').forEach(b=>b.onclick=()=>search(+b.dataset.p));
let searched=false;
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!searched){searched=true;search(0);}}),{threshold:.3}).observe($('#lens-search'));

// ---------- ATS ----------
const CA=[
 {s:87,f:[['Skill match','70%',92],['Experience','20%',82],['Education','5%',70],['Stability','5%',75]],m:['React','TypeScript','Next.js','AWS','Jest'],x:['GraphQL'],v:'Strong frontend depth with production Next.js and AWS. Missing hands-on GraphQL; worth probing in interview. Recommended for shortlist.'},
 {s:64,f:[['Skill match','70%',66],['Experience','20%',60],['Education','5%',80],['Stability','5%',40]],m:['React','JavaScript','Redux'],x:['TypeScript','Next.js','AWS'],v:'Solid React fundamentals but limited TypeScript and cloud experience, and three short roles in two years. Consider for a mid-level opening instead.'}
];
function ats(i){const c=CA[i];$$('#lxCandSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.c===i));
 const r=$('#lxRing'),L=2*Math.PI*50;r.style.strokeDasharray=L;r.style.strokeDashoffset=L;requestAnimationFrame(()=>requestAnimationFrame(()=>r.style.strokeDashoffset=L*(1-c.s/100)));
 const el=$('#lxScore');let n=0;const step=()=>{n=Math.min(c.s,n+3);el.textContent=n;if(n<c.s)requestAnimationFrame(step);};RM?el.textContent=c.s:step();
 $('#lxFactors').innerHTML=c.f.map(([l,w,v])=>`<div><span>${l}<small>${w}</small></span><i><u style="--w:${v}%"></u></i><b>${v}</b></div>`).join('');
 $('#lxMatched').innerHTML=c.m.map(x=>`<span>✓ ${x}</span>`).join('');$('#lxMissing').innerHTML=c.x.map(x=>`<span>${x}</span>`).join('');
 $('#lxVerdict').textContent=c.v;}
$$('#lxCandSeg button').forEach(b=>b.onclick=()=>ats(+b.dataset.c));
let atsDone=false;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!atsDone){atsDone=true;ats(0);}}),{threshold:.3}).observe($('#scoring'));

// ---------- CALL ----------
const TR=[['ai','Hi Jakub, thanks for joining. First question: how would you roll out a change to a production Kubernetes cluster without downtime?'],['c','I’d use a rolling update with readiness probes and a max-unavailable of zero, and keep a canary for risky changes behind Argo Rollouts.'],['ai','Good. How do you manage Terraform state across several teams?'],['c','Remote state in S3 with DynamoDB locking, separate workspaces per environment, and module versioning so teams don’t break each other.'],['ai','Thanks. Last one: tell me about an incident you led.']];
let ct=[];
function call(){ct.forEach(clearTimeout);ct=[];const T=$('#lxTranscript');T.innerHTML='';$('#lxCard').classList.remove('in');
 TR.forEach(([w,t],k)=>ct.push(setTimeout(()=>{T.insertAdjacentHTML('beforeend',`<div class="lx-msg lx-msg--${w}"><small>${w==='ai'?'AI interviewer':'Candidate'}</small>${t}</div>`);T.scrollTop=T.scrollHeight;},RM?0:k*1300)));
 ct.push(setTimeout(()=>$('#lxCard').classList.add('in'),RM?0:TR.length*1300+300));}
$('#lxReplay').onclick=call;
let callDone=false;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!callDone){callDone=true;call();}}),{threshold:.35}).observe($('#screening'));

// ---------- MARKET ----------
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('#market').classList.add('lx-on');}),{threshold:.25}).observe($('#market'));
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
const targets=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}})},{rootMargin:'-30% 0px -60% 0px'});
 targets.forEach(t=>io.observe(t));
}

