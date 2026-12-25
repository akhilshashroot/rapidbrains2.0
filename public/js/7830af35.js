window.PL=(function(){
// Sample rates (USD/hr) [mid, senior, lead] and US salary benchmarks (USD/yr): placeholders for preview
const ROLES={"cto": {"n": "Fractional CTO", "lvl": 0, "ab": "CT", "d": "Interim technology leadership for strategy, hiring and delivery.", "sk": ["Strategy", "Architecture", "Hiring", "Board reporting"], "r": [[45, 58], [55, 70], [65, 85]], "us": [210000, 250000, 300000]}, "dd": {"n": "Technical Due Diligence Lead", "lvl": 0, "ab": "DD", "d": "Assesses code, architecture, security and team before and after a deal.", "sk": ["Code review", "Architecture", "Security", "Team assessment"], "r": [[40, 52], [50, 64], [60, 78]], "us": [200000, 235000, 280000]}, "em": {"n": "Engineering Manager", "lvl": 0, "ab": "EM", "d": "Runs delivery for one or more squads: rituals, hiring bar, quality and stakeholder updates.", "sk": ["Delivery", "Agile", "Mentoring", "Roadmaps"], "r": [[28, 36], [34, 44], [42, 54]], "us": [170000, 205000, 245000]}, "arch": {"n": "Solutions Architect", "lvl": 0, "ab": "SA", "d": "Designs scalable, secure architecture and keeps cloud costs in check.", "sk": ["Cloud architecture", "AWS / Azure / GCP", "Microservices", "FinOps"], "r": [[32, 40], [38, 48], [46, 58]], "us": [175000, 210000, 250000]}, "be": {"n": "Backend Engineer", "lvl": 1, "ab": "BE", "d": "APIs, integrations and the services behind your product.", "sk": ["Java", "Node.js", "Python", "PostgreSQL"], "r": [[17, 23], [23, 29], [28, 36]], "us": [125000, 155000, 185000]}, "fe": {"n": "Frontend Engineer", "lvl": 1, "ab": "FE", "d": "Fast, accessible web apps and dashboards your users rely on.", "sk": ["React", "TypeScript", "Next.js", "Design systems"], "r": [[15, 21], [21, 27], [26, 33]], "us": [115000, 145000, 175000]}, "fs": {"n": "Full-stack Engineer", "lvl": 1, "ab": "FS", "d": "Ships features end to end, from database to UI.", "sk": ["React", "Node.js", "PostgreSQL", "REST / GraphQL"], "r": [[16, 22], [22, 28], [27, 34]], "us": [120000, 150000, 180000]}, "mob": {"n": "Mobile Engineer", "lvl": 1, "ab": "MB", "d": "iOS and Android apps that share your backend.", "sk": ["React Native", "Flutter", "Swift", "Kotlin"], "r": [[16, 22], [22, 28], [27, 34]], "us": [125000, 155000, 185000]}, "sre": {"n": "DevOps / SRE", "lvl": 2, "ab": "SR", "d": "CI/CD, infrastructure as code, observability and uptime you can commit to.", "sk": ["Kubernetes", "Terraform", "Datadog", "CI/CD"], "r": [[19, 25], [25, 32], [31, 40]], "us": [135000, 165000, 195000]}, "data": {"n": "Data Engineer", "lvl": 2, "ab": "DE", "d": "Pipelines, warehouses and analytics you can trust.", "sk": ["SQL", "dbt", "Snowflake", "Kafka"], "r": [[18, 24], [24, 30], [29, 37]], "us": [130000, 160000, 190000]}, "ai": {"n": "AI / LLM Engineer", "lvl": 2, "ab": "AI", "d": "Copilots, RAG search and agents built into your product, with evaluation.", "sk": ["LLMs", "RAG", "Python", "Evaluation"], "r": [[23, 31], [31, 41], [39, 51]], "us": [155000, 195000, 235000]}, "plat": {"n": "Platform Engineer", "lvl": 2, "ab": "PL", "d": "Internal platforms and paved roads that make every team faster.", "sk": ["Kubernetes", "Backstage", "CI/CD", "IaC"], "r": [[21, 27], [27, 34], [33, 42]], "us": [145000, 175000, 210000]}, "sec": {"n": "Security Engineer", "lvl": 3, "ab": "SE", "d": "Application and cloud security, identity and audit evidence.", "sk": ["AppSec", "IAM / SSO", "Threat modelling", "Pen testing"], "r": [[24, 30], [30, 38], [37, 47]], "us": [150000, 180000, 215000]}, "qa": {"n": "QA Automation Engineer", "lvl": 3, "ab": "QA", "d": "Automated regression, API and load tests so you can release with confidence.", "sk": ["Playwright", "Cypress", "k6", "API testing"], "r": [[12, 16], [16, 21], [20, 26]], "us": [95000, 120000, 145000]}, "pm": {"n": "Product Manager", "lvl": 3, "ab": "PM", "d": "Turns customer and usage data into a prioritised roadmap, specs and releases.", "sk": ["Discovery", "Analytics", "Roadmaps", "User stories"], "r": [[22, 28], [27, 35], [33, 43]], "us": [140000, 170000, 205000]}, "des": {"n": "Product Designer", "lvl": 3, "ab": "PD", "d": "UX, flows and design systems that make complex products simple.", "sk": ["Figma", "UX research", "Design systems", "Prototyping"], "r": [[15, 21], [21, 27], [26, 33]], "us": [110000, 140000, 170000]}};
const LEVELS=["Leadership &amp; diligence", "Product engineering", "Platform, data &amp; AI", "Security &amp; quality"];
const LV=["Mid-level","Senior","Lead"];
const STAGES={"dd": {"t": "Technical due diligence", "ch": "Code, architecture, security and team review before you sign.", "model": "Specialist squad", "start": "24 h kick-off", "team": {"dd": 1, "arch": 1, "sec": 1}}, "h100": {"t": "First 100 days", "ch": "Interim leadership and quick wins after the deal closes.", "model": "Team + on demand", "start": "24 h onboarding", "team": {"cto": 1, "em": 1, "be": 2, "sre": 1}}, "value": {"t": "Value creation build", "ch": "A team to ship the roadmap in the investment plan.", "model": "Dedicated Team", "start": "24 h kick-off", "team": {"em": 1, "pm": 1, "fs": 3, "qa": 1, "des": 1}}, "integ": {"t": "Add-on integration", "ch": "Merge platforms, data and teams after an add-on acquisition.", "model": "Dedicated Team", "start": "24 h kick-off", "team": {"arch": 1, "be": 2, "data": 2, "plat": 1}}};
const KW=[[/diligence|due dil|audit|assess/i,"dd"],[/cto|interim|leader|turnaround/i,"cto"],[/integrat|merge|add-on|acquisition/i,"arch"],[/platform|consolidat/i,"plat"],[/ai|llm|gpt|copilot|chatbot|agent|rag/i,"ai"],[/mobile|ios|android|app\b/i,"mob"],[/dashboard|frontend|ui|portal|web app/i,"fe"],[/api|backend|microservice|monolith|integration/i,"be"],[/data|analytics|report|warehouse|event/i,"data"],[/aws|azure|gcp|cloud|kubernetes|devops|uptime|migrat|scale/i,"sre"],[/security|sso|compliance|gdpr|soc ?2|iso/i,"sec"],[/design|ux|onboarding/i,"des"],[/architect|platform|migrat|microservice/i,"arch"],[/test|qa|quality/i,"qa"]];
return {ROLES,LEVELS,LV,STAGES,KW,defStage:"h100",calc:'budget',
 briefBase:{"cto":1},
 briefExtra:(v,sug)=>{const eng=Object.keys(sug).filter(k=>ROLES[k]&&ROLES[k].lvl>0);if(eng.length<2) sug["fs"]=(sug["fs"]||0)+1;if(ROLES.qa) sug.qa=1;}};
})();
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {ROLES,LEVELS,LV,STAGES,KW,defStage,calc,briefExtra,briefBase}=window.PL;
let team={}, lvl={}, stage=defStage, open=null, hist=[];
const usd=v=>'$'+Math.round(v).toLocaleString('en-US');
const k=v=>v>=1e6?'$'+(v/1e6).toFixed(2).replace(/\.?0+$/,'')+'M':v>=1000?'$'+(v/1000).toFixed(v>=100000?0:1).replace('.0','')+'k':usd(v);
const PH=['1500648767791-00dcc994a43e','1573496359142-b8d87734a5a2','1507003211169-0a1dd7228f2d','1580489944761-15a19d654956','1506794778202-cad84cf45f1d','1494790108377-be9c29b29330','1519085360753-af0119f7cbe7','1438761681033-6461ffad8d80','1560250097-0b93528c311a','1544005313-94ddf0286df2','1472099645785-5658abf4ff4e','1534528741775-53994a69daeb','1527980965255-d3b416303d12','1517841905240-472988babdf9','1539571696357-5a69c17a67c6'];
const RIDX=Object.keys(ROLES);
const av=(id,cls='')=>`<span class="sf-ab sf-av ${cls}"><em>${ROLES[id].ab}</em><img src="https://images.unsplash.com/photo-${PH[RIDX.indexOf(id)%PH.length]}?auto=format&fit=crop&w=160&h=160&q=70" alt="" loading="lazy" onerror="this.remove()"></span>`;
const hrs=id=>ROLES[id].hrs||40;
const rate=id=>{const r=ROLES[id].r[lvl[id]??1];return (r[0]+r[1])/2;};
const monthly=id=>rate(id)*hrs(id)*52/12;
const local=id=>ROLES[id].us[lvl[id]??1]*(hrs(id)/40)*(1.25)/12;
const fee=id=>ROLES[id].us[lvl[id]??1]*(hrs(id)/40)*.20;
function totals(){let n=0,rb=0,lc=0,f=0;for(const id in team){const q=team[id];n+=q;rb+=q*monthly(id);lc+=q*local(id);f+=q*fee(id);}return{n,rb,lc,f};}
// ---- history (undo) ----
const snap=()=>JSON.stringify({team,lvl});
function push(){hist.push(snap());if(hist.length>40)hist.shift();undoState();}
function undo(){if(!hist.length)return;const s=JSON.parse(hist.pop());team=s.team;lvl=s.lvl;paint();undoState();toast('Last change undone',false);}
function undoState(){$$('[data-undo]').forEach(b=>b.disabled=!hist.length);}
// ---- org chart ----
function nodeHTML(id){const r=ROLES[id];return `
  <div class="sf-node" data-id="${id}" tabindex="0" role="button" aria-label="${r.n}: see details">
   ${av(id)}<div class="sf-node-t"><b>${r.n}</b><small>from $${r.r[0][0]}/hr${r.hrs?' · '+r.hrs+' h/wk':''}</small></div>
   <span class="sf-q" aria-hidden="true"></span>
   <div class="sf-node-act"><button class="sf-rem" type="button" aria-label="Remove one ${r.n}">−</button><button class="sf-add" type="button" aria-label="Add ${r.n} to team">+</button></div>
  </div>`;}
