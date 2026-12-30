
(function(){
 var root=document.getElementById('testimonials'); if(!root) return;
 var data=[
  {company:'South River Mortgage',icon:'◇',service:'Dedicated Teams',tag:'Mortgage lending · US',metric:['Since 2023','Dedicated engineering team across Python, PHP and DevOps'],long:true,dur:12000,
   quote:"RapidBrains has been transformational for our business. We started with one staff member and a part-time team to cover our end-user support. Today we employ a small dedicated team of engineers who focus exclusively on our needs. As an engineer myself, I have been impressed with the teams’ working knowledge of various environments (both legacy and new), specifically Python, PHP, and DevOps (which had historically been challenges within our space). I’ve slowly been replacing our stateside team members with team members from RapidBrains, only to find that their code quality is better, work is completed faster, and at a lower cost. We started work together in 2023 and haven’t looked back — today I consider RapidBrains a strategic partner.",
   name:'Tyler Plack',role:'President & CTO, South River Mortgage'},
  {company:'adesso SE',icon:'◈',service:'GCC Talent',tag:'IT services · Enterprise',metric:['AI & Agentic','Delivery talent through HashRoot, RapidBrains’ GCC partner'],dur:9000,
   quote:"As adesso drives forward in the era of AI and Agentic Delivery, finding the right talent requires a partner who truly understands what we build. Working with RapidBrains through HashRoot, its primary GCC talent partner, we consistently get exceptional hiring quality and people who are genuinely invested in our vision.",
   name:'Pramod Muralidharan',role:'Managing Director, adesso SE'},
  {company:'Northstar',icon:'◈',service:'Hire on Demand',tag:'Fintech scale-up',metric:['9 days','to onboard four backend engineers'],
   quote:'We needed senior backend help before a funding milestone. RapidBrains had a shortlist in two days, and the engineers we chose were shipping in their first sprint.',
   name:'Sarah Mitchell',role:'CTO, Northstar · Fintech scale-up'},
  {company:'Orbit',icon:'⌘',service:'Dedicated Teams',tag:'SaaS startup',metric:['38%','lower monthly engineering cost'],
   quote:'As a founder, I didn’t have time to run a hiring process across three countries. RapidBrains built the team, handled payroll and compliance, and we kept full control of the roadmap.',
   name:'Daniel Brooks',role:'Founder & CEO, Orbit · SaaS startup'},
  {company:'Vertex',icon:'◉',service:'Hire Permanently',tag:'Healthtech',metric:['91%','of shortlisted candidates reached final round'],
   quote:'The vetting is genuinely practitioner-led. My hiring managers stopped spending evenings on first-round interviews, and the candidates who reached them were ready to go.',
   name:'Priya Raman',role:'Head of Talent Acquisition, Vertex · Healthtech'},
  {company:'Forma',icon:'✳',service:'Employ Globally',tag:'Enterprise',metric:['12','engineers employed in 5 countries, no new entities'],
   quote:'We wanted to hire great people where they live without opening entities. RapidBrains made contracts, payroll and IP simple, and our legal team signed off in a week.',
   name:'Marcus Lee',role:'VP Engineering, Forma · Enterprise'}
 ];
 var photos=root.querySelectorAll('.tm-photo img'), thumbs=root.querySelectorAll('.tm-thumb');
 var fades=root.querySelectorAll('.tm-fade'), i=0, timer=null, DUR=2000;
 root.style.setProperty('--tm-dur',DUR/1000+'s');
 function fit(){
  var qe=root.querySelector('#tmQuote'); if(!qe) return;
  qe.style.setProperty('font-size','16px','important');qe.style.setProperty('line-height','1.6','important');qe.style.setProperty('letter-spacing','-.01em','important');qe.scrollTop=0;
 }
 function render(n){
  var d=data[n];
  fades.forEach(function(el){el.classList.add('is-out');});
  setTimeout(function(){
   root.querySelector('#tmTop').innerHTML='<span class="tm-company"><i>'+d.icon+'</i> '+d.company+'</span><span class="tm-service">'+d.service+'</span>';
   var qe=root.querySelector('#tmQuote');qe.textContent=d.quote;qe.classList.toggle('tm-quote--long',!!d.long);fit();tmChk();
   root.querySelector('#tmPerson').innerHTML='<img src="'+photos[n].src.replace('w=1000','w=160')+'" alt=""><div><b>'+d.name+'</b><small>'+d.role+'</small></div>';
   root.querySelector('#tmMetric').innerHTML='<strong>'+d.metric[0]+'</strong><span>'+d.metric[1]+'</span>';
   root.querySelector('#tmTag').textContent=d.tag;
   fades.forEach(function(el){el.classList.remove('is-out');});
  },280);
  photos.forEach(function(p,k){p.classList.toggle('is-on',k===n);});
  thumbs.forEach(function(t,k){
   t.classList.remove('is-on'); t.setAttribute('aria-selected',k===n);
   if(k===n){void t.offsetWidth; t.classList.add('is-on');}
  });
  i=n;
 }
 function go(n){render((n+data.length)%data.length); restart();}
 function restart(){clearTimeout(timer);return; timer=setTimeout(function tick(){if(!root.classList.contains('is-paused')) render((i+1)%data.length); timer=setTimeout(tick,data[i].dur||DUR);},data[i].dur||DUR);}
 thumbs.forEach(function(t,k){t.addEventListener('click',function(){go(k);});});
 var p=document.getElementById('tmPrev'), nx=document.getElementById('tmNext');
 p&&p.addEventListener('click',function(){go(i-1);}); nx&&nx.addEventListener('click',function(){go(i+1);});
 
 root.addEventListener('mouseleave',function(){root.classList.remove('is-paused');});
 var tq=root.querySelector('#tmQuote');tq&&['mouseenter','touchstart','wheel'].forEach(function(ev){tq.addEventListener(ev,function(){root.classList.add('is-paused');},{passive:true});});
 
 var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){fit();if(!root.classList.contains('tm-open'))tmChk()},120);});
 var mb=root.querySelector('#tmMore'),RM=[mb.textContent,(document.documentElement.lang||'').slice(0,2)==='de'?'Weniger anzeigen':'Show less'];
 function tmChk(){root.classList.remove('tm-open');mb.textContent=RM[0];mb.setAttribute('aria-expanded','false');var q=root.querySelector('#tmQuote');mb.hidden=!(q.scrollHeight>q.clientHeight+2)}
 mb.addEventListener('click',function(){var o=root.classList.toggle('tm-open');mb.textContent=o?RM[1]:RM[0];mb.setAttribute('aria-expanded',o)});
 fit();tmChk(); if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fit();tmChk()});
 restart();
})();

