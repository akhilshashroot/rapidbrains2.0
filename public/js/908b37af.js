(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var hdr=$('header');function hh(){if(hdr)document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px')}hh();addEventListener('resize',hh);
function toast(m){var t=$('#toast');if(!t)return;if(m)t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},3200)}
var nav=$('#nav'),tg=$('#menuToggle');if(tg&&nav)tg.addEventListener('click',function(){nav.classList.toggle('open')});
var modal=$('#contactModal');
$$('a[href="#contact"]').forEach(function(a){a.addEventListener('click',function(e){if(!modal)return;e.preventDefault();modal.classList.add('open')})});
if(modal){var cm=$('#closeModal');if(cm)cm.addEventListener('click',function(){modal.classList.remove('open')});modal.addEventListener('click',function(e){if(e.target===modal)modal.classList.remove('open')})}
$$('footer form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.reset();toast('Subscribed. (Demo)')})});
var rv=$$('.rbh-rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
$$('#faqList .faq-item').forEach(function(q){var h=$('.faq-question',q);function t(){q.classList.toggle('open')}h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
var form=$('#rbCbForm');
if(form)form.addEventListener('submit',function(e){e.preventDefault();var bad=$$('input',form).filter(function(i){return !i.value.trim()||(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value))});$$('input',form).forEach(function(i){i.classList.toggle('err',bad.indexOf(i)>-1)});if(bad.length){bad[0].focus();return}form.reset();toast("Thanks. We'll call you back within one business day. (Demo)")});
var links=$$('.rbh-subnav a').map(function(a){return [a,document.getElementById(a.getAttribute('href').slice(1))]}).filter(function(p){return p[1]}),sn=$('.rbh-subnav'),first=$('#overview'),subIn=$('.rbh-subnav-in');
function spy(){var y=scrollY+180,cur=null;links.forEach(function(p){if(p[1].getBoundingClientRect().top+scrollY<=y)cur=p[0]});var last=links[links.length-1][1];if(y>last.getBoundingClientRect().top+scrollY+last.offsetHeight)cur=null;
 links.forEach(function(p){var on=p[0]===cur;if(on&&!p[0].classList.contains('on')&&subIn)subIn.scrollTo({left:rbNavX(subIn,p[0]),behavior:'smooth'});p[0].classList.toggle('on',on)});
 var hv=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||78;if(sn&&first)sn.classList.toggle('show',first.getBoundingClientRect().top<=hv+120)}
addEventListener('scroll',function(){requestAnimationFrame(spy)},{passive:true});spy();
})();
(function(){var t=document.querySelectorAll('.pc-paths-tabs button'),p=document.querySelectorAll('.pc-path-pane');
t.forEach(function(b){b.addEventListener('click',function(){t.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});p.forEach(function(x){x.classList.toggle('on',x.dataset.p===b.dataset.p)});var r=b.parentNode;r.scrollTo({left:b.offsetLeft-r.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})})})})();
(function(){var a=document.querySelectorAll('.pc-acc');a.forEach(function(x){x.querySelector('.pc-acc-h').addEventListener('click',function(){var o=x.classList.contains('open');a.forEach(function(y){y.classList.remove('open');y.querySelector('.pc-acc-h').setAttribute('aria-expanded','false')});if(!o){x.classList.add('open');x.querySelector('.pc-acc-h').setAttribute('aria-expanded','true')}})})})();

