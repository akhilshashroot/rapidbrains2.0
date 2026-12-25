(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const art=$('#bpArticle');
// read time
const words=art.innerText.trim().split(/\s+/).length;$('#bpRead').textContent=Math.max(1,Math.round(words/230))+' min read';
// TOC from h2
const hs=$$('#bpArticle h2[id]');
const toc=hs.map(h=>`<li><a href="#${h.id}">${h.textContent.replace(/^\d+\s*/,'')}</a></li>`).join('');
$$('.bp-toc-list').forEach(l=>l.innerHTML=toc);
// progress + active section
const bar=$('#bpBar');
function onScroll(){const r=art.getBoundingClientRect(),h=r.height-innerHeight;const p=Math.min(1,Math.max(0,-r.top/(h>0?h:1)));bar.style.width=(p*100)+'%';
 let cur=hs[0];hs.forEach(h=>{if(h.getBoundingClientRect().top<140)cur=h;});
 $$('.bp-toc-list a').forEach(a=>a.classList.toggle('on',cur&&a.getAttribute('href')==='#'+cur.id));}
addEventListener('scroll',onScroll,{passive:true});onScroll();
$$('.bp-toc-list a').forEach(a=>a.addEventListener('click',()=>{const d=a.closest('details');if(d)d.open=false;}));
// share (mobile copy under meta)
const sm=document.createElement('div');sm.className='bp-share-m';sm.innerHTML='<span>Share</span>'+[...$('.bp-share').children].filter(x=>x.tagName!=='SPAN').map(x=>x.outerHTML.replace('id="bpCopy"','data-copy')).join('');art.prepend(sm);
const url=encodeURIComponent(location.href.split('#')[0]),t=encodeURIComponent(document.title);
const S={li:`https://www.linkedin.com/sharing/share-offsite/?url=${url}`,x:`https://twitter.com/intent/tweet?url=${url}&text=${t}`,fb:`https://www.facebook.com/sharer/sharer.php?u=${url}`};
$$('[data-share]').forEach(a=>{a.href=S[a.dataset.share];a.target='_blank';a.rel='noopener';});
$$('#bpCopy,[data-copy]').forEach(x=>x.onclick=e=>{const b=e.currentTarget;(navigator.clipboard?navigator.clipboard.writeText(location.href.split('#')[0]):Promise.reject()).catch(()=>{}).finally(()=>{b.classList.add('done');b.setAttribute('aria-label','Link copied');setTimeout(()=>{b.classList.remove('done');b.setAttribute('aria-label','Copy link');},1600);});});
// helpful
$$('#bpHelpful button').forEach(b=>b.onclick=()=>{$('#bpHelpful').innerHTML=b.dataset.h==='yes'?'<span>Thanks for the feedback.</span>':'<span>Thanks. We’ll use this to improve the article.</span>';});
$$('[data-nl]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p class="sf-sent">✓ You’re subscribed.</p>';});
const c=$('#bpComment');if(c)c.onsubmit=e=>{e.preventDefault();c.innerHTML='<p class="sf-sent">✓ Thanks. Your comment will appear after moderation.</p>';};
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