function buildChart(){
 $('#sfChart').innerHTML=LEVELS.map((L,li)=>`<div class="sf-level"><span class="sf-level-name">${L}</span><div class="sf-nodes">${Object.keys(ROLES).filter(id=>ROLES[id].lvl===li).map(nodeHTML).join('')}</div></div>`).join('');
}
function paint(){
 $$('.sf-node').forEach(n=>{const q=team[n.dataset.id]||0;n.classList.toggle('sel',q>0);n.querySelector('.sf-q').textContent=q?'×'+q:'';});
 const t=totals();
 $('#sfBarN').textContent=t.n?`${t.n} ${t.n>1?'people':'person'}`:'No roles yet';
 $('#sfBarCost').textContent=t.n?usd(t.rb)+'/mo':'—';
 $('#sfBarSave').textContent=t.n&&t.lc>0?`${Math.round((1-t.rb/t.lc)*100)}% less than hiring locally`:'Add roles from the chart';
 $('#sfBar').classList.toggle('has',t.n>0);
 const ks=Object.keys(team);
 $('#sfBarAv').innerHTML=ks.slice(0,5).map(id=>av(id,'sf-av--bar')).join('')+(ks.length>5?`<i>+${ks.length-5}</i>`:'');
 const tc=$('#sfChartSum'); if(tc) tc.innerHTML=t.n?`<b>${t.n} ${t.n>1?'people':'person'}</b> · ${usd(t.rb)}/mo`:'No roles selected';
 calcOut(); if($('#sfModal').classList.contains('open')) renderModal(); if(open) renderDrawer(open);
}
function setQ(id,q,silent){q=Math.max(0,Math.min(20,q));const prev=team[id]||0;if(q===prev)return;push();if(q) team[id]=q; else delete team[id]; paint();
 if(!silent) toast(q>prev?`${ROLES[id].n} ×${q} in your team`:(q?`${ROLES[id].n} reduced to ${q}`:`${ROLES[id].n} removed`));}
