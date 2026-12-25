(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var hdr=$('header');function hh(){if(hdr)document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px')}hh();addEventListener('resize',hh);
function toast(m){var t=$('#toast');if(!t)return;if(m)t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},3200)}

/* header + modal */
var nav=$('#nav'),tg=$('#menuToggle');if(tg&&nav)tg.addEventListener('click',function(){nav.classList.toggle('open')});
var modal=$('#contactModal');
$$('a[href="#contact"]').forEach(function(a){a.addEventListener('click',function(e){if(!modal)return;e.preventDefault();modal.classList.add('open')})});
if(modal){var cm=$('#closeModal');if(cm)cm.addEventListener('click',function(){modal.classList.remove('open')});modal.addEventListener('click',function(e){if(e.target===modal)modal.classList.remove('open')});
 var cf=$('#contactForm');if(cf)cf.addEventListener('submit',function(e){e.preventDefault();modal.classList.remove('open');cf.reset();toast("Thanks. We'll be in touch shortly. (Demo)")})}
$$('footer form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.reset();toast('Subscribed. (Demo)')})});

/* reveal */
var rv=$$('.rbh-rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});

/* hero brief -> form */
var hp=$('#heroPrompt'),hg=$('#heroPromptGo'),brief=$('#cbBrief'),form=$('#rbCbForm');
function send(){var v=(hp.value||'').trim()||hp.placeholder;if(brief)brief.value=v;var cb=$('#callback');scrollTo({top:cb.getBoundingClientRect().top+scrollY-60,behavior:'smooth'});
 if(form){form.classList.remove('rbh-flash');void form.offsetWidth;form.classList.add('rbh-flash')}setTimeout(function(){var n=$('#rbCbForm input[name=name]');if(n)n.focus({preventScroll:true})},700)}
if(hp){hp.addEventListener('keydown',function(e){if(e.key==='Enter')send()});hg.addEventListener('click',send)}

/* profiles: Discover "Available right now" slider + filters */
var rail=$('#talentGrid'),empty=$('#talentEmpty'),prev=$('#tPrev'),next=$('#tNext'),chips=$$('#talentChips button'),fL=$('#fLv'),fC=$('#fCountry'),fT=$('#fTz'),fE=$('#fEng'),fR=$('#fReset'),ty='all',tn=$('#typeNote');
var TN={all:'',frontend:'<b>Front-end React.js developer.</b> Turns Figma designs into fast, accessible components and wires them to your APIs. Mid-level to senior, from $24/hr.',
 fullstack:'<b>Full-stack React.js developer.</b> Owns features end to end: React.js front end, a Node.js, Python or .NET API and the database. Senior, from $32/hr.',
 nextjs:'<b>Next.js specialist.</b> Chooses SSR, SSG or Server Components route by route for SEO, speed and hosting cost. Senior, from $32/hr.',
 dashboards:'<b>Dashboard engineer.</b> Data-heavy interfaces with complex state, large tables, charts, permissions and real-time updates. Senior to lead, from $32/hr.',
 migration:'<b>Migration &amp; performance engineer.</b> Class components to hooks, CRA to Vite, Pages to App Router, React 18 to 19, and Core Web Vitals fixes. Senior to lead, from $32/hr.',
 design:'<b>Design-system engineer.</b> A shared component library with tokens, accessibility and versioning that several squads can rely on. Senior to lead, from $32/hr.'};
function arrows(){if(!prev)return;prev.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4}
function has(v,list){return v==='all'||(list||'').split(' ').indexOf(v)>-1}
function filt(){var n=0;$$('.dc-bcard',rail).forEach(function(c){var ok=has(ty,c.dataset.type)&&(fL.value==='all'||c.dataset.level===fL.value)&&(fC.value==='all'||c.dataset.country===fC.value)&&has(fT.value,c.dataset.tz)&&has(fE.value,c.dataset.eng);c.classList.toggle('hide',!ok);if(ok)n++});
 empty.hidden=n>0;fR.hidden=(ty==='all'&&fL.value==='all'&&fC.value==='all'&&fT.value==='all'&&fE.value==='all');if(tn){tn.innerHTML=TN[ty];tn.classList.toggle('on',ty!=='all')}rail.scrollLeft=0;setTimeout(arrows,60)}
if(rail){chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('on')});b.classList.add('on');ty=b.dataset.f;filt()})});
 [fL,fC,fT,fE].forEach(function(x){x.addEventListener('change',filt)});
 fR.addEventListener('click',function(){fL.value=fC.value=fT.value=fE.value='all';ty='all';chips.forEach(function(x){x.classList.toggle('on',x.dataset.f==='all')});filt()});
 function step(d){var c=$('.dc-bcard:not(.hide)',rail);rail.scrollBy({left:d*((c?c.getBoundingClientRect().width:300)+15),behavior:'smooth'})}
 prev.addEventListener('click',function(){step(-1)});next.addEventListener('click',function(){step(1)});
 rail.addEventListener('scroll',function(){requestAnimationFrame(arrows)});addEventListener('resize',arrows);arrows()}


