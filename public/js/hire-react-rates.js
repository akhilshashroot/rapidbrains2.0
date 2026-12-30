(function(){
/* hourly contract rates by talent location (USD base, from the pricing chart; seniority bands) [confirm] */
var LOCS=[['de','Germany',108],['uk','UK',86],['ee','Eastern Europe',54],['latam','LATAM',43],['in','India',25],['sea','South East Asia (SEA)',38],['mena','MENA',null]];
var BAND=[[1,1.1],[1.05,1.2],[1.2,1.45]],cur='ee';
function r(n){return Math.round(n)}function k(n){return (Math.round(n/10)*10).toLocaleString('en-US')}
function apply(){var L=LOCS.filter(function(x){return x[0]===cur})[0],base=L[2];var nm=document.getElementById('rbLocName');if(nm)nm.textContent=L[1];
 [].forEach.call(document.querySelectorAll('#rates .rbh-ladder3 strong[data-lv]'),function(st){var b=BAND[+st.dataset.lv],em=st.parentNode.querySelector('em');
  if(base==null){st.innerHTML='On request';if(em)em.textContent='Ask us for MENA rates';return}
  var lo=r(base*b[0]),hi=r(base*b[1]);st.innerHTML='$'+lo+'–'+hi+'<small> /hr</small>';if(em)em.textContent='≈ $'+k(lo*173)+'–'+k(hi*173)+' a month'})}
function addSel(){var p=document.querySelector('.rb-curpill');if(!p){setTimeout(addSel,200);return}if(p.querySelector('.rb-locsel'))return;
 var w=document.createElement('div');w.className='rb-locsel';
 var pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
 var chev='<svg class="chev" viewBox="0 0 10 7" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 5.5l4-4 4 4"/></svg>';
 function nm(){return LOCS.filter(function(x){return x[0]===cur})[0][1]}
 w.innerHTML='<button type="button" class="rb-locbtn" aria-haspopup="listbox" aria-expanded="false" aria-label="Talent location">'+pin+'<span></span>'+chev+'</button><ul class="rb-locmenu" role="listbox" aria-label="Talent location">'+LOCS.map(function(x){return '<li role="option" tabindex="-1" data-v="'+x[0]+'">'+x[1]+'</li>'}).join('')+'</ul>';
 p.insertBefore(w,p.firstChild);
 var btn=w.querySelector('.rb-locbtn'),items=[].slice.call(w.querySelectorAll('li'));
 function sync(){btn.querySelector('span').textContent=nm();items.forEach(function(li){li.setAttribute('aria-selected',li.dataset.v===cur)})}
 function open(o){w.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o){var s=items.filter(function(li){return li.dataset.v===cur})[0];s&&s.focus()}}
 function pick(v){cur=v;sync();apply();open(false);btn.focus()}
 btn.addEventListener('click',function(e){e.stopPropagation();open(!w.classList.contains('open'))});
 items.forEach(function(li,i){li.addEventListener('click',function(e){e.stopPropagation();pick(li.dataset.v)});
  li.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(li.dataset.v)}else if(e.key==='Escape'){open(false);btn.focus()}})});
 document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});sync()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){apply();addSel()});else{apply();addSel()}
})();

/* the dropdowns above the profiles */
(function(){
var chev='<svg viewBox="0 0 10 7" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 1.5l4 4 4-4"/></svg>';
var all=[];
function make(sel){sel.classList.add('rb-dd-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
 var w=document.createElement('div');w.className='rb-dd';
 var opts=[].slice.call(sel.options);
 w.innerHTML='<button type="button" class="rb-dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="'+sel.getAttribute('aria-label')+'"><span></span>'+chev+'</button><ul class="rb-dd-menu" role="listbox">'+opts.map(function(o){return '<li role="option" tabindex="-1" data-v="'+o.value+'">'+o.text+'</li>'}).join('')+'</ul>';
 sel.parentNode.insertBefore(w,sel.nextSibling);
 var btn=w.firstChild,items=[].slice.call(w.querySelectorAll('li'));
 function sync(){var o=sel.options[sel.selectedIndex];btn.querySelector('span').textContent=o?o.text:'';w.classList.toggle('set',sel.value!=='all');items.forEach(function(li){li.setAttribute('aria-selected',li.dataset.v===sel.value)})}
 function open(o){all.forEach(function(x){if(x!==w)x.classList.remove('open')});w.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o){var c=items.filter(function(li){return li.dataset.v===sel.value})[0];c&&c.focus()}}
 function pick(v){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));sync();open(false);btn.focus()}
 btn.addEventListener('click',function(e){e.stopPropagation();open(!w.classList.contains('open'))});
 items.forEach(function(li,i){li.addEventListener('click',function(e){e.stopPropagation();pick(li.dataset.v)});
  li.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(li.dataset.v)}else if(e.key==='Escape'){open(false);btn.focus()}})});
 sel.addEventListener('change',sync);w.sync=sync;all.push(w);sync()}
function init(){[].forEach.call(document.querySelectorAll('#profiles .rbh-fsel select'),make);
 var r=document.getElementById('fReset');if(r)r.addEventListener('click',function(){setTimeout(function(){all.forEach(function(w){w.sync()})},0)});
 document.addEventListener('click',function(){all.forEach(function(w){w.classList.remove('open');w.firstChild.setAttribute('aria-expanded','false')})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
