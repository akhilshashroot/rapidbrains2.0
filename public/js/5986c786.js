(function(){var g=document.querySelector('#comparison .pr-cmp');if(!g)return;var hl=g.querySelector('.pr-col-hl');var cells=[].slice.call(g.querySelectorAll('.cmp-head,.cmp-label,.cmp-cell'));
cells.forEach(function(c,i){var col=i%5+1;c.addEventListener('mouseenter',function(){if(col===1){hl.classList.remove('on');return}hl.style.gridColumn=col+' / '+(col+1);hl.classList.add('on')})});
g.addEventListener('mouseleave',function(){hl.classList.remove('on')});})();