// ---- drawer ----
function renderDrawer(id){
 const r=ROLES[id], q=team[id]||0, L=lvl[id]??1;
 $('#sfDrawerBody').innerHTML=`${av(id,'sf-ab--lg')}<span class="sf-eyebrow">${LEVELS[r.lvl]}</span><h3>${r.n}</h3><p>${r.d}</p>
  <div class="sf-tags">${r.sk.map(s=>`<span>${s}</span>`).join('')}</div>
  <span class="sf-lbl">Seniority</span><div class="hod-seg sf-seg">${LV.map((x,i)=>`<button type="button" data-l="${i}" class="${i===L?'on':''}">${x}</button>`).join('')}</div>
  <div class="sf-rate"><div><small>Sample rate</small><b>$${r.r[L][0]}–${r.r[L][1]}<em>/hr</em></b></div><div><small>${r.hrs?'Monthly, '+r.hrs+' h/week':'Monthly, full-time'}</small><b>${usd(monthly(id))}</b></div></div>
  <div class="sf-local">Hiring locally (US): about <b>${usd(local(id))}/mo</b> plus a <b>${usd(fee(id))}</b> recruitment fee.</div>
  <ul class="sf-facts"><li>✓ 5-stage vetted</li><li>✓ Onboarded in 24 hours</li><li>✓ Payroll &amp; compliance handled</li></ul>
  <div class="sf-drawer-cta"><div class="sf-step"><button type="button" data-d="-1" aria-label="Fewer">−</button><output>${q}</output><button type="button" data-d="1" aria-label="More">+</button></div><button class="btn" type="button" id="sfDrawerAdd">${q?'Update team':'Add to team'}</button></div>
  ${q?`<button class="sf-clear sf-remove-all" type="button" id="sfDrawerRem">Remove ${r.n} from team</button>`:''}
  <a class="hod-link" href="#">Browse ${r.n} profiles</a>`;
 $$('#sfDrawerBody .sf-seg button').forEach(b=>b.onclick=()=>{push();lvl[id]=+b.dataset.l;paint();renderDrawer(id);});
 let tmp=q||1; const out=$('#sfDrawerBody output'); out.textContent=tmp;
 $$('#sfDrawerBody .sf-step button').forEach(b=>b.onclick=()=>{tmp=Math.max(q?0:1,Math.min(20,tmp+ +b.dataset.d));out.textContent=tmp;$('#sfDrawerAdd').textContent=tmp===0?'Remove from team':(q?'Update team':'Add to team');});
 $('#sfDrawerAdd').onclick=()=>{setQ(id,tmp);closeDrawer();};
 const rm=$('#sfDrawerRem'); if(rm) rm.onclick=()=>{setQ(id,0);closeDrawer();};
}
function openDrawer(id){open=id;renderDrawer(id);$('#sfDrawer').classList.add('open');$('#sfScrim').classList.add('on');document.body.classList.add('sf-lock');setTimeout(()=>$('#sfDrawerClose').focus(),50);}
function closeDrawer(){open=null;$('#sfDrawer').classList.remove('open');if(!$('#sfModal').classList.contains('open')){$('#sfScrim').classList.remove('on');document.body.classList.remove('sf-lock');}}
// ---- modal ----
function renderModal(){
 const t=totals(), ids=Object.keys(team);
 $('#sfModalList').innerHTML=ids.length?ids.map(id=>`<div class="sf-mrow">${av(id)}<div><b>${ROLES[id].n}</b><small>${LV[lvl[id]??1]}${ROLES[id].hrs?' · '+ROLES[id].hrs+' h/week':''} · ${usd(monthly(id))}/mo each</small></div><div class="sf-step"><button type="button" data-id="${id}" data-d="-1" aria-label="Fewer">−</button><output>${team[id]}</output><button type="button" data-id="${id}" data-d="1" aria-label="More">+</button></div><b class="sf-mcost">${usd(team[id]*monthly(id))}</b><button class="sf-mdel" type="button" data-del="${id}" aria-label="Remove ${ROLES[id].n}">×</button></div>`).join(''):'<p class="sf-empty">Your team is empty. Pick a starting point or add roles from the chart.</p>';
 $$('#sfModalList .sf-step button').forEach(b=>b.onclick=()=>setQ(b.dataset.id,(team[b.dataset.id]||0)+ +b.dataset.d,true));
 $$('#sfModalList [data-del]').forEach(b=>b.onclick=()=>setQ(b.dataset.del,0,true));
 const save=Math.max(0,t.lc-t.rb);
 $('#sfMTotal').textContent=usd(t.rb); $('#sfMYear').textContent=usd(t.rb*12);
 $('#sfMLocal').textContent=usd(t.lc); $('#sfMSave').textContent=usd(save*12+t.f);
 $('#sfMPct').textContent=t.lc?Math.round((1-t.rb/t.lc)*100)+'%':'0%';
 const mx=Math.max(t.lc,t.rb,1); $('#sfMBarL').style.width=(t.lc/mx*100)+'%'; $('#sfMBarR').style.width=(t.rb/mx*100)+'%';
 $('#sfMRun').textContent=$('#sfRunGain').textContent;
}
function openModal(){renderModal();$('#sfModal').classList.add('open');$('#sfScrim').classList.add('on');document.body.classList.add('sf-lock');setTimeout(()=>$('#sfModalClose').focus(),50);}
function closeModal(){$('#sfModal').classList.remove('open');if(!open){$('#sfScrim').classList.remove('on');document.body.classList.remove('sf-lock');}}
// ---- toast with undo ----
let tt; function toast(m,canUndo){const el=$('#sfToast');el.innerHTML=`<b>✓</b><span>${m}</span><button type="button" class="sf-t-rev">Review team</button>`;el.classList.add('on');
 const u=el.querySelector('.sf-t-undo'); if(u) u.onclick=()=>{undo();};
 el.querySelector('.sf-t-rev').onclick=openModal;clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),4200);}
