(function(){var box=document.getElementById('rbTf');if(!box)return;
var all=[];
[].forEach.call(box.querySelectorAll('select'),function(sel){
 var wrap=document.createElement('div');wrap.className='rb-dd';sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);
 var label=sel.options[0].text,btn=document.createElement('button');btn.type='button';btn.className='rb-dd-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 btn.innerHTML='<span class="rb-dd-k"></span><span class="rb-dd-v"></span><i aria-hidden="true"></i>';btn.querySelector('.rb-dd-k').textContent=label;
 var menu=document.createElement('ul');menu.className='rb-dd-menu';menu.setAttribute('role','listbox');menu.setAttribute('aria-label',label);
 [].forEach.call(sel.options,function(o,i){var li=document.createElement('li');li.setAttribute('role','option');li.tabIndex=-1;li.dataset.v=o.value;li.textContent=i===0?'Any '+label.toLowerCase().replace(/&amp;/g,'&'):o.text;if(i===0)li.className='any';menu.appendChild(li);if(i===0){var s=document.createElement('li');s.className='sep';s.setAttribute('aria-hidden','true');menu.appendChild(s)}});
 wrap.appendChild(btn);wrap.appendChild(menu);
 function sync(){var o=sel.options[sel.selectedIndex];wrap.classList.toggle('set',!!sel.value);btn.querySelector('.rb-dd-k').textContent=sel.value?label+':':label;btn.querySelector('.rb-dd-v').textContent=sel.value?o.text:'';
  [].forEach.call(menu.querySelectorAll('li[role=option]'),function(li){li.setAttribute('aria-selected',li.dataset.v===sel.value?'true':'false')})}
 function open(){all.forEach(function(x){if(x!==api)x.close()});wrap.classList.add('open');btn.setAttribute('aria-expanded','true');var cur=menu.querySelector('li[aria-selected=true]')||menu.querySelector('li[role=option]');setTimeout(function(){cur.focus()},20)}
 function close(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false')}
 function pick(v){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));sync();close();btn.focus()}
 btn.addEventListener('click',function(){wrap.classList.contains('open')?close():open()});
 btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();open()}});
 menu.addEventListener('click',function(e){var li=e.target.closest('li[role=option]');if(li)pick(li.dataset.v)});
 menu.addEventListener('keydown',function(e){var items=[].slice.call(menu.querySelectorAll('li[role=option]')),i=items.indexOf(document.activeElement);
  if(e.key==='ArrowDown'){e.preventDefault();(items[i+1]||items[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(items[i-1]||items[items.length-1]).focus()}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(items[i])pick(items[i].dataset.v)}else if(e.key==='Escape'||e.key==='Tab'){close();btn.focus()}});
 sel.addEventListener('change',sync);var api={close:close};all.push(api);sync();});
document.addEventListener('click',function(e){if(!box.contains(e.target))all.forEach(function(x){x.close()})});
})();
