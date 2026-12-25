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

const JOBS=[{"id": "RB-J-1201", "t": "Senior React.js Developer", "co": "Series B fintech \u00b7 Berlin, Germany", "cat": "Frontend", "lvl": "Senior", "type": "Contract", "tz": "CET", "sk": ["React.js", "TypeScript", "Next.js"], "lo": 22, "hi": 28, "u": "hr", "d": 1, "hot": true}, {"id": "RB-J-1202", "t": "Lead Backend Engineer (Java)", "co": "Payments platform \u00b7 Amsterdam, Netherlands", "cat": "Backend", "lvl": "Lead", "type": "Full-time", "tz": "CET", "sk": ["Java", "Spring Boot", "Kafka"], "lo": 52, "hi": 64, "u": "k", "d": 2, "hot": false}, {"id": "RB-J-1203", "t": "AI / LLM Engineer", "co": "B2B SaaS \u00b7 Austin, USA", "cat": "Data & AI", "lvl": "Senior", "type": "Contract", "tz": "US", "sk": ["Python", "LLMs", "RAG"], "lo": 30, "hi": 40, "u": "hr", "d": 1, "hot": true}, {"id": "RB-J-1204", "t": "DevOps Engineer", "co": "Healthtech \u00b7 London, UK", "cat": "Cloud & DevOps", "lvl": "Mid-level", "type": "Contract", "tz": "CET", "sk": ["Kubernetes", "Terraform", "AWS"], "lo": 18, "hi": 24, "u": "hr", "d": 3, "hot": false}, {"id": "RB-J-1205", "t": "Full-stack Developer (MERN)", "co": "E-commerce brand \u00b7 Munich, Germany", "cat": "Full-stack", "lvl": "Senior", "type": "Contract", "tz": "CET", "sk": ["React.js", "Node.js", "MongoDB"], "lo": 20, "hi": 26, "u": "hr", "d": 4, "hot": false}, {"id": "RB-J-1206", "t": "Flutter Developer", "co": "Mobility start-up \u00b7 Lisbon, Portugal", "cat": "Mobile", "lvl": "Mid-level", "type": "Part-time", "tz": "CET", "sk": ["Flutter", "Dart", "Firebase"], "lo": 15, "hi": 20, "u": "hr", "d": 2, "hot": false}, {"id": "RB-J-1207", "t": "Senior Data Engineer", "co": "Logistics scale-up \u00b7 Chicago, USA", "cat": "Data & AI", "lvl": "Senior", "type": "Full-time", "tz": "US", "sk": ["Spark", "Airflow", "Snowflake"], "lo": 44, "hi": 54, "u": "k", "d": 5, "hot": false}, {"id": "RB-J-1208", "t": "QA Automation Engineer", "co": "Insurance software \u00b7 Zurich, Switzerland", "cat": "QA", "lvl": "Mid-level", "type": "Contract", "tz": "CET", "sk": ["Playwright", "Cypress", "API testing"], "lo": 13, "hi": 18, "u": "hr", "d": 3, "hot": false}, {"id": "RB-J-1209", "t": "Senior .NET Developer", "co": "Manufacturing group \u00b7 Stuttgart, Germany", "cat": "Backend", "lvl": "Senior", "type": "Contract", "tz": "CET", "sk": ["C#", ".NET 8", "Azure"], "lo": 20, "hi": 26, "u": "hr", "d": 6, "hot": false}, {"id": "RB-J-1210", "t": "iOS Engineer", "co": "Consumer app \u00b7 New York, USA", "cat": "Mobile", "lvl": "Senior", "type": "Contract", "tz": "US", "sk": ["Swift", "SwiftUI", "CI/CD"], "lo": 22, "hi": 28, "u": "hr", "d": 2, "hot": true}, {"id": "RB-J-1211", "t": "Engineering Manager", "co": "SaaS scale-up \u00b7 Dublin, Ireland", "cat": "Full-stack", "lvl": "Lead", "type": "Full-time", "tz": "CET", "sk": ["People leadership", "Delivery", "Node.js"], "lo": 62, "hi": 78, "u": "k", "d": 7, "hot": false}, {"id": "RB-J-1212", "t": "Python Developer (Django)", "co": "Edtech \u00b7 Singapore", "cat": "Backend", "lvl": "Mid-level", "type": "Contract", "tz": "APAC", "sk": ["Python", "Django", "PostgreSQL"], "lo": 15, "hi": 21, "u": "hr", "d": 4, "hot": false}, {"id": "RB-J-1213", "t": "Angular Developer", "co": "Energy software \u00b7 Vienna, Austria", "cat": "Frontend", "lvl": "Mid-level", "type": "Part-time", "tz": "CET", "sk": ["Angular", "RxJS", "TypeScript"], "lo": 14, "hi": 19, "u": "hr", "d": 8, "hot": false}, {"id": "RB-J-1214", "t": "Site Reliability Engineer", "co": "Fintech \u00b7 Toronto, Canada", "cat": "Cloud & DevOps", "lvl": "Senior", "type": "Full-time", "tz": "US", "sk": ["Kubernetes", "Observability", "Go"], "lo": 48, "hi": 58, "u": "k", "d": 3, "hot": false}];
const PROFILE="#";