// ---- sliders: light gradient fill ----
function fill(inp){if(!inp)return;const p=(inp.value-inp.min)/(inp.max-inp.min)*100;inp.style.setProperty('--p',p+'%');}
// ---- runway / budget ----
function calcOut(){
 const t=totals(), cashEl=$('#sfCash'); if(!cashEl) return;
 fill(cashEl); fill($('#sfBurn'));
 const cash=+cashEl.value;
 $('#sfCashOut').textContent=k(cash)+(calc==='budget'?' a year':'');
 const mx2=(a,b)=>Math.max(a,b,1);
 if(calc==='budget'){
  const yRB=t.rb*12, yL=t.lc*12+t.f;
  const hRB=t.n?Math.floor(cash/(yRB/t.n)):0, hL=t.n?Math.floor(cash/(yL/t.n)):0;
  $('#sfRunRB').textContent=t.n?hRB:'—'; $('#sfRunL').textContent=t.n?hL:'—';
  $('#sfRunGain').textContent=t.n?`+${Math.max(0,hRB-hL)} engineers`:'Add a team';
  const m=mx2(hRB,hL); $('#sfRunBarRB').style.width=t.n?(hRB/m*100)+'%':'0'; $('#sfRunBarL').style.width=t.n?(hL/m*100)+'%':'0';
  $('#sfRunTeam').textContent=t.n?`Based on your ${t.n}-person mix: ${usd(yRB)} a year with RapidBrains vs ${usd(yL)} hiring locally`:'Pick a starting point above to load a team.';
  return;
 }
 const burn=+$('#sfBurn').value; $('#sfBurnOut').textContent=k(burn)+'/mo';
 const rRB=cash/(burn+t.rb), rL=cash/(burn+t.lc+(t.f/12));
 $('#sfRunRB').textContent=t.n?rRB.toFixed(1):'—'; $('#sfRunL').textContent=t.n?rL.toFixed(1):'—';
 const g=t.n?Math.max(0,rRB-rL):0; $('#sfRunGain').textContent=t.n?`+${g.toFixed(1)} months`:'Add a team';
 const m=mx2(rRB,rL); $('#sfRunBarRB').style.width=t.n?(rRB/m*100)+'%':'0'; $('#sfRunBarL').style.width=t.n?(rL/m*100)+'%':'0';
 $('#sfRunTeam').textContent=t.n?`${t.n} people · ${usd(t.rb)}/mo with RapidBrains vs ${usd(t.lc)}/mo locally`:'Pick a stage above to load a team.';
}
// ---- stage ----
function setStage(s,load){stage=s;const S=STAGES[s];
 $$('.sf-stage-tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.s===s);b.setAttribute('aria-selected',b.dataset.s===s);});
 $('#sfStageT').textContent=S.t;$('#sfStageCh').textContent=S.ch;$('#sfStageModel').textContent=S.model;$('#sfStageStart').textContent=S.start;
 const n=Object.values(S.team).reduce((a,b)=>a+b,0);$('#sfStageSize').textContent=`${n} ${n>1?'people':'person'}`;
 if(load){if(Object.keys(team).length) push(); team={...S.team};paint();}
}
// ---- brief builder (keyword mapping, illustrative of LENS) ----
function brief(){
 const v=$('#sfBrief').value.trim(); if(!v){$('#sfBriefOut').innerHTML='';return;}
 const sug={...briefBase}; KW.forEach(([re,id])=>{if(re.test(v)) sug[id]=(sug[id]||0)+1;});
 briefExtra(v,sug);
 const cost=Object.entries(sug).reduce((a,[id,q])=>a+q*monthly(id),0);
 $('#sfBriefOut').innerHTML=`<div class="sf-brief-res"><span class="sf-eyebrow">Suggested starting team</span><div class="sf-brief-roles">${Object.entries(sug).map(([id,q])=>`<span>${av(id,'sf-av--sm')}${ROLES[id].n}${q>1?' ×'+q:''}</span>`).join('')}</div><div class="sf-brief-foot"><div><small>Estimated</small><b>${usd(cost)}/mo</b></div><button class="btn" type="button" id="sfBriefUse">Load into my team</button></div></div>`;
 $('#sfBriefUse').onclick=()=>{push();team={...sug};paint();openModal();};
}
// ---- wire up ----
buildChart();
$('#sfChart').addEventListener('click',e=>{const n=e.target.closest('.sf-node');if(!n)return;const id=n.dataset.id;
 if(e.target.closest('.sf-add')){setQ(id,(team[id]||0)+1);return;}
 if(e.target.closest('.sf-rem')){setQ(id,(team[id]||0)-1);return;}
 openDrawer(id);});
$('#sfChart').addEventListener('keydown',e=>{const n=e.target.closest('.sf-node');if(n&&(e.key==='Enter'||e.key===' ')&&e.target===n){e.preventDefault();openDrawer(n.dataset.id);}});
$$('.sf-stage-tabs button').forEach(b=>b.addEventListener('click',()=>setStage(b.dataset.s,true)));
$('#sfDrawerClose').onclick=closeDrawer; $('#sfModalClose').onclick=closeModal;
$('#sfScrim').onclick=()=>{closeDrawer();closeModal();};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeModal();}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();undo();}});
$('#sfBarBtn').onclick=openModal;
const clear=()=>{if(!Object.keys(team).length)return;push();team={};paint();toast('Team cleared');};
$$('[data-clear]').forEach(b=>b.onclick=clear);
$$('[data-undo]').forEach(b=>b.onclick=undo);
$$('[data-open-team]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openModal();}));
['#sfCash','#sfBurn'].forEach(s=>{const el=$(s); if(el) el.addEventListener('input',calcOut);});
$('#sfBrief').addEventListener('input',brief);
$$('.sf-brief-ex button').forEach(b=>b.onclick=()=>{$('#sfBrief').value=b.textContent;brief();});
$('#sfMForm').addEventListener('submit',e=>{e.preventDefault();$('#sfMForm').innerHTML='<p class="sf-sent">✓ Thanks. A RapidBrains talent partner will email your team plan within the hour.</p>';});
const bar=$('#sfBar'), planner=$('#planner');
const io=new IntersectionObserver(es=>es.forEach(en=>bar.classList.toggle('show',en.isIntersecting||Object.keys(team).length>0&&en.boundingClientRect.top<0)),{threshold:0});
io.observe(planner);
setStage(defStage,true); hist=[]; undoState();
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