/* hero: Lens IQ search */
var lensEl=$('#lens');
if(lensEl){var lq=$('#lensQ'),lst=$('#lensList'),lead=$('#lensLead');
 var cards=$$('#talentGrid .dc-bcard').map(function(c){var im=$('img',c),sm=$('small',c).textContent.split(' · ');return{n:$('.dc-b-top b',c).textContent,img:im?im.src:'',t:$('h3',c).textContent,city:sm[0],y:sm[1]+' · '+(sm[2]||''),lv:c.dataset.level,tz:c.dataset.tz,type:c.dataset.type||'',k:$$('.skill-tags span',c).map(function(s){return s.textContent.toLowerCase()}).join(' '),r:$('.dc-b-ft strong',c).textContent+'<small>/hr</small>'}});
 function score(q,p){var s=0;q=q.toLowerCase();
  var tz=/cet|german|berlin|munich|europe|\beu\b|uk|london|amsterdam|paris/.test(q)?'eu':/\bus\b|usa|america|est\b|pst\b|new york|san francisco/.test(q)?'us':/apac|asia|singapore|australia|sydney|dubai|uae/.test(q)?'apac':'';
  if(tz&&p.tz.split(' ').indexOf(tz)>-1)s+=30;
  var lv=/lead|architect|principal/.test(q)?'Lead':/senior|\bsr\b/.test(q)?'Senior':/mid|junior/.test(q)?'Mid-level':'';if(lv&&p.lv===lv)s+=20;
  [['next','nextjs'],['full-stack','fullstack'],['fullstack','fullstack'],['node','fullstack'],['mern','fullstack'],['dashboard','dashboards'],['fintech','dashboards'],['design system','design'],['storybook','design'],['migrat','migration'],['performance','migration'],['front-end','frontend'],['frontend','frontend']].forEach(function(x){if(q.indexOf(x[0])>-1&&p.type.indexOf(x[1])>-1)s+=12});
  q.split(/[^a-z0-9.+]+/).forEach(function(w){if(w.length>2&&p.k.indexOf(w)>-1)s+=4});return s}
 function run(q){q=(q||'').trim()||lq.placeholder;lq.value=q;lensEl.classList.remove('done');lensEl.classList.add('loading');lead.classList.remove('sent');
  var top=cards.map(function(p,i){return[score(q,p)-i*.01,p]}).sort(function(a,b){return b[0]-a[0]}).slice(0,3).map(function(x){return x[1]});
  setTimeout(function(){lst.innerHTML=top.map(function(p,i){var m=[97,94,91][i];return '<div class="rbh-lr"><div class="rbh-lr-av">'+(p.img?'<img src="'+p.img+'" alt="" onerror="this.remove()">':'')+'<span>'+p.n[0]+'</span></div><div><b>'+p.t+'</b><small>'+p.n+' · '+p.city+' · '+p.y+'</small><div class="rbh-meter"><em><i style="width:'+m+'%"></i></em><b>'+m+'% match</b></div></div><div class="rbh-lr-r">'+p.r+'</div></div>'}).join('');
   lensEl.classList.remove('loading');lensEl.classList.add('done')},1100)}
 $('#lensForm').addEventListener('submit',function(e){e.preventDefault();run(lq.value)});
 $$('#lensSug button').forEach(function(b){b.addEventListener('click',function(){run(b.dataset.q)})});
 $('#lensEdit').addEventListener('click',function(e){e.preventDefault();lensEl.classList.remove('done');lq.focus();lq.select()});
 lead.addEventListener('submit',function(e){e.preventDefault();var i=$('input',lead),w=$('.rbh-lens-f',lead);if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value)){w.classList.add('err');i.focus();return}w.classList.remove('err');lead.classList.add('sent')})}

/* steps: black number follows scroll position */
var tl=$$('.rbh-tl li'),tlw=$('.rbh-tl');
function tlSpy(){if(!tl.length)return;var mid=innerHeight*.45,best=0,bd=1e9;tl.forEach(function(li,i){var r=li.getBoundingClientRect(),d=Math.abs(r.top+40-mid);if(d<bd){bd=d;best=i}});
 tl.forEach(function(li,i){li.classList.toggle('on',i===best);li.classList.toggle('done',i<best)});
 var r=tlw.getBoundingClientRect(),p=Math.min(1,Math.max(0,(mid-r.top)/r.height));tlw.style.setProperty('--p',p)}