(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let q='',saved=new Set(),limit=6;
const tzN={CET:'Europe (CET)',US:'US hours',APAC:'APAC'};
const rateTxt=j=>j.u==='hr'?`$${j.lo}–${j.hi}<small>per hour</small>`:`$${j.lo}–${j.hi}k<small>per year</small>`;
const ini=t=>t.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const ago=d=>d===1?'1 day ago':d+' days ago';
const sel=n=>$$(`.jb-filters input[name="${n}"]:checked`).map(i=>i.value);
function filtered(){
  const f={type:sel('type'),cat:sel('cat'),lvl:sel('lvl'),tz:sel('tz')}, t=$('#jbType').value, s=q.toLowerCase();
  let r=JOBS.filter(j=>(!f.type.length||f.type.includes(j.type))&&(!t||j.type===t)&&(!f.cat.length||f.cat.includes(j.cat))&&(!f.lvl.length||f.lvl.includes(j.lvl))&&(!f.tz.length||f.tz.includes(j.tz))&&(!s||(j.t+' '+j.sk.join(' ')+' '+j.cat).toLowerCase().includes(s)));
  const norm=j=>j.u==='hr'?j.hi*2080:j.hi*1000;
  r.sort($('#jbSort').value==='rate'?(a,b)=>norm(b)-norm(a):(a,b)=>a.d-b.d);
  return r;
}
function card(j){return `<article class="jb-card${j.hot?' hot':''}" data-id="${j.id}" tabindex="0" role="button" aria-label="${j.t}: view details"><div class="jb-mono">${ini(j.t)}</div><div><h3>${j.t}${j.hot?'<span class="jb-badge">Hiring fast</span>':''}</h3><p class="jb-co" style="margin:0">${j.co}</p><div class="jb-meta"><span>${j.type}</span><span>${j.lvl}</span><span>${tzN[j.tz]} overlap</span><span>${ago(j.d)}</span></div><div class="jb-tags">${j.sk.map(s=>`<span>${s}</span>`).join('')}</div></div><div class="jb-side"><div class="jb-rate">${rateTxt(j)}</div><div class="jb-act"><button class="jb-save${saved.has(j.id)?' on':''}" type="button" aria-label="Save job">♥</button><a class="jb-apply" href="${PROFILE}">Apply</a></div></div></article>`;}
function render(){
  const r=filtered();
  $('#jbList').innerHTML=r.slice(0,limit).map(card).join('');
  $('#jbMore').parentElement.hidden=r.length<=limit; $('#jbMore').textContent=`Show more roles (${r.length-limit})`;
  $('#jbEmpty').hidden=r.length>0;
  $('#jbShown').innerHTML=`<b>${r.length}</b> of ${JOBS.length} roles`;
  const pills=[...$$('.jb-filters input:checked').map(i=>i.value),...(q?['“'+q+'”']:[]),...($('#jbType').value?[$('#jbType').value]:[])];
  $('#jbPills').innerHTML=pills.map(p=>`<button type="button" data-p="${p}">${p} ×</button>`).join('');
}
function detail(id){const j=JOBS.find(x=>x.id===id);if(!j)return;
  $('#jbDetail').innerHTML=`<div class="jb-d-top"><div class="jb-mono">${ini(j.t)}</div><div><h3>${j.t}</h3><p class="jb-co" style="margin:4px 0 0">${j.co}</p></div></div>
  <div class="jb-tags">${j.sk.map(s=>`<span>${s}</span>`).join('')}</div>
  <div class="jb-d-meta"><div><small>Pay</small><b>${rateTxt(j).replace(/<small>.*<\/small>/,j.u==='hr'?' / hour':' / year')}</b></div><div><small>Engagement</small><b>${j.type}</b></div><div><small>Seniority</small><b>${j.lvl}</b></div><div><small>Working hours</small><b>4+ h overlap, ${tzN[j.tz]}</b></div></div>
  <h4>What you’ll do</h4><ul><li>Join the client’s team and ship work in their sprints and tools.</li><li>Own features end to end with ${j.sk[0]} and ${j.sk[1]}.</li><li>Review code, share knowledge and keep quality high.</li></ul>
  <h4>What we look for</h4><ul><li>${j.lvl==='Lead'?'8+':j.lvl==='Senior'?'5+':'3+'} years of commercial experience.</li><li>Strong ${j.sk.join(', ')} skills.</li><li>Clear written and spoken English.</li></ul>
  <h4>What you get</h4><ul><li>Long-term work with a vetted client.</li><li>Monthly pay in local currency, handled by RapidBrains.</li><li>A talent partner who checks in and supports you.</li></ul>
  <p class="jb-note">Job ${j.id} · posted ${ago(j.d)} · sample listing</p>
  <div class="jb-d-cta"><a class="btn" href="${PROFILE}">Apply for this role</a><button class="jb-save${saved.has(j.id)?' on':''}" type="button" data-save="${j.id}" aria-label="Save job">♥</button></div>`;
  $('#jbDrawer').classList.add('open');$('#jbScrim').classList.add('open');$('#jbClose').focus();}
function close(){$('#jbDrawer').classList.remove('open');$('#jbScrim').classList.remove('open');}
$('#jbCount').textContent=JOBS.length;
const hq=decodeURIComponent((location.hash.match(/q=([^&]+)/)||[])[1]||'');if(hq){q=hq;$('#jbQ').value=hq;setTimeout(()=>$('#jobs').scrollIntoView(),300);}
$('#jbSearch').addEventListener('submit',e=>{e.preventDefault();q=$('#jbQ').value.trim();render();$('#jobs').scrollIntoView({behavior:'smooth'});});
$('#jbQ').addEventListener('input',e=>{q=e.target.value.trim();render();});
$('#jbType').addEventListener('change',render);
$$('.jb-pop button').forEach(b=>b.addEventListener('click',()=>{q=b.dataset.q;$('#jbQ').value=q;render();$('#jobs').scrollIntoView({behavior:'smooth'});}));
$$('.jb-filters input').forEach(i=>i.addEventListener('change',render));
$('#jbSort').addEventListener('change',render);
$$('.sk-t').forEach(b=>b.addEventListener('click',()=>{q=b.dataset.q;$('#jbQ').value=q;limit=6;render();$('#jobs').scrollIntoView({behavior:'smooth'});}));
$('#jbMore').addEventListener('click',()=>{limit+=6;render();});
$$('.jb-filters input').forEach(i=>i.addEventListener('change',()=>{limit=6;}));
$('#jbReset').addEventListener('click',()=>{$$('.jb-filters input').forEach(i=>i.checked=false);q='';$('#jbQ').value='';$('#jbType').value='';render();});
$('#jbPills').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.p;
  const i=$$('.jb-filters input').find(x=>x.value===v);if(i)i.checked=false;else if(v===$('#jbType').value)$('#jbType').value='';else{q='';$('#jbQ').value='';}render();});
$('#jbList').addEventListener('click',e=>{const c=e.target.closest('.jb-card');if(!c)return;
  if(e.target.closest('.jb-save')){const id=c.dataset.id;saved.has(id)?saved.delete(id):saved.add(id);e.target.closest('.jb-save').classList.toggle('on');return;}
  if(e.target.closest('.jb-apply'))return; detail(c.dataset.id);});
$('#jbList').addEventListener('keydown',e=>{const c=e.target.closest('.jb-card');if(c&&(e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();detail(c.dataset.id);}});
$('#jbDetail').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const id=b.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);b.classList.toggle('on');render();});
$('#jbClose').onclick=close;$('#jbScrim').onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
$('#jbAlertForm').addEventListener('submit',e=>{e.preventDefault();e.target.innerHTML='<p style="font-size:18px;color:#fff;margin:0">✓ Job alert set. We’ll email you when matching roles open.</p>';});
render();
})();

