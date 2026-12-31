/* The popups: book a meeting, let's connect, find talent, profile request, EOR quote, startup eligibility, talent sign-up.
   Loaded on every page. Let's connect, find talent, book a meeting and the two forms at the bottom of each page are sent to the CRM (src/lib/enquiries.ts). The other popups have no backend yet: nothing a visitor enters there is sent or stored. */
(function(){
if(window.__rbForms)return;window.__rbForms=1;
var loc='en-GB';
var T={
close:'Close',privacy:window.rbUrl('By submitting this form, you agree to our <a href="RapidBrains Privacy Policy.html">Privacy Policy</a>.'),email:'Work email',name:'Name',first:'First name',last:'Last name',company:'Company',optional:'(optional)',done:'Done',back:'Back',cont:'Continue',skip:'Skip',book:'Book a Meeting',
m_s1:'Choose time',m_vid:'Video call',m_team:'With our hiring team',m_tzl:'Time zone',m_auto:'Auto',m_chg:'Change',m_tzs:'Search city or time zone',m_tzc:'Common',m_tzr:'All time zones',m_sumk:'Your meeting',m_sump:'We’ll talk through your roles, timeline and the right hiring model. The invite includes the video link.',m_pick:'Pick a day',m_s2:'Your info',m_h:'Book a meeting with RapidBrains',m_dur:'Meeting duration',m_30:'30 mins',m_best:'What time works best?',m_for:'Showing times for ',m_none:'No times on this day. Please pick another day.',m_info:'Your information',m_edit:'Edit',m_conf:'Confirm',m_done_h:'You’re booked.',m_done:function(w,e){return w+'. A calendar invite with the video link is on its way to '+e+'.'},m_cb:'None of these work? <button type="button" class="rbf-link" data-go="callback">Request a call back</button>',
c_lh:'Build your team with talent you can trust.',c_lp:'From one contract developer to a full dedicated team, we source, vet and onboard in 24 hours, with EOR built in.',c_pill:'Trusted by 1.5K+ clients in 85+ countries',c_h:'Connect with us',phone:'Phone number',country:'Country',msg:'Message',msg_ph:'Tell us briefly what you’re looking for…',scope:'Scope of tasks / Job roles',scope_ph:'Describe the type of work or responsibilities you need help with.',c_btn:'Let’s Connect',c_send:'Sending…',c_done_h:function(n){return 'Thanks, '+n+'.'},c_done:'We’ll get back to you within one business day.',
f_kick:'Find talent',f_left:function(n){return n===1?'1 step left to find your initial matches':n+' steps left to find your initial matches'},f_h1:'What expertise do you need?',f_p1:'An area of expertise is enough to start. Add technologies if you know them.',f_ph1:'Search expertise or technology',f_area:'Not sure what to search for? Pick an area:',f_h2:'How long do you need help for?',f_p2:'We will match your needs with the availability of our network.',f_o2:['More than 6 months','3 to 6 months','1 to 3 months','Permanent hire'],f_h3:'When do you need them to start?',f_p3:'This helps us prioritise the right profiles.',f_o3:['As soon as possible','Within 2 weeks','Within a month','Just exploring'],f_h4:'Where can we send you matches?',f_p4:'Add your contact details and we’ll send you matching talent.',f_mailnote:'We only use your email to contact you about this request. No spam.',f_btn:'Find my matches',f_done_h:'Your matches are on the way.',f_done:function(e){return 'We’ll email your first matched profiles to '+e+' within 24 hours.'},phone_o:'Phone number (optional)',
need_opts:['Contract developers','Dedicated team','Permanent hire','Employer of Record (EOR)','AI domain experts'],
prof_k:'Request profile',prof_h:function(n){return 'Request '+n+'’s full profile'},prof_sub:'We’ll email the CV, project history and availability.',prof_btn:'Request profile',prof_done_h:'Request received.',prof_done:'You’ll get the full profile and availability within one business day.',meet:function(n){return 'Book a meeting to meet '+n},
q_k:'EOR quote',q_h:'Get an Employer of Record quote',q_sub:'Get a full cost breakdown for the country you want to hire in.',q_country:'Country of employment',emps:'Number of employees',salary:'Gross annual salary',q_btn:'Get my quote',q_done_h:'Your quote is on its way.',q_done:function(c){return 'We’ll email a full cost breakdown for '+c+' within one business day.'},
el_k:'Startup programme',el_h:'Check your eligibility',el_sub:'For startups backed by an accelerator or VC.',backer:'Accelerator or investor',stage:'Stage',el_btn:'Check eligibility',el_done_h:'Thanks!',el_done:'We’ll confirm your eligibility within two business days.',
ta_k:'For talent',ta_h:'Create your RapidBrains profile',ta_apply:function(r){return 'Apply: '+r},ta_sub:'Apply once, get matched to roles that fit. Takes about 2 minutes.',fname:'Full name',mail:'Email',role:'Main role or skill',yrs:'Years of experience',where:'Country',cv:'LinkedIn or CV link',ta_btn:'Create my profile',ta_btn2:'Send application',ta_done_h:'You’re in.',ta_done:'Check your inbox to verify your email. We’ll then guide you to the next step.'
};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var OK='<div class="rbf-ok"><svg viewBox="0 0 24 24" fill="none" stroke="#111114" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>';
var scrim=document.createElement('div');scrim.className='rbf-scrim';
var box=document.createElement('div');box.className='rbf';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','rbfH');
box.innerHTML='<button type="button" class="rbf-x" aria-label="'+T.close+'">×</button><div class="rbf-in"></div>';
document.body.appendChild(scrim);document.body.appendChild(box);
var inn=box.querySelector('.rbf-in'),last=null;
function show(html,mode){box.className='rbf on'+(mode?' '+mode:'');inn.innerHTML=html;box.scrollTop=0;var f=inn.querySelector('input:not([type=hidden]):not([type=radio]),select,button.rbf-btn');setTimeout(function(){(f||box.querySelector('.rbf-x')).focus({preventScroll:true})},60)}
function open(){if(!box.classList.contains('on'))last=document.activeElement;scrim.classList.add('on');box.classList.add('on');document.documentElement.classList.add('rbf-lock')}
function close(){scrim.classList.remove('on');box.className='rbf';document.documentElement.classList.remove('rbf-lock');if(last&&last.focus)last.focus()}
box.querySelector('.rbf-x').onclick=close;scrim.onclick=close;
document.addEventListener('keydown',function(e){if(!box.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='Tab'){var f=[].slice.call(box.querySelectorAll('button,input:not([type=hidden]),select,textarea,a[href]')).filter(function(x){return x.offsetParent!==null&&!x.disabled});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function form(id,inner){return '<form class="rbf-f" id="'+id+'" novalidate>'+inner+'</form>'}
function vals(f){var d={};[].forEach.call(f.elements,function(x){if(x.name&&(x.type!=='radio'||x.checked))d[x.name]=(x.value||'').trim()});return d}
function bind(id,fn){var f=document.getElementById(id);f.addEventListener('submit',function(e){e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}fn(vals(f))})}
function req(t){return t+'<i>*</i>'}
function guessNeed(){var t=document.title;if(/AI Domain/i.test(t))return 4;if(/Employer of Record|EOR|Employ/i.test(t))return 3;if(/Permanent/i.test(t))return 2;if(/Dedicated/i.test(t))return 1;if(/Hire on Demand|Developers|Technology|Role|Expertise/i.test(t))return 0;return -1}
function guessSkill(){var m=document.title.match(/^Hire ([^|:]+?) Developers/i);return m?m[1].trim():''}
function doneActs(email,label){return '<div class="rbf-acts"><button type="button" class="rbf-btn" data-call>'+esc(label||T.book)+'</button><button type="button" class="rbf-btn alt" data-x>'+T.done+'</button></div>'}
function wireDone(email){var x=inn.querySelector('[data-x]');if(x)x.onclick=close;var c=inn.querySelector('[data-call]');if(c)c.onclick=function(){meeting({email:email})}}
/* ---------- time zones & countries ---------- */
var TZ0='UTC';try{TZ0=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch(e){}
var TZS=[TZ0,'Europe/Berlin','Europe/London','Europe/Amsterdam','Europe/Zurich','America/New_York','America/Chicago','America/Los_Angeles','Asia/Kolkata','Asia/Dubai','Asia/Singapore','Australia/Sydney'].filter(function(v,i,a){return a.indexOf(v)===i&&!(v==='Asia/Kolkata'&&TZ0==='Asia/Calcutta')});
function off(tz,d){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(d||new Date());var o=(p.filter(function(x){return x.type==='timeZoneName'})[0]||{}).value||'GMT';o=o.replace('GMT','UTC');if(o==='UTC')return 'UTC +00:00';var m=o.match(/UTC([+-])(\d+)(?::(\d+))?/);return m?'UTC '+m[1]+('0'+m[2]).slice(-2)+':'+(m[3]||'00'):o}catch(e){return tz}}
function tzLabel(tz){return off(tz)+' '+tz.split('/').pop().replace(/_/g,' ').replace('Calcutta','Kolkata')}
var CC=[['Germany','+49','Europe/Berlin'],['Austria','+43','Europe/Vienna'],['Switzerland','+41','Europe/Zurich'],['Netherlands','+31','Europe/Amsterdam'],['United Kingdom','+44','Europe/London'],['France','+33','Europe/Paris'],['Spain','+34','Europe/Madrid'],['Poland','+48','Europe/Warsaw'],['United States','+1','America/'],['Canada','+1','America/Toronto'],['India','+91','Asia/Kolkata'],['Asia/Calcutta','',''],['United Arab Emirates','+971','Asia/Dubai'],['Singapore','+65','Asia/Singapore'],['Australia','+61','Australia/'],['Other','+','']].filter(function(c){return c[1]!==''});
function ccGuess(){var tz=TZ0==='Asia/Calcutta'?'Asia/Kolkata':TZ0;for(var i=0;i<CC.length;i++){if(CC[i][2]&&tz.indexOf(CC[i][2])===0)return i}return 0}
function phoneRow(required){var g=ccGuess();return '<label>'+(required?req(T.phone):T.phone_o)+'<div class="rbf-phone"><select name="cc" aria-label="'+T.country+'">'+CC.map(function(c,i){return '<option value="'+i+'"'+(i===g?' selected':'')+'>'+esc(c[0])+'</option>'}).join('')+'</select><input name="dial" value="'+CC[g][1]+'" aria-label="Code" inputmode="tel"><input type="tel" name="phone" autocomplete="tel-national"'+(required?' required':'')+'></div></label>'}
function wirePhone(){var s=inn.querySelector('select[name=cc]'),d=inn.querySelector('input[name=dial]');if(s&&d)s.onchange=function(){d.value=CC[+s.value][1]}}
/* ---------- Book a Meeting (2 steps) ---------- */
var M={};
var IC={clk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3z"/></svg>',glb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'};
function mtHead(n){return '<div class="rbm-hd"><div class="rbm-id"><h3 id="rbfH">'+T.m_h+'</h3><p><span>'+IC.clk+T.m_30+'</span><span>'+IC.vid+T.m_vid+'</span><span>'+T.m_team+'</span></p></div><ol class="rbm-st"><li class="'+(n>1?'done':'on')+'"><i>'+(n>1?'✓':'1')+'</i>'+T.m_s1+'</li><li class="'+(n>1?'on':'')+'"><i>2</i>'+T.m_s2+'</li></ol></div>'}
function steps(n){return mtHead(n)}
function ymd(d,tz){return new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}
/* The times offered, the same as in the CRM backend (meetings.py): Monday to Friday, every 30 minutes from 5:00 to 20:30 UTC, from 4 hours to 42 days ahead. Only those from 8:00 to 19:00 for the visitor are shown. A time that is taken is refused by the CRM when the form is sent. */
var SL=[],SX={},AUTO='';
function setTimes(){var now=Date.now(),day=now-now%864e5;SL=[];SX={};for(var i=0;i<43;i++){var w=new Date(day+i*864e5).getUTCDay();if(w===0||w===6)continue;for(var m=300;m<=1230;m+=30){var t=day+i*864e5+m*6e4;if(t>=now+144e5)SL.push(new Date(t))}}}
function setZone(z){AUTO=z;if(TZS.indexOf(z)<0)TZS.unshift(z)}
function slotsFor(key,tz){if(!SX[tz]){var x=SX[tz]={},h=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',hourCycle:'h23'}),d=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'});
 SL.forEach(function(t){var lh=+h.format(t);if(lh<8||lh>=19)return;var k=d.format(t);(x[k]=x[k]||[]).push(t)})}
 return SX[tz][key]||[]}
/* Opens at once with the browser's time zone; that of the IP address (Kolkata if unknown) replaces it unless the visitor has already gone on or is changing it. */
function meeting(ctx){ctx=ctx||{};open();window.rbPrepareRecaptcha().catch(function(){});var known=AUTO;if(!known)setZone(TZ0==='Asia/Calcutta'?'Asia/Kolkata':TZ0);setTimes();firstDay(ctx);if(known)return;
 var mine=M,z=M.tz;
 window.rbVisitorTimezone().catch(function(e){console.error(e);return 'Asia/Kolkata'}).then(function(n){setZone(n);if(n===z||M!==mine||M.tz!==z)return;
  var b=box.classList.contains('on')&&inn.querySelector('.rbm-tzb');if(!b){if(!M.t)M.tz='';return}if(b.getAttribute('aria-expanded')==='true')return;
  M.tz=n;if(M.key&&!slotsFor(M.key,n).length)M.key=null;chooseTime()})}
function firstDay(ctx){M={email:ctx.email||'',tz:M.tz||AUTO,need:guessNeed()};var t=new Date();M.view=[+ymd(t,M.tz).slice(0,4),+ymd(t,M.tz).slice(5,7)-1];M.key=null;
 for(var i=1;i<43&&!M.key;i++){var k=ymd(new Date(Date.now()+i*864e5),M.tz);if(slotsFor(k,M.tz).length)M.key=k}
 if(M.key){M.view=[+M.key.slice(0,4),+M.key.slice(5,7)-1]}chooseTime()}
function keyDate(k){var p=k.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2],12))}
function fmtDay(k){return keyDate(k).toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}
function chooseTime(){var y=M.view[0],mo=M.view[1],first=new Date(Date.UTC(y,mo,1,12)),days=new Date(Date.UTC(y,mo+1,0)).getUTCDate(),lead=(first.getUTCDay()+6)%7;
 var todayK=ymd(new Date(),M.tz),maxK=ymd(new Date(Date.now()+42*864e5),M.tz);
 var wd=[];for(var i=0;i<7;i++)wd.push(new Date(Date.UTC(2024,0,1+i,12)).toLocaleDateString(loc,{weekday:'short',timeZone:'UTC'}).replace('.','').slice(0,3).toUpperCase());
 var g=wd.map(function(w){return '<span>'+w+'</span>'}).join('');for(i=0;i<lead;i++)g+='<b></b>';
 for(var d=1;d<=days;d++){var k=y+'-'+('0'+(mo+1)).slice(-2)+'-'+('0'+d).slice(-2),ok=k>todayK&&k<=maxK&&slotsFor(k,M.tz).length>0;g+='<button type="button" data-k="'+k+'"'+(ok?'':' disabled')+(k===M.key?' class="on" aria-pressed="true"':'')+'>'+d+'</button>'}
 var monL=first.toLocaleDateString(loc,{month:'long',year:'numeric',timeZone:'UTC'});
 var nowV=[+todayK.slice(0,4),+todayK.slice(5,7)-1],canPrev=(y*12+mo)>(nowV[0]*12+nowV[1]),canNext=(y*12+mo)<(+maxK.slice(0,4)*12+(+maxK.slice(5,7)-1));
 var sl=M.key?slotsFor(M.key,M.tz):[];
 var tzo=TZS.map(function(z){return '<option value="'+z+'"'+(z===M.tz?' selected':'')+'>'+esc(tzLabel(z))+'</option>'}).join('');
 show('<div class="rbm">'+mtHead(1)+'<div class="rbm-bd"><div class="rbm-cal"><div class="rbm-mon"><b>'+esc(monL)+'</b><div><button type="button" data-mv="-1" aria-label="Previous month"'+(canPrev?'':' disabled')+'>‹</button><button type="button" data-mv="1" aria-label="Next month"'+(canNext?'':' disabled')+'>›</button></div></div><div class="rbm-grid">'+g+'</div><div class="rbm-tzw"><button type="button" class="rbm-tzb" aria-haspopup="listbox" aria-expanded="false">'+IC.glb+'<b>'+esc(tzLabel(M.tz))+'</b>'+(M.tz===AUTO?'<em>'+T.m_auto+'</em>':'')+'<u>'+T.m_chg+'</u></button><div class="rbm-tzp"><input type="search" placeholder="'+T.m_tzs+'" aria-label="'+T.m_tzs+'"><div class="rbm-tzl" role="listbox"></div></div></div></div>'
 +'<div class="rbm-tm"><p class="rbm-day">'+(M.key?esc(fmtDay(M.key)):T.m_pick)+'</p><small>'+T.m_best+'</small><div class="rbm-slots">'+(sl.length?sl.map(function(t){return '<button type="button" data-t="'+t.getTime()+'">'+t.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',timeZone:M.tz})+'</button>'}).join(''):'<p class="rbf-none">'+T.m_none+'</p>')+'</div></div></div><div class="rbm-ft"><p class="rbf-note">'+T.m_cb+'</p></div></div>','mtw flush');
 [].forEach.call(inn.querySelectorAll('[data-k]'),function(b){b.onclick=function(){M.key=b.dataset.k;chooseTime();var n=inn.querySelector('[data-k="'+M.key+'"]');n&&n.focus()}});
 [].forEach.call(inn.querySelectorAll('[data-mv]'),function(b){b.onclick=function(){var v=M.view[0]*12+M.view[1]+(+b.dataset.mv);M.view=[Math.floor(v/12),v%12];chooseTime()}});
 [].forEach.call(inn.querySelectorAll('[data-t]'),function(b){b.onclick=function(){M.t=new Date(+b.dataset.t);yourInfo()}});
 tzPicker();
 inn.querySelector('[data-go=callback]').onclick=function(){close();var c=document.getElementById('callback');if(c)c.scrollIntoView({behavior:'smooth'})}}
var ALLTZ=null;function allTz(){if(!ALLTZ){try{ALLTZ=Intl.supportedValuesOf('timeZone')}catch(e){ALLTZ=TZS.slice()}}return ALLTZ}
function tzPicker(){var b=inn.querySelector('.rbm-tzb'),p=inn.querySelector('.rbm-tzp'),q=p.querySelector('input'),l=p.querySelector('.rbm-tzl');
 function item(z){return '<button type="button" role="option" data-z="'+z+'"'+(z===M.tz?' class="on" aria-selected="true"':'')+'><b style="font-weight:inherit">'+esc(z.split('/').pop().replace(/_/g,' ').replace('Calcutta','Kolkata'))+(z.indexOf('/')>0?' <i style="font-style:normal;color:#8b8b93">· '+esc(z.split('/')[0].replace(/_/g,' '))+'</i>':'')+'</b><span>'+esc(off(z))+'</span></button>'}
 function draw(){var t=q.value.trim().toLowerCase().replace(/\s+/g,'_');var h;if(!t){h='<small>'+T.m_tzc+'</small>'+TZS.map(item).join('')}else{var r=allTz().filter(function(z){return z.toLowerCase().indexOf(t)>=0}).slice(0,40);h=r.length?r.map(item).join(''):'<p class="rbf-none" style="padding:8px 10px">–</p>'}
  l.innerHTML=h;[].forEach.call(l.querySelectorAll('[data-z]'),function(x){x.onclick=function(){M.tz=x.dataset.z;if(M.key&&!slotsFor(M.key,M.tz).length)M.key=null;chooseTime()}})}
 b.onclick=function(e){e.stopPropagation();var on=!p.classList.contains('on');p.classList.toggle('on',on);b.setAttribute('aria-expanded',on);if(on){q.value='';draw();q.focus()}};
 q.oninput=draw;p.onclick=function(e){e.stopPropagation()};inn.querySelector('.rbm').addEventListener('click',function(){p.classList.remove('on');b.setAttribute('aria-expanded','false')});
 q.onkeydown=function(e){if(e.key==='Escape'){e.stopPropagation();p.classList.remove('on');b.focus()}if(e.key==='Enter'){e.preventDefault();var f=l.querySelector('[data-z]');f&&f.click()}}}
function when(){return M.t.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:M.tz})+', '+M.t.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',timeZone:M.tz})}
function yourInfo(){var dl=M.t.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:M.tz}),tl=M.t.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit',timeZone:M.tz});
 show('<form id="rbfM" class="rbm" novalidate>'+mtHead(2)+'<div class="rbm-bd"><div class="rbm-sum"><small>'+T.m_sumk+'</small><ul><li>'+IC.cal+'<span><b>'+esc(dl)+'</b>'+esc(tl)+'</span></li><li>'+IC.clk+'<span>'+T.m_30+'</span></li><li>'+IC.vid+'<span>'+T.m_vid+'</span></li><li>'+IC.glb+'<span>'+esc(tzLabel(M.tz))+'</span></li></ul><button type="button" class="rbf-link" data-edit>'+T.m_edit+'</button><p>'+T.m_sump+'</p></div>'
 +'<div class="rbm-form"><div class="rbf-f"><div class="rbf-row"><label>'+req(T.first)+'<input name="first" required maxlength="100" autocomplete="given-name"></label><label>'+req(T.last)+'<input name="last" required maxlength="100" autocomplete="family-name"></label></div><label>'+req(T.email)+'<input type="email" name="email" required autocomplete="email" value="'+esc(M.email)+'"></label><label>'+req(T.company)+'<input name="company" required maxlength="191" autocomplete="organization"></label><p class="rbf-err" role="alert" hidden></p><p class="rbf-note">'+T.privacy+'</p></div></div></div>'
 +'<div class="rbm-ft"><button type="button" class="rbf-btn alt sm" data-back>‹ '+T.back+'</button><button type="submit" class="rbf-btn sm">'+T.m_conf+'</button></div></form>','mtw flush');
 inn.querySelector('[data-edit]').onclick=chooseTime;inn.querySelector('[data-back]').onclick=chooseTime;
 var f=document.getElementById('rbfM'),b=f.querySelector('[type=submit]'),err=f.querySelector('.rbf-err');
 bind('rbfM',function(d){if(b.disabled)return;M.email=d.email;err.hidden=true;
  window.rbSendEnquiry('meeting',{name:d.first,surname:d.last,email:d.email,company:d.company,slot:String(M.t.getTime()/6e4),timezone:M.tz},function(){b.disabled=true;b.textContent=T.c_send})
  .then(function(){if(!f.isConnected||!box.classList.contains('on'))return;/* closed meanwhile */
   show(OK+'<h3 id="rbfH">'+T.m_done_h+'</h3><p class="rbf-sub">'+esc(T.m_done(when()+' ('+tzLabel(M.tz)+')',d.email))+'</p><div class="rbf-acts"><button type="button" class="rbf-btn" data-x>'+T.done+'</button></div>');wireDone()})
  .catch(function(e){err.textContent=e.message;err.hidden=false;b.disabled=false;b.textContent=T.m_conf})})}
/* ---------- Let's Connect ---------- */
var TMS=[['RapidBrains has been transformational for our business.','Tyler Plack','President & CTO, South River Mortgage'],['We consistently get exceptional hiring quality and people who are genuinely invested in our vision.','Pramod Muralidharan','Managing Director, adesso SE']];
function connect(ctx){ctx=ctx||{};open();window.rbPrepareRecaptcha().catch(function(){});
 show('<div class="rbf-cn"><div class="rbf-cn-l"><h3>'+T.c_lh+'</h3><p>'+T.c_lp+'</p><span class="rbf-pill">'+T.c_pill+'</span><div class="rbf-tms">'+TMS.map(function(t){return '<div class="rbf-tm"><em>★★★★★</em><q>“'+esc(t[0])+'”</q><b>'+esc(t[1])+'</b><small>'+esc(t[2])+'</small></div>'}).join('')+'</div></div>'
 +'<div class="rbf-cn-r"><h3 id="rbfH">'+esc(ctx.title||T.c_h)+'</h3>'+form('rbfN','<div class="rbf-row"><label>'+req(T.name)+'<input name="name" required maxlength="100" autocomplete="name"></label><label>'+req(T.company)+'<input name="company" required maxlength="191" autocomplete="organization"></label></div>'+phoneRow(true)
 +'<label>'+req(T.email)+'<input type="email" name="email" required autocomplete="email"></label><label>'+req(T.msg)+'<textarea name="msg" required maxlength="5000" placeholder="'+T.msg_ph+'"></textarea></label><label>'+T.scope+' <small>'+T.optional+'</small><textarea name="scope" maxlength="5000" placeholder="'+T.scope_ph+'"></textarea></label><p class="rbf-err" role="alert" hidden></p><button class="rbf-btn" type="submit">'+T.c_btn+'</button><p class="rbf-note">'+T.privacy+'</p>')+'</div></div>','cnw flush');
 wirePhone();
 var f=document.getElementById('rbfN'),b=f.querySelector('.rbf-btn'),err=f.querySelector('.rbf-err');
 bind('rbfN',function(d){if(b.disabled)return;err.hidden=true;
  window.rbSendEnquiry('connect',{name:d.name,company:d.company,phone:d.dial+' '+d.phone,email:d.email,message:d.msg,scope:d.scope},function(){b.disabled=true;b.textContent=T.c_send})
  .then(function(){if(!f.isConnected||!box.classList.contains('on'))return;/* closed meanwhile */
   show(OK+'<h3 id="rbfH">'+esc(T.c_done_h(d.name.split(' ')[0]))+'</h3><p class="rbf-sub">'+T.c_done+'</p>'+doneActs(d.email));wireDone(d.email)})
  .catch(function(e){err.textContent=e.message;err.hidden=false;b.disabled=false;b.textContent=T.c_btn})})}
/* ---------- Find Talent (matching flow) ---------- */
var SK=['React','Angular','Vue.js','Next.js','Node.js','TypeScript','JavaScript','Python','Django','Java','Spring Boot','.NET','C#','Go','PHP','Laravel','Ruby on Rails','Rust','iOS','Swift','Android','Kotlin','Flutter','React Native','AWS','Azure','Google Cloud','DevOps','Kubernetes','Terraform','Data engineering','Data science','Machine learning','LLM & GenAI','MLOps','QA automation','Cybersecurity','UI/UX design','Product management','Salesforce','SAP','Shopify','Medicine (AI training)','Law (AI training)','Finance (AI training)'];
var AREAS=['Frontend','Backend','Full-stack','Mobile','Data & AI','DevOps & Cloud','QA','Design','AI domain experts'];
var F={};
function ftFoot(step){var left=4-step;return '<div class="rbf-ft-f"><p>'+(left>0?esc(T.f_left(left)):'')+'</p><div>'+(step>1?'<button type="button" class="rbf-btn alt sm" data-back>'+T.back+'</button>':'<button type="button" class="rbf-btn alt sm" data-skip>'+T.skip+'</button>')+'<button type="button" class="rbf-btn sm" data-next>'+(step===4?T.f_btn:T.cont)+'</button></div></div>'}
function ft(body,step){var m=body.match(/^(<h3[\s\S]*?<\/h3>(?:<p class="rbf-sub">[\s\S]*?<\/p>)?)([\s\S]*)$/),hd=m?m[1]:'',bd=m?m[2]:body;show('<div class="rbf-ft"><div class="rbf-ft-hd">'+hd+'</div><div class="rbf-bar"><i style="width:'+(step*25)+'%"></i></div><div class="rbf-ft-b">'+bd+'</div>'+ftFoot(step)+'</div>','ftw flush');
 var b=inn.querySelector('[data-back]');if(b)b.onclick=function(){F.step--;ftStep()};var s=inn.querySelector('[data-skip]');if(s)s.onclick=function(){F.step++;ftStep()}}
function find(ctx){ctx=ctx||{};open();window.rbPrepareRecaptcha().catch(function(){});F={step:1,skills:[],dur:'',start:''};var s=ctx.skill||guessSkill();if(s)F.skills.push(s);var n=ctx.need!=null?ctx.need:guessNeed();if(n===2)F.dur=T.f_o2[3];if(n===4&&!s)F.skills.push(AREAS[8]);ftStep()}
function ftStep(){var st=F.step;
 if(st===1){ft('<h3 id="rbfH">'+T.f_h1+'</h3><p class="rbf-sub">'+T.f_p1+'</p><div class="rbf-srch"><label>'+T.f_ph1+'<input id="rbfQ" autocomplete="off" placeholder="React, Python, DevOps…" role="combobox" aria-expanded="false" aria-controls="rbfSug"></label><div class="rbf-sug" id="rbfSug" role="listbox"></div></div><div class="rbf-tags" id="rbfTags"></div><p class="rbf-note" style="margin:22px 0 10px;font-size:13.5px;color:#55555c">'+T.f_area+'</p><div class="rbf-chips" id="rbfAreas">'+AREAS.map(function(a){return '<button type="button" data-a="'+esc(a)+'">'+esc(a)+'</button>'}).join('')+'</div>',1);
  var q=inn.querySelector('#rbfQ'),sg=inn.querySelector('#rbfSug'),hi=-1;
  function tags(){inn.querySelector('#rbfTags').innerHTML=F.skills.map(function(s,i){return '<span>'+esc(s)+'<button type="button" data-rm="'+i+'" aria-label="Remove '+esc(s)+'">×</button></span>'}).join('');[].forEach.call(inn.querySelectorAll('[data-rm]'),function(b){b.onclick=function(){F.skills.splice(+b.dataset.rm,1);tags();paint()}});paint()}
  function paint(){[].forEach.call(inn.querySelectorAll('[data-a]'),function(b){var on=F.skills.indexOf(b.dataset.a)>-1;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
  function add(s){s=s.trim();if(s&&F.skills.indexOf(s)<0)F.skills.push(s);q.value='';sg.classList.remove('on');q.setAttribute('aria-expanded','false');tags();q.focus()}
  q.oninput=function(){var v=q.value.trim().toLowerCase();hi=-1;if(!v){sg.classList.remove('on');return}var m=SK.filter(function(s){return s.toLowerCase().indexOf(v)>-1&&F.skills.indexOf(s)<0}).slice(0,8);sg.innerHTML=m.map(function(s){return '<button type="button" role="option">'+esc(s)+'</button>'}).join('')+(m.indexOf(q.value.trim())<0?'<button type="button" role="option">'+esc(q.value.trim())+' ↵</button>':'');sg.classList.add('on');q.setAttribute('aria-expanded','true');[].forEach.call(sg.querySelectorAll('button'),function(b){b.onmousedown=function(e){e.preventDefault();add(b.textContent.replace(' ↵',''))}})};
  q.onkeydown=function(e){var it=sg.querySelectorAll('button');if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();hi=Math.max(0,Math.min(it.length-1,hi+(e.key==='ArrowDown'?1:-1)));[].forEach.call(it,function(b,i){b.classList.toggle('hi',i===hi)})}if(e.key==='Enter'){e.preventDefault();if(hi>-1&&it[hi])add(it[hi].textContent.replace(' ↵',''));else if(q.value.trim())add(q.value)}};
  q.onblur=function(){setTimeout(function(){sg.classList.remove('on')},150)};
  [].forEach.call(inn.querySelectorAll('[data-a]'),function(b){b.onclick=function(){var i=F.skills.indexOf(b.dataset.a);if(i>-1)F.skills.splice(i,1);else F.skills.push(b.dataset.a);tags()}});
  tags();inn.querySelector('[data-next]').onclick=function(){if(q.value.trim())add(q.value);F.step=2;ftStep()}}
 else if(st===2||st===3){var key=st===2?'dur':'start',o=st===2?T.f_o2:T.f_o3;
  ft('<h3 id="rbfH">'+(st===2?T.f_h2:T.f_h3)+'</h3><p class="rbf-sub">'+(st===2?T.f_p2:T.f_p3)+'</p><div class="rbf-opts" role="radiogroup">'+o.map(function(x){return '<label><input type="radio" name="o" value="'+esc(x)+'"'+(F[key]===x?' checked':'')+'>'+esc(x)+'</label>'}).join('')+'</div>',st);
  var nx=inn.querySelector('[data-next]');nx.disabled=!F[key];
  [].forEach.call(inn.querySelectorAll('input[name=o]'),function(r){r.onchange=function(){F[key]=r.value;nx.disabled=false}});
  nx.onclick=function(){if(!F[key])return;F.step++;ftStep()}}
 else{ft('<h3 id="rbfH">'+T.f_h4+'</h3><p class="rbf-sub">'+T.f_p4+'</p>'+form('rbfF','<div class="rbf-row"><label>'+T.first+'<input name="first" required maxlength="100" autocomplete="given-name" placeholder="Jane"></label><label>'+T.last+'<input name="last" required maxlength="100" autocomplete="family-name" placeholder="Smith"></label></div><label>'+T.email+'<input type="email" name="email" required autocomplete="email" placeholder="jane@company.com"><small>'+T.f_mailnote+'</small></label>'+phoneRow(false)+'<p class="rbf-err" role="alert" hidden></p><p class="rbf-note">'+T.privacy+'</p>'),4);
  wirePhone();var f=document.getElementById('rbfF'),b=inn.querySelector('[data-next]'),err=f.querySelector('.rbf-err');
  b.onclick=function(){if(!f.checkValidity()){f.reportValidity();return}var d=vals(f);err.hidden=true;
   window.rbSendEnquiry('talent',{name:d.first,surname:d.last,email:d.email,phone:d.phone?d.dial+' '+d.phone:'',skills:F.skills.join(', '),duration:F.dur,start:F.start},function(){b.disabled=true;b.textContent=T.c_send})
   .then(function(){if(!f.isConnected||!box.classList.contains('on'))return;/* closed meanwhile */
    show(OK+'<h3 id="rbfH">'+T.f_done_h+'</h3><p class="rbf-sub">'+esc(T.f_done(d.email))+'</p>'+doneActs(d.email),'mid');wireDone(d.email)})
   .catch(function(e){err.textContent=e.message;err.hidden=false;b.disabled=false;b.textContent=T.f_btn})};
  f.addEventListener('submit',function(e){e.preventDefault();inn.querySelector('[data-next]').click()})}}
/* ---------- Profile request ---------- */
function profile(ctx){open();var first=(ctx.name||'').replace(/^Dr\.\s*/,'').split(' ')[0]||ctx.name;
 show('<div class="rbf-kick">'+T.prof_k+'</div><h3 id="rbfH">'+esc(T.prof_h(ctx.name||''))+'</h3><div class="rbf-who"><span class="rbf-av">'+esc((ctx.name||'?').replace(/^Dr\.\s*/,'').split(' ').map(function(x){return x[0]}).join('').slice(0,2))+'</span><div><b>'+esc(ctx.name||'')+(ctx.rate?' · '+esc(ctx.rate)+'/hr':'')+'</b><small>'+esc(ctx.title||'')+'</small></div></div><p class="rbf-sub">'+T.prof_sub+'</p>'
 +form('rbfP','<div class="rbf-row"><label>'+req(T.name)+'<input name="name" required autocomplete="name"></label><label>'+req(T.email)+'<input type="email" name="email" required autocomplete="email"></label></div><button class="rbf-btn" type="submit">'+T.prof_btn+'</button><p class="rbf-note">'+T.privacy+'</p>'));
 bind('rbfP',function(d){show(OK+'<h3 id="rbfH">'+T.prof_done_h+'</h3><p class="rbf-sub">'+T.prof_done+'</p>'+doneActs(d.email,T.meet(first)));wireDone(d.email)})}
/* ---------- EOR quote ---------- */
var QC=['Germany','Austria','Switzerland','Netherlands','Spain','Poland','Portugal','United Kingdom','United States','India','Brazil','Mexico','Philippines','Other country'];
function quote(){open();var cur='USD';try{cur=sessionStorage.getItem('rb-currency')||cur}catch(e){}
 show('<div class="rbf-kick">'+T.q_k+'</div><h3 id="rbfH">'+T.q_h+'</h3><p class="rbf-sub">'+T.q_sub+'</p>'+form('rbfQ','<div class="rbf-row"><label>'+req(T.q_country)+'<select name="country" required><option value="">—</option>'+QC.map(function(c){return '<option>'+esc(c)+'</option>'}).join('')+'</select></label><label>'+T.emps+'<select name="emps"><option>1</option><option>2–5</option><option>6–20</option><option>20+</option></select></label></div>'
 +'<label>'+T.salary+' <small>'+T.optional+(cur?' · '+esc(cur):'')+'</small><input name="salary" inputmode="numeric" placeholder="60000"></label><div class="rbf-row"><label>'+req(T.name)+'<input name="name" required autocomplete="name"></label><label>'+req(T.email)+'<input type="email" name="email" required autocomplete="email"></label></div><button class="rbf-btn" type="submit">'+T.q_btn+'</button><p class="rbf-note">'+T.privacy+'</p>'));
 bind('rbfQ',function(d){show(OK+'<h3 id="rbfH">'+T.q_done_h+'</h3><p class="rbf-sub">'+esc(T.q_done(d.country))+'</p>'+doneActs(d.email));wireDone(d.email)})}
/* ---------- Startup eligibility ---------- */
function elig(){open();show('<div class="rbf-kick">'+T.el_k+'</div><h3 id="rbfH">'+T.el_h+'</h3><p class="rbf-sub">'+T.el_sub+'</p>'+form('rbfL','<div class="rbf-row"><label>'+req(T.company)+'<input name="company" required autocomplete="organization"></label><label>'+req(T.backer)+'<input name="backer" required></label></div><label>'+T.stage+'<select name="stage"><option>Pre-seed</option><option>Seed</option><option>Series A</option><option>Series B+</option></select></label><div class="rbf-row"><label>'+req(T.name)+'<input name="name" required autocomplete="name"></label><label>'+req(T.email)+'<input type="email" name="email" required autocomplete="email"></label></div><button class="rbf-btn" type="submit">'+T.el_btn+'</button><p class="rbf-note">'+T.privacy+'</p>'));
 bind('rbfL',function(d){show(OK+'<h3 id="rbfH">'+T.el_done_h+'</h3><p class="rbf-sub">'+T.el_done+'</p>'+doneActs(d.email));wireDone(d.email)})}
/* ---------- Talent sign-up / apply ---------- */
function talent(ctx){ctx=ctx||{};open();var Y=['0–2 years','3–5 years','6–9 years','10+ years'];
 show('<div class="rbf-kick">'+T.ta_k+'</div><h3 id="rbfH">'+esc(ctx.role?T.ta_apply(ctx.role):T.ta_h)+'</h3><p class="rbf-sub">'+T.ta_sub+'</p>'+form('rbfT','<div class="rbf-row"><label>'+req(T.fname)+'<input name="name" required autocomplete="name"></label><label>'+req(T.mail)+'<input type="email" name="email" required autocomplete="email"></label></div>'
 +'<div class="rbf-row"><label>'+req(T.role)+'<input name="role" required value="'+esc(ctx.role||'')+'"></label><label>'+T.yrs+'<select name="years">'+Y.map(function(y){return '<option>'+y+'</option>'}).join('')+'</select></label></div><div class="rbf-row"><label>'+req(T.where)+'<input name="country" required autocomplete="country-name"></label><label>'+T.cv+' <small>'+T.optional+'</small><input type="url" name="cv" placeholder="https://"></label></div><button class="rbf-btn" type="submit">'+(ctx.role?T.ta_btn2:T.ta_btn)+'</button><p class="rbf-note">'+T.privacy+'</p>'));
 bind('rbfT',function(){show(OK+'<h3 id="rbfH">'+T.ta_done_h+'</h3><p class="rbf-sub">'+T.ta_done+'</p><div class="rbf-acts"><button type="button" class="rbf-btn" data-x>'+T.done+'</button></div>');wireDone()})}
window.rbForms={meeting:meeting,connect:connect,find:find,profile:profile,quote:quote,elig:elig,talent:talent};
/* ---------- wiring ---------- */
function txt(e){return (e.innerText||e.textContent||'').replace(/\s+/g,' ').trim().toLowerCase()}
function route(el){var t=txt(el),h=el.getAttribute('href')||'';
 if(/^(apply|apply now|create profile|create your profile|or create your profile|join rapidbrains|start your application)$/.test(t)||/Create Profile\.html/.test(h)){var c=el.closest('article,li,.jb-card,[class*=job]'),r=c&&c.querySelector('h3,h4');var rt=r?((r.childNodes[0]&&r.childNodes[0].nodeType===3?r.childNodes[0].textContent:r.textContent)||'').trim():'';return ['talent',{role:/^apply/.test(t)?rt:''}]}
 if(/^(book a (call|meeting|15-min call|demo)|schedule a (call|meeting)|termin vereinbaren|meeting buchen|15-min\.-gespräch buchen)/.test(t))return ['meeting'];
 if(/^(let.s connect|talk to |kontakt aufnehmen|mit unserem team sprechen|not sure where to start|for companies build your team)/.test(t))return ['connect'];
 if(/^(get an exact quote|genaues angebot erhalten)$/.test(t))return ['connect',{title:el.textContent.trim()}];
 if(/(eor|country) quote|länderangebot|eor-angebot/.test(t))return ['quote'];
 if(t==='check eligibility'||t==='berechtigung prüfen')return ['elig'];
 if(t==='view profile'||t==='profil ansehen'){var k=el.closest('.talent-card,article');if(k){var n=k.querySelector('.dc-b-top b, b'),ti=k.querySelector('h3'),ra=k.querySelector('.dc-b-ft strong, strong');return ['profile',{name:n?n.textContent.trim():'',title:ti?ti.textContent.trim():'',rate:ra?ra.textContent.trim():''}]}return ['profile',{}]}
 if(/^(find talent|find tech talent|request profiles|start a search|build my team|get a lens ai shortlist|start hiring|hire now|request a team plan|get my plan|talente finden|profile anfordern|suche starten|mein team aufbauen|teamplan anfordern)$/.test(t)||h==='#contact'){var x={};if(/team plan|build my team|teamplan|mein team/.test(t))x.need=1;if(/start a search|suche starten/.test(t))x.need=2;return ['find',x]}
 if(h==='#'&&(el.matches('.dc-card,.dc-index a')||el.closest('.dc-index'))){var nm=el.querySelector('.dc-nm, b'),s=nm?nm.childNodes[0].textContent.trim():'';return ['find',{skill:s.replace(/ developers$/i,'').replace(/ experts$/i,'')}]}
 return null}
window.addEventListener('click',function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;var el=e.target.closest&&e.target.closest('a,button');if(!el||box.contains(el))return;if(el.closest('form')&&el.type==='submit')return;var r=route(el);if(!r)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var nav=el.closest('nav');if(nav)nav.classList.remove('open');window.rbForms[r[0]](r[1]||{})},true);
/* ---------- Request a call back and newsletter, at the bottom of each page ---------- */
var FT={rbCbForm:{to:'callback',ok:function(f){f.parentNode.innerHTML='<div role="status" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#111114;color:#fff;font-size:22px">✓</span><span style="font-size:20px;letter-spacing:-0.02em;color:#111114">Request received</span><span style="font-size:15px;color:#4a4a52">We’ll be in touch within one business day.</span></div>'}},
newsletter:{to:'newsletter',ok:function(f,say){f.reset();say('Thank you for subscribing. We’ve sent you a confirmation by email.')}}};
document.addEventListener('focusin',function(e){var f=e.target.form;if(f&&FT[f.id])window.rbPrepareRecaptcha().catch(function(){})});
/* On window and capturing, so it runs instead of the page scripts' own handlers, which only pretend to send. */
window.addEventListener('submit',function(e){var f=e.target,c=FT[f.id];if(!c)return;e.preventDefault();e.stopImmediatePropagation();
 var b=f.querySelector('button'),m=f.nextElementSibling;if(b.disabled)return;
 if(!m||!m.matches('.rbf-msg')){m=document.createElement('p');m.className='rbf-msg';m.setAttribute('role','status');f.after(m)}
 function say(t,bad){m.textContent=t;m.classList.toggle('bad',!!bad)}
 var l=b.textContent,d=vals(f);d.email=f.querySelector('input[type=email]').value.trim();say('');
 window.rbSendEnquiry(c.to,d,function(){b.disabled=true;b.textContent=T.c_send})
 .then(function(){b.disabled=false;b.textContent=l;c.ok(f,say)})
 .catch(function(x){b.disabled=false;b.textContent=l;say(x.message,true)})},true);
/* a link to '#' does nothing */
window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#"]');if(a)e.preventDefault()});
})();
