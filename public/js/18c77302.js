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
(function(){
 const q=document.getElementById('dcSearch'), cards=[...document.querySelectorAll('#dcGrid .dc-card')], empty=document.getElementById('dcEmpty');
 let cat='all';
 function apply(){
  const s=(q.value||'').trim().toLowerCase(); let shown=0;
  cards.forEach(c=>{const ok=(cat==='all'||c.dataset.cat===cat)&&(!s||c.dataset.name.includes(s));c.hidden=!ok;if(ok)shown++;});
    empty.hidden=shown>0;
 }
 q.addEventListener('input',apply);
 document.getElementById('dcChips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;e.currentTarget.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));apply();});
 document.querySelectorAll('.dc-search-hints button').forEach(b=>b.addEventListener('click',()=>{q.value=b.dataset.q;apply();document.getElementById('popular').scrollIntoView({behavior:'smooth'});}));
 const tc=document.getElementById('talentChips');
 tc&&tc.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tc.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('#talentGrid .talent-card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.level!==b.dataset.f));});
})();

// ---- Index search: highlight matches ----
(function(){
 const inp=document.getElementById('dcIdxSearch'), out=document.getElementById('dcIdxCount'), idx=document.getElementById('dcIndex');
 if(!inp) return;
 const items=[...idx.querySelectorAll('li')];
 items.forEach(li=>{const n=li.querySelector('.dc-nm');n.dataset.raw=n.textContent;});
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 function run(){
  const s=inp.value.trim(); let hits=0, first=null;
  idx.classList.toggle('searching',!!s);
  items.forEach(li=>{
   const n=li.querySelector('.dc-nm'), raw=n.dataset.raw;
   if(!s){n.textContent=raw;li.classList.remove('hit');return;}
   const re=new RegExp('('+esc(s)+')','ig');
   if(re.test(raw)){hits++; if(!first) first=li; li.classList.add('hit'); n.innerHTML=raw.replace(re,'<mark>$1</mark>');}
   else {li.classList.remove('hit'); n.textContent=raw;}
  });
  out.textContent=!s?'Type to highlight a specialism':hits?`${hits} match${hits>1?'es':''}`:'No match. We cover 500+ skills; tell us what you need.';
  if(first){const r=first.getBoundingClientRect(); if(r.top<80||r.bottom>innerHeight) first.scrollIntoView({behavior:'smooth',block:'center'});}
 }
 inp.addEventListener('input',run);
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

