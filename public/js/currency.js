/* Language and currency menu in the header, the floating currency bar, and the conversion of $ amounts.
   Loaded on every page, after the page's own scripts, which work in dollars. */
(function(){
var KEY='rb-currency',FX={USD:1,EUR:99/108,GBP:83/108},SYM={USD:'$',EUR:'€',GBP:'£'},NAME={EUR:'Euro',USD:'US dollar',GBP:'British pound'};
/* Pricing has its own rates per currency and always shows the bar; Insights pages have no bar and stay in dollars. */
var PRICING=!!document.getElementById('prRegion'),PLAIN=/\/(insights|case-study|blog)(\/|$)/.test(location.pathname);
var CUR='USD';try{var saved=sessionStorage.getItem(KEY);if(FX.hasOwnProperty(saved))CUR=saved}catch(e){}
function mark(){[].forEach.call(document.querySelectorAll('.rb-lang-cur button,.rb-curpill button'),function(b){var on=b.dataset.c===CUR;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function setCur(c){CUR=c;try{sessionStorage.setItem(KEY,c)}catch(e){}mark();dispatchEvent(new CustomEvent('rbcur',{detail:c}))}

/* language menu */
var w=document.getElementById('rbLang');
if(w){var b=w.querySelector('.rb-lang-btn'),m=w.querySelector('.rb-lang-menu'),n=w.querySelector('.rb-lang-note');
var t=document.querySelector('.mm-trigger');if(t&&innerWidth>760){var s=getComputedStyle(t);b.style.fontSize=s.fontSize;b.style.fontWeight=s.fontWeight;b.style.color=s.color}
var open=function(o){w.classList.toggle('open',o);b.setAttribute('aria-expanded',o);if(!o)n.classList.remove('show')};
b.addEventListener('click',function(e){e.stopPropagation();open(!w.classList.contains('open'))});
m.addEventListener('click',function(e){var c=e.target.closest('button[data-c]');if(c){e.stopPropagation();setCur(c.dataset.c);return}
 var a=e.target.closest('a');if(!a)return;e.preventDefault();e.stopPropagation();if(a.dataset.lang==='en')open(false);else n.classList.add('show')});
document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('open')){open(false);b.focus()}})}
if(PLAIN){mark();return}

/* floating currency bar */
var bar=document.createElement('div');bar.className='rb-curpill';bar.setAttribute('role','group');bar.setAttribute('aria-label','Currency');
bar.innerHTML=['EUR','USD','GBP'].map(function(c){var l='Prices in '+NAME[c];return '<button type="button" data-c="'+c+'" aria-label="'+l+'" title="'+l+'"><b>'+SYM[c]+'</b><small>'+c+'</small></button>'}).join('');
bar.addEventListener('click',function(e){var c=e.target.closest('button[data-c]');if(c)setCur(c.dataset.c)});
document.body.appendChild(bar);mark();
if(PRICING){requestAnimationFrame(function(){bar.classList.add('show')});return}

/* converts the $ amounts on the page; the bar shows while one is in view */
var RX=/(?<![A-Za-z])\$(\d[\d,]*(?:\.\d+)?)(\s?[kKM]\b)?(?:(\s?[–-]\s?)\$?(\d[\d,]*(?:\.\d+)?)(\s?[kKM]\b)?)?/g;
var SKIP=/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT|SVG)$/;
function one(a,suf,f){var v=parseFloat(a.replace(/,/g,'')),c=v*f,d=(a.split('.')[1]||'').length,s=(suf||'').trim(),o;
 if(f===1)return a+(suf||'');
 if(s==='M'&&c<1)return Math.round(c*1000)+(suf.replace('M','k'));if(s){o=s==='M'?(+c.toFixed(2)).toString():(c>=10?Math.round(c):+c.toFixed(1)).toString();return o+suf}
 if(d)o=c.toFixed(d);else if(v>=1000&&/99$/.test(String(Math.round(v))))o=String(Math.round(c/100)*100-1);else o=String(Math.round(c));
 if(!d&&(a.indexOf(',')>=0||+o>=10000))o=(+o).toLocaleString('en-US');return o}
function conv(t){var f=FX[CUR],sy=SYM[CUR];return t.replace(RX,function(m,a,s1,sep,b2,s2){var r=sy+one(a,s1||'',f);if(sep&&b2)r+=sep+one(b2,s2||'',f);return r})}
var ORIG=new WeakMap(),OUT=new WeakMap(),HOSTS=new Set(),io=null;
function skip(el){for(var e=el;e&&e!==document.body;e=e.parentNode){if(e.nodeType===1&&(SKIP.test(e.nodeName.toUpperCase())||e.id==='rbLang'||e.classList.contains('rb-curpill')||e.isContentEditable))return true}return false}
function host(el){if(HOSTS.has(el))return;HOSTS.add(el);if(io)io.observe(el)}
function doNode(n){var t=n.nodeValue;if(OUT.has(n)&&OUT.get(n)===t){}else{if(!ORIG.has(n)&&!/\$\d/.test(t))return;ORIG.set(n,t)}
 var o=ORIG.get(n),v=CUR==='USD'?o:conv(o);if(v!==t)n.nodeValue=v;OUT.set(n,v);if(/\$\d/.test(o)&&n.parentNode)host(n.parentNode)}
function walk(root){if(root.nodeType===3){if(!skip(root.parentNode))doNode(root);return}if(root.nodeType!==1||skip(root))return;
 var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),x;while(x=tw.nextNode()){if(/\$\d/.test(x.nodeValue)||ORIG.has(x)){if(!skip(x.parentNode))doNode(x)}}
 [].forEach.call(root.querySelectorAll?root.querySelectorAll('[aria-label*="$"],[data-rb-al]'):[],function(e){if(!e.hasAttribute('data-rb-al'))e.setAttribute('data-rb-al',e.getAttribute('aria-label'));var o=e.getAttribute('data-rb-al');e.setAttribute('aria-label',CUR==='USD'?o:conv(o))})}
addEventListener('rbcur',function(){walk(document.body)});
function start(){walk(document.body);
 if('IntersectionObserver' in window){var vis=new Set();io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting)vis.add(en.target);else vis.delete(en.target)});bar.classList.toggle('show',vis.size>0)},{rootMargin:'-10% 0px -10% 0px'});HOSTS.forEach(function(h){io.observe(h)})}
 new MutationObserver(function(ms){ms.forEach(function(mu){if(mu.type==='characterData'){if(!skip(mu.target.parentNode))doNode(mu.target)}else [].forEach.call(mu.addedNodes,walk)})}).observe(document.body,{subtree:true,childList:true,characterData:true});}
start();
})();
