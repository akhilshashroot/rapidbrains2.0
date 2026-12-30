(function(){var box=document.getElementById('rbTf'),grid=document.getElementById('talentGrid');if(!box||!grid)return;
var R={india:/india/i,ce:/germany|netherlands|austria|switzerland|france|spain|portugal|italy|belgium|denmark|sweden/i,ee:/poland|romania|ukraine|bulgaria|serbia|czech|hungary|estonia|lithuania|latvia|croatia|kraków|krakow|warsaw/i,latam:/brazil|argentina|mexico|colombia|chile|peru|uruguay|são paulo|sao paulo|buenos/i,sea:/vietnam|philippines|indonesia|malaysia|thailand|singapore/i};
var cards=[].slice.call(grid.querySelectorAll('.talent-card'));var empty=document.createElement('p');empty.className='rb-tf-empty';empty.textContent='No profiles match these filters in this sample. Book a meeting and we will search the full pool for you.';grid.parentNode.insertBefore(empty,grid.nextSibling);
function apply(){var f={};[].forEach.call(box.querySelectorAll('select'),function(s){f[s.dataset.k]=s.value;s.classList.toggle('set',!!s.value)});var n=0;
cards.forEach(function(c){var loc=(c.querySelector('small')||{}).textContent||'';var ok=(!f.level||c.dataset.level===f.level)&&(!f.region||(R[f.region]&&R[f.region].test(loc)));c.classList.toggle('rb-off',!ok);if(ok)n++});
grid.querySelectorAll('.hod-slide-end').forEach(function(e){e.style.display=n?'':'none'});empty.classList.toggle('on',!n);grid.scrollLeft=0;}
box.addEventListener('change',apply);})();