addEventListener('scroll',function(){requestAnimationFrame(tlSpy)},{passive:true});tlSpy();

/* specialist explorer */
var tabs=$$('.rbh-tab'),panels=$$('.rbh-panel');
tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x,j){x.classList.toggle('on',j===i);x.setAttribute('aria-selected',j===i)});panels.forEach(function(p,j){p.classList.toggle('on',j===i)})})});

/* segmented helper */
function seg(id,cb){var bs=$$('#'+id+' button');bs.forEach(function(b,i){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');cb(i,b)})})}

/* calculator */
var mids=[21.5,28,37,48.5],engF=[1,.5],LOC=[[5380,7490,9120,10760],[7200,10500,13800,17000],[5760,8400,11040,13600],[5900,8610,11320,13940]],mktN=['Germany','United States','United Kingdom','Australia'],lvN=['Junior','Mid-level','Senior','Lead'];
var L=2,E=0,M=0;var fmt=function(n){return '$'+(Math.round(n/10)*10).toLocaleString('en-US')};
function calc(){var s=+$('#teamSize').value,d=+$('#duration').value,rb=mids[L]*173*engF[E]*s,lc=LOC[M][L]*engF[E]*s,sv=Math.max(0,lc-rb);
 $('#monthlyCost').textContent=fmt(rb);$('#rbCost').textContent=fmt(rb);$('#localCost').textContent=fmt(lc);$('#saveCost').textContent=fmt(sv*d);
 $('#savePct').textContent=Math.round(sv/lc*100)+'%';$('#locLabel').textContent='Local hire, '+mktN[M]+(M===0?' (incl. employer costs)':'');
 var mx=Math.max(rb,lc);$('#rbBar').style.width=(rb/mx*100)+'%';$('#locBar').style.width=(lc/mx*100)+'%';
 $('#teamLabel').textContent=s+(s===1?' developer':' developers');var dt=d+(d===1?' month':' months');$('#durationLabel').textContent=dt;$('#durTxt').textContent=dt;
 $('#priceSummary').textContent=s+' × '+lvN[L]+' React.js · '+['Full-time','Part-time'][E]}
if($('#teamSize')){seg('segLevel',function(i){L=i;calc()});seg('segEng',function(i){E=i;calc()});seg('segMarket',function(i){M=i;calc()});
 ['teamSize','duration'].forEach(function(id){$('#'+id).addEventListener('input',calc)});calc()}

/* models accordion */
var accs=$$('.rbh-acc');accs.forEach(function(a){function on(){accs.forEach(function(x){x.classList.toggle('on',x===a);x.setAttribute('aria-expanded',x===a)})}a.addEventListener('click',on);a.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover) and (min-width:981px)').matches)on()})});

/* time-zone overlap planner */
var regions=[{n:'Eastern Europe',s:'Poland · UTC+1',o:1},{n:'India',s:'Bengaluru · UTC+5:30',o:5.5},{n:'Latin America',s:'Brazil · UTC−3',o:-3},{n:'Philippines',s:'Manila · UTC+8',o:8},{n:'Africa',s:'Nairobi · UTC+3',o:3}];
var rowsEl=$('#tzRows');
function norm(h){return ((h%24)+24)%24}
function segs(a,len){a=norm(a);var e=a+len;return e<=24?[[a,e]]:[[a,24],[0,e-24]]}
function ov(a1,l1,a2,l2){var t=0;segs(a1,l1).forEach(function(x){segs(a2,l2).forEach(function(y){t+=Math.max(0,Math.min(x[1],y[1])-Math.max(x[0],y[0]))})});return t}
function bands(el,a,l,cls){segs(a,l).forEach(function(s){var b=document.createElement('i');b.className='rbh-band '+cls;b.style.left=(s[0]/24*100)+'%';b.style.width=((s[1]-s[0])/24*100)+'%';el.appendChild(b)})}
function ovBands(el,a1,l1,a2,l2){segs(a1,l1).forEach(function(x){segs(a2,l2).forEach(function(y){var s=Math.max(x[0],y[0]),e=Math.min(x[1],y[1]);if(e>s){var b=document.createElement('i');b.className='rbh-band rbh-band--ov';b.style.left=(s/24*100)+'%';b.style.width=((e-s)/24*100)+'%';el.appendChild(b)}})})}
function fmtH(h){return (Math.round(h*2)/2)+(h===1?' hr':' hrs')}
function plan(off,label){var you=9-off,yt=$('#trackYou');yt.innerHTML='';bands(yt,you,8,'rbh-band--you');$('#youLbl').textContent=label+' · 9:00–17:00';
 rowsEl.innerHTML='';regions.forEach(function(r){var st=9-r.o,len=9,base=ov(you,8,st,len),shift=0;
  if(base<4){for(var k=0.5;k<=12;k+=0.5){if(ov(you,8,st+k,len)>=4){shift=k;break}if(ov(you,8,st-k,len)>=4){shift=-k;break}}}
  var s2=st+shift,got=ov(you,8,s2,len);
  var row=document.createElement('div');row.className='rbh-row';
  var localStart=9+shift,ls=norm(localStart),le=norm(localStart+9);function hm(h){var H=Math.floor(h),m=Math.round((h-H)*60);return (H<10?'0':'')+H+':'+(m<10?'0':'')+m}
  row.innerHTML='<div class="rbh-row-l"><b>'+r.n+'</b><small>'+r.s+' · '+(shift?'shifted '+hm(ls)+'–'+hm(le):'09:00–18:00')+'</small></div><div class="rbh-track"></div><div class="rbh-row-r"><b>'+fmtH(got)+'</b>'+(shift?'shared, shifted':'shared')+'</div>';
  var tr=row.querySelector('.rbh-track');bands(tr,s2,len,'rbh-band--dev');ovBands(tr,you,8,s2,len);rowsEl.appendChild(row)})}
if(rowsEl){seg('segTz',function(i,b){plan(+b.dataset.o,b.textContent)});plan(1,'Germany (CET)')}

/* faq: homepage template */
var cats=$$('#faqTabs .content-tab'),qas=$$('#faqList .faq-item');
function showCat(c){cats.forEach(function(b){b.classList.toggle('active',b.dataset.faq===c)});var f=true;qas.forEach(function(q){var on=q.dataset.tab===c;q.hidden=!on;q.classList.toggle('open',on&&f);if(on)f=false})}
cats.forEach(function(b){b.addEventListener('click',function(){showCat(b.dataset.faq)})});
qas.forEach(function(q){var h=$('.faq-question',q);function t(){q.classList.toggle('open')}h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});if(cats.length)showCat('0');

/* copy JD */
var cj=$('#copyJD');if(cj)cj.addEventListener('click',function(){var t=$$('#jdText p').map(function(p){return p.innerText}).join('\n');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cj.textContent='Copied ✓'},function(){cj.textContent='Select the text to copy'});setTimeout(function(){cj.textContent='Copy template'},2200)});

/* callback */
if(form)form.addEventListener('submit',function(e){e.preventDefault();var bad=$$('input',form).filter(function(i){return !i.value.trim()||(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value))});$$('input',form).forEach(function(i){i.classList.toggle('err',bad.indexOf(i)>-1)});if(bad.length){bad[0].focus();return}form.reset();toast("Thanks. We'll call you back within one business day. (Demo)")});

/* scroll spy + sticky bar */
var groups=[$$('.rbh-subnav a'),$$('.rbh-toc > a')].map(function(ls){return ls.map(function(a){return [a,document.getElementById(a.getAttribute('href').slice(1))]}).filter(function(p){return p[1]})});
var bar=$('#rbhBar'),hero=$('#hire-hero'),cbs=$('#callback'),subIn=$('.rbh-subnav-in');
function spy(){var y=scrollY+180;groups.forEach(function(g,gi){var cur=null;g.forEach(function(p){if(p[1].getBoundingClientRect().top+scrollY<=y)cur=p[0]});
 if(gi===0&&g.length){var last=g[g.length-1][1];if(y>last.getBoundingClientRect().top+scrollY+last.offsetHeight)cur=null}
 g.forEach(function(p){var on=p[0]===cur;if(on&&gi===0&&!p[0].classList.contains('on')&&subIn)subIn.scrollTo({left:rbNavX(subIn,p[0]),behavior:'smooth'});p[0].classList.toggle('on',on)})});
 var sn=$('.rbh-subnav'),why=$('#why-rapidbrains');if(sn&&why){var hv=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||78;sn.classList.toggle('show',why.getBoundingClientRect().top<=hv+120)}
 if(bar){bar.classList.toggle('show',hero.getBoundingClientRect().bottom<0&&cbs.getBoundingClientRect().top>innerHeight*.9)}}
addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});spy();
})();

