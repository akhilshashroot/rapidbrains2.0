
/* scroll the section menu so the active link sits centred inside the strip (measured against the strip itself) */
function rbNavX(sc,el){var x=el.getBoundingClientRect().left-sc.getBoundingClientRect().left+sc.scrollLeft-(sc.clientWidth-el.offsetWidth)/2;return Math.max(0,Math.min(x,sc.scrollWidth-sc.clientWidth));}
/* a section counts as reached where a click on its link stops: below the page's scroll padding plus its own scroll margin */
function rbNavReached(sec){var px=function(v){return parseFloat(v)||0},stop=px(getComputedStyle(document.documentElement).scrollPaddingTop)+px(getComputedStyle(sec).scrollMarginTop);return sec.getBoundingClientRect().top<=Math.max(180,stop+4);}
(function(){function edges(sc){var m=sc.scrollWidth-sc.clientWidth;sc.classList.toggle('rb-fl',sc.scrollLeft>2);sc.classList.toggle('rb-fr',m>2&&sc.scrollLeft<m-2);}
function init(){document.querySelectorAll('.hod-subnav-links,.rbh-subnav-in,.rb-secnav-links').forEach(function(sc){if(sc.__rbE)return;sc.__rbE=1;sc.addEventListener('scroll',function(){edges(sc)},{passive:true});addEventListener('resize',function(){edges(sc)});edges(sc);});}
window.rbReady(function(){init();setTimeout(init,300);setTimeout(init,1200);});})();

