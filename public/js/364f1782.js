(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const U=(id,w=800,h=500)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
const IMG=['1522071820081-009f0129c71c','1552664730-d307ca884978','1497366754035-f200968a6e72','1521737604893-d14cc237f11d','1551434678-e076c223a692','1553877522-43269d4ea984','1504384308090-c894fdcc538d','1517694712202-14dd9538aa97','1600880292203-757bb62b4baf','1531482615713-2afd69097998','1556761175-5973dc0f32e7','1542744173-8e7e53415bb0'];
const PH=['1500648767791-00dcc994a43e','1573496359142-b8d87734a5a2','1507003211169-0a1dd7228f2d','1580489944761-15a19d654956','1506794778202-cad84cf45f1d','1494790108377-be9c29b29330','1519085360753-af0119f7cbe7','1438761681033-6461ffad8d80'];
const img=(i,w,h)=>`<img src="${U(IMG[i%IMG.length],w,h)}" alt="" loading="lazy" onerror="this.remove()">`;
const ph=i=>`<img src="${U(PH[i%PH.length],160,160)}" alt="" loading="lazy" onerror="this.remove()">`;

// ---- sample content (placeholders for preview) ----
const D={
 'case-studies':[
  {dt:'Nov 20, 2026',t:'Enterprise SSO shipped in one quarter',ind:'SaaS',tp:'Remote teams',m:[['5','engineers'],['3','deals unblocked']],d:'A backend squad and security engineer delivered SAML and SCIM for a B2B platform.'},
  {dt:'Oct 28, 2026',t:'From 3 to 12 engineers after a Series A',ind:'Fintech',tp:'Hiring',m:[['12','engineers'],['2×','release speed']],d:'A managed team with its own lead scaled the product without a recruiting cycle.'},
  {dt:'Oct 9, 2026',t:'AI copilot from prototype to production',ind:'Analytics',tp:'AI talent',m:[['10 wks','to launch'],['−68%','vs local cost']],d:'AI and MLOps engineers added evaluation and per-tenant cost limits.'},
  {dt:'Sep 16, 2026',t:'Clinical data platform, HIPAA-ready',ind:'Healthcare',tp:'EOR & compliance',m:[['24 h','first engineer'],['0','audit findings']],d:'Data engineers worked inside the client’s compliance controls from day one.'},
  {dt:'Aug 22, 2026',t:'Employing 40 engineers in 6 countries',ind:'Automotive',tp:'EOR & compliance',m:[['6','countries'],['0','entities set up']],d:'EOR and payroll handled across Europe and Asia with one invoice.'},
  {dt:'Jul 30, 2026',t:'Permanent CTO hire in 5 weeks',ind:'Biotech',tp:'Hiring',m:[['5 wks','to offer'],['3','finalists']],d:'A shortlist of vetted engineering leaders for a Series B biotech.'}
 ],
 blogs:[
  {ep:1,pop:1,t:'Scaling Without the Hiring Bottleneck: When a Dedicated Team Makes Sense',c:'Dedicated teams',a:'Treasa Antony Thoppil',dt:'Dec 10, 2026',r:7,d:'When a dedicated development team helps you scale engineering output and avoid long hiring delays.',h:window.rbUrl('RapidBrains Blog Scaling Without the Hiring Bottleneck.html'),im:'https://api.grow.haassh.com/storage/blog/10_Dec_RB_Blog_f29ad699.webp'},
  {t:'Offshore Team Management Best Practices: How Engineering Leaders Scale Without Friction',c:'Remote teams',a:'Treasa Antony Thoppil',dt:'Dec 7, 2026',r:7,d:'Async work, 30-60-90 day onboarding, Agile inclusion and IP protection for offshore teams.',h:window.rbUrl('RapidBrains Blog Offshore Team Management Best Practices.html'),im:'https://api.grow.haassh.com/storage/blog/09_Dec_RB_Blog_2ffefef6.webp'},
  {t:'LATAM vs. Eastern Europe vs. India: Where Should Tech Leaders Hire Remote Developers in 2027?',c:'Hiring costs',a:'Treasa Antony Thoppil',dt:'Dec 1, 2026',r:7,d:'The three regions compared on developer rates, time-zone overlap and talent pool size.',h:window.rbUrl('RapidBrains Blog LATAM vs Eastern Europe vs India.html'),im:'https://api.grow.haassh.com/storage/blog/2dec_RB_Blog_e85e7078.webp'},
  {t:'IT Staff Augmentation vs. Managed Contract Staffing: Control, Overhead and IP',c:'Engagement models',a:'Treasa Antony Thoppil',dt:'Nov 24, 2026',r:8,d:'Engineering control, management effort and IP ownership compared, with four questions to pick a model.',h:window.rbUrl('RapidBrains Blog Staff Augmentation vs Managed Contract Staffing.html'),im:'https://api.grow.haassh.com/storage/blog/24_Nov_RB_BLog_fd169414.webp'},
  {pop:6,t:'How much does it cost to hire a remote developer in 2026?',c:'Hiring costs',a:'RapidBrains team',dt:'Nov 24, 2026',r:8,d:'Rates by role, region and seniority, plus the hidden costs of local hiring.'},
  {pop:5,t:'AI-powered vetting: how offshore recruiting is changing',c:'AI talent',a:'RapidBrains team',dt:'Nov 18, 2026',r:7,d:'What AI screening catches, what it misses and why humans still interview.'},
  {ep:1,t:'Hiring senior backend engineers remotely: what to screen for',c:'Hiring',a:'RapidBrains team',dt:'Nov 10, 2026',r:9,d:'Beyond the resume: system design, ownership and communication signals.'},
  {pop:2,t:'Contractor vs employee: which is right for your next hire?',c:'EOR & compliance',a:'RapidBrains team',dt:'Nov 3, 2026',r:6,d:'Cost, control and misclassification risk compared.'},
  {pop:4,t:'7 questions to ask before hiring an offshore dev team',c:'Remote teams',a:'RapidBrains team',dt:'Oct 27, 2026',r:6,d:'A buyer’s checklist for vetting, security and delivery.'},
  {pop:3,t:'Hiring generative AI developers: skills that matter',c:'AI talent',a:'RapidBrains team',dt:'Oct 20, 2026',r:8,d:'RAG, evaluation and cost control are the new baseline.'},
  {ep:1,t:'Onboarding remote engineers in 24 hours: a playbook',c:'Remote teams',a:'RapidBrains team',dt:'Oct 13, 2026',r:5,d:'Accounts, access and first tickets, hour by hour.'},
  {ep:1,t:'Global payroll mistakes that cost companies money',c:'EOR & compliance',a:'RapidBrains team',dt:'Oct 6, 2026',r:7,d:'Tax, benefits and termination rules that catch teams out.'},
  {t:'Hiring mobile app developers remotely',c:'Hiring',a:'RapidBrains team',dt:'Sep 29, 2026',r:6,d:'Native vs cross-platform, and how to test real skill.'}
 ],
 whitepapers:[
  {t:'The 2026 Global Tech Talent Report',p:34,c:'Research',d:'Rates, availability and time-to-hire across 85+ countries.'},
  {t:'The CFO’s guide to workforce cost',p:22,c:'Finance',d:'Total cost of employment vs contract and EOR models.'},
  {t:'Building compliant global teams',p:28,c:'EOR & compliance',d:'Classification, IP and data rules by region.'},
  {t:'AI talent market outlook',p:18,c:'AI talent',d:'Which AI skills are scarce, and what they cost.'}
 ],
 podcast:[
  {n:24,t:'Hiring your first 10 engineers',g:'Priya S., CTO, Series A fintech',len:'18 min'},
  {n:23,t:'What AI can and can’t do in recruiting',g:'Daniel M., Head of Talent',len:'42 min'},
  {n:22,t:'Running a team across 6 time zones',g:'Ana R., VP Engineering',len:'35 min'},
  {n:21,t:'EOR explained for founders',g:'Omar H., Global employment lead',len:'29 min'},
  {n:20,t:'Retaining remote engineers',g:'Sofia L., People partner',len:'33 min'},
  {n:19,t:'From freelancer to dedicated team',g:'Lucas C., Founder',len:'31 min'}
 ],
 'video-room':[
  {t:'RapidBrains in 90 seconds',len:'1:32',c:'Product'},
  {t:'How our 5-stage vetting works',len:'4:10',c:'Process'},
  {t:'Lens AI: matching talent in minutes',len:'3:05',c:'Product'},
  {t:'Webinar: building AI teams in 2026',len:'46:20',c:'Webinar'},
  {t:'Client story: scaling after a Series A',len:'5:48',c:'Client story'},
  {t:'Employ Globally walkthrough',len:'6:12',c:'Product'}
 ],
 newsletters:[
  {tp:'AI talent',t:'The Talent Brief #48: AI engineers are the new full-stack',dt:'Nov 26, 2026'},
  {tp:'Hiring',t:'The Talent Brief #47: what a 24-hour onboarding looks like',dt:'Nov 12, 2026'},
  {tp:'Hiring costs',t:'The Talent Brief #46: Q4 rate benchmarks',dt:'Oct 29, 2026'},
  {tp:'EOR & compliance',t:'The Talent Brief #45: EOR rule changes to watch',dt:'Oct 15, 2026'},
  {tp:'Remote teams',t:'The Talent Brief #44: remote team rituals that work',dt:'Oct 1, 2026'}
  ,{tp:'Hiring',t:'The Talent Brief #43: interview loops that predict performance',dt:'Sep 17, 2026'}
  ,{tp:'AI talent',t:'The Talent Brief #42: the real cost of an AI team',dt:'Sep 3, 2026'}
  ,{tp:'EOR & compliance',t:'The Talent Brief #41: contractor misclassification in 2026',dt:'Aug 20, 2026'}
 ],
 guides:[
  {t:'The complete guide to hiring remote developers',ch:8,r:25,c:'Hiring'},
  {t:'Employer of Record: the complete guide',ch:6,r:18,c:'EOR & compliance'},
  {t:'Building a dedicated development team',ch:7,r:20,c:'Remote teams'},
  {t:'Technical interviews that predict performance',ch:5,r:15,c:'Hiring'},
  {t:'Global payroll, step by step',ch:6,r:16,c:'EOR & compliance'},
  {t:'Managing distributed engineering teams',ch:7,r:22,c:'Remote teams'}
 ],
 kb:[
  {t:'Getting started',a:['Create your account','Post your first role','Invite your team','How matching works']},
  {t:'Hiring & interviews',a:['Shortlists and profiles','Scheduling interviews','Making an offer','Replacing a hire']},
  {t:'Billing & invoices',a:['How billing works','Payment methods','Download invoices','Rates and changes']},
  {t:'Contracts & compliance',a:['NDA and IP assignment','Data protection','Contract terms','Ending an engagement']},
  {t:'Employ Globally (EOR)',a:['Onboarding an employee','Benefits by country','Payroll calendar','Offboarding']},
  {t:'Lens AI & Rapid Hire',a:['Using Lens AI search','Skill assessments','Candidate pipeline','Integrations']}
 ],
 'hiring-guides':[
  ['React developer','$18–32/hr','Engineering'],['Python developer','$16–30/hr','Engineering'],['Node.js developer','$17–31/hr','Engineering'],['AI / ML engineer','$25–50/hr','Data & AI'],['DevOps engineer','$20–38/hr','Cloud & QA'],['Data engineer','$19–36/hr','Data & AI'],['Mobile developer','$17–33/hr','Engineering'],['QA engineer','$12–25/hr','Cloud & QA'],['Full-stack developer','$17–33/hr','Engineering'],['Java developer','$18–34/hr','Engineering'],['Product designer','$15–32/hr','Design & leadership'],['Engineering manager','$30–54/hr','Design & leadership'],['Go developer','$19–35/hr','Engineering'],['Cloud architect','$28–50/hr','Cloud & QA'],['Data scientist','$22–42/hr','Data & AI'],['Security engineer','$24–47/hr','Cloud & QA']
 ],
 faqs:[
  {t:'Hiring',q:[['How fast can I hire?','Talent is matched, interviewed and onboarded within 24 hours of your brief. [confirm]'],['How are candidates vetted?','A 5-stage process: profile review, skills test, technical interview, soft skills and background checks.'],['What if a hire isn’t the right fit?','We replace them at no extra cost. [confirm terms]']]},
  {t:'Pricing & billing',q:[['How is pricing calculated?','An hourly or monthly rate per person, all-inclusive, with no hiring fee.'],['Is there a minimum commitment?','Engagements start from 20 hours a week, billed monthly. [confirm]']]},
  {t:'Contracts & IP',q:[['Who owns the work?','You do. NDA and IP assignment apply from day one.'],['Can I hire someone permanently?','Yes, on your payroll or through Employ Globally.']]},
  {t:'Employ Globally',q:[['What is an Employer of Record?','We legally employ your team member in their country and handle payroll, tax and benefits for you.'],['How many countries do you cover?','85+ countries. [confirm]']]}
 ]
};
const IC={
 all:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
 'case-studies':'<path d="M4 7h16v12H4z"/><path d="M9 7V5h6v2"/><path d="M4 12h16"/>',
 blogs:'<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4"/><path d="M8 12h8M8 16h6"/>',
 whitepapers:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h3"/>',
 podcast:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 'video-room':'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 newsletters:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 guides:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',
 kb:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>',
 'hiring-guides':'<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 11l2 2 4-4"/>',
 faqs:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'
};
const POD_MEDIA={24:{img:window.rbUrl('__RBD_b0d24a1a9e__'),audio:'a0d24f1a2e',dur:'18:23'}};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const SUB={all:'Everything, newest first','case-studies':'Client results',blogs:'Ideas & how-tos',whitepapers:'Research reports',podcast:'Listen in','video-room':'Watch & learn',newsletters:'The Talent Brief',guides:'Step by step',kb:'Help articles','hiring-guides':'Hire by role',faqs:'Quick answers'};
const UNIT={'case-studies':'stories',blogs:'articles',whitepapers:'reports',podcast:'episodes','video-room':'videos',newsletters:'issues',guides:'guides',kb:'topics','hiring-guides':'roles',faqs:'topics'};
const TABS=[['all','All'],['case-studies','Case Studies'],['blogs','Blogs'],['whitepapers','Whitepapers'],['podcast','Podcast'],['video-room','Video room'],['newsletters','Newsletters'],['guides','Guides'],['kb','Knowledge base'],['hiring-guides','Hiring guides'],['faqs','FAQs']];
const META={
 'case-studies':['Case studies','How companies hired, scaled and stayed compliant with RapidBrains.'],
 blogs:['Blogs','Ideas and how-tos on hiring, AI talent and global teams.'],
 whitepapers:['Whitepapers','In-depth research and reports. Free to download.'],
 podcast:['Podcast','Conversations with founders and engineering leaders.'],
 'video-room':['Video room','Product walkthroughs, webinars and client stories.'],
 newsletters:['Newsletters','The Talent Brief, every two weeks in your inbox.'],
 guides:['Guides','Step-by-step guides to building and running global teams.'],
 kb:['Knowledge base','Help articles for clients using RapidBrains.'],
 'hiring-guides':['Hiring guides','How to hire for each role: skills, interview questions and rates.'],
 faqs:['FAQs','Quick answers to common questions.']
};

// ---- card renderers ----
const R={
 'case-studies':(x,i)=>window.rbUrl(`<a class="in-card in-case" href="RapidBrains Case Study.html${{saas:'#saas',fintech:'#fintech',automotive:'#automotive',logistics:'#logistics',pharma:'#pharma',pharmaceuticals:'#pharma',biotech:'#pharma',healthcare:'#pharma'}[String(x.ind).toLowerCase()]||''}"><div class="in-img">${img(i,800,460)}<span class="in-badge">${x.ind}</span></div><div class="in-bd"><small class="in-kicker">${x.tp} · ${x.dt.replace(/ \d+,/,"")}</small><h3>${x.t}</h3><p>${x.d}</p><dl>${x.m.map(([v,l])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl><span class="in-more">Read case study</span></div></a>`),
 blogs:(x,i)=>`<a class="in-card in-blog" href="${x.h||'#'}"><div class="in-img">${x.im?`<img src="${x.im}" alt="" loading="lazy" onerror="this.remove()">`:img(i+3,800,460)}${x.ep?`<span class="in-badge in-badge--ep">Editor’s pick</span>`:''}${x.pop&&x.pop<=3?`<span class="in-badge in-badge--pop">★ Popular</span>`:''}</div><div class="in-bd"><small class="in-kicker">${x.c} · ${x.r} min read</small><h3>${x.t}</h3><p>${x.d}</p><div class="in-auth"><span class="in-logo">R</span><div><b>${x.a}</b><small>${x.dt}</small></div></div></div></a>`,
 whitepapers:(x,i)=>`<div class="in-card in-wp"><div class="in-cover in-cover--${i%4}"><span>RapidBrains</span><i></i><i></i><i></i><em>${x.p} pages · PDF</em></div><div class="in-bd"><small class="in-kicker">${x.c}</small><h3>${x.t}</h3><p>${x.d}</p><button class="btn in-dl" type="button" data-gate="${x.t}">Download free</button></div></div>`,
 podcast:(x,i)=>`<div class="in-card in-pod"><span class="in-pod-ph">${ph(i)}</span><div class="in-bd"><small class="in-kicker">Episode ${x.n} · ${x.len}</small><h3>${x.t}</h3><p>${x.g}</p></div><button class="in-play" type="button" aria-label="Play episode ${x.n}" data-play="${x.n}|${x.t}|${x.len}"><i></i></button></div>`,
 'video-room':(x,i)=>`<button class="in-card in-vid" type="button" data-video="${x.t}"><div class="in-img">${img(i+6,800,460)}<span class="in-vplay"><i></i></span><span class="in-len">${x.len}</span></div><div class="in-bd"><small class="in-kicker">${x.c}</small><h3>${x.t}</h3></div></button>`,
 newsletters:(x)=>`<a class="in-issue" href="#"><small>${x.dt}</small><div><b>${x.t}</b><em class="in-tp">${x.tp}</em></div><span class="in-more">Read issue</span></a>`,
 guides:(x,i)=>`<a class="in-card in-guide" href="#"><span class="in-num">${String(i+1).padStart(2,'0')}</span><small class="in-kicker">${x.c}</small><h3>${x.t}</h3><div class="in-gmeta"><span>${x.ch} chapters</span><span>${x.r} min read</span></div><span class="in-more">Read guide</span></a>`,
 kb:(x)=>`<div class="in-kb"><b>${x.t}</b><ul>${x.a.map(a=>`<li><a href="#">${a}</a></li>`).join('')}</ul><a class="in-more" href="#">All articles</a></div>`,
 'hiring-guides':(x)=>`<a class="in-hg" href="#"><span class="in-mono">${x[0].split(/[\s/]+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span><div><b>How to hire a ${x[0]}</b><small>${x[2]} · ${x[1]}</small></div></a>`,
 faqs:(x)=>`<div class="in-faqcat"><b>${x.t}</b>${x.q.map(([q,a])=>`<div class="faq-item"><div class="faq-question">${q}<span>+</span></div><div class="faq-answer">${a}</div></div>`).join('')}</div>`
};
const flat=v=>Array.isArray(v)?v.map(flat).join(' '):(v&&typeof v==='object')?Object.values(v).map(flat).join(' '):String(v);
const FEAT={
 'case-studies':(x,i)=>window.rbUrl(`<a class="in-feat2" href="RapidBrains Case Study.html${{saas:'#saas',fintech:'#fintech',automotive:'#automotive',logistics:'#logistics',pharma:'#pharma',pharmaceuticals:'#pharma',biotech:'#pharma',healthcare:'#pharma'}[String(x.ind).toLowerCase()]||''}"><div class="in-f-vis">${img(i,900,600)}<span class="in-badge">${x.ind}</span></div><div class="in-f-bd"><span class="in-flabel">Featured case study</span><h3>${x.t}</h3><p>${x.d}</p><dl class="in-fm">${x.m.map(([v,l])=>`<div><dd>${v}</dd><dt>${l}</dt></div>`).join('')}</dl><span class="btn">Read case study</span></div></a>`),
 blogs:(x,i)=>`<a class="in-feat2" href="${x.h||'#'}"><div class="in-f-vis">${x.im?`<img src="${x.im}" alt="" loading="lazy" onerror="this.remove()">`:img(i+3,900,600)}</div><div class="in-f-bd"><span class="in-flabel">Featured article · ${x.c}</span><h3>${x.t}</h3><p>${x.d}</p><div class="in-auth"><span class="in-logo">R</span><div><b>${x.a}</b><small>${x.dt} · ${x.r} min read</small></div></div><span class="btn">Read article</span></div></a>`,
 whitepapers:(x,i)=>`<div class="in-feat2"><div class="in-f-vis in-f-cover"><div class="in-bigcover"><span>RapidBrains · ${x.c}</span><b>${x.t}</b><i></i><i></i><i></i><em>${x.p} pages · PDF</em></div></div><div class="in-f-bd"><span class="in-flabel">Featured report</span><h3>${x.t}</h3><p>${x.d}</p><ul class="in-ticks"><li>Hourly rates for 40 roles in 85+ countries</li><li>Time-to-hire benchmarks by region</li><li>Where AI talent is growing fastest</li></ul><button class="btn" type="button" data-gate="${x.t}">Download free</button></div></div>`,
 podcast:(x,i)=>POD_MEDIA[x.n]?`<div class="in-feat2 in-feat-pod in-feat-pod--ban"><div class="in-f-vis in-pod-ban"><img class="in-pod-ban-bg" src="${POD_MEDIA[x.n].img}" alt="" aria-hidden="true"><img class="in-pod-ban-img" src="${POD_MEDIA[x.n].img}" alt="Ep. ${x.n}: ${x.t}"></div><div class="in-f-bd"><span class="in-flabel">Latest episode · ${x.len}</span><h3>Ep. ${x.n}: ${x.t}</h3><p>With ${x.g}. What to hire first, what to outsource and how to keep the bar high as you grow.</p><div class="in-aud"><button class="in-play in-play--lg" type="button" aria-label="Play episode ${x.n}" data-play="${x.n}|${x.t}|${x.len}"><i></i></button><div class="in-aud-main"><div class="in-aud-bar" data-seek="${x.n}" role="slider" tabindex="0" aria-label="Seek episode ${x.n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b></div><div class="in-aud-time"><span data-cur="${x.n}">0:00</span><span data-dur="${x.n}">${POD_MEDIA[x.n].dur}</span></div></div></div><span class="in-avail">Also on Spotify · Apple Podcasts · YouTube</span></div></div>`:`<div class="in-feat2 in-feat-pod"><div class="in-f-vis in-f-pod"><span class="in-pod-big">${ph(i)}</span><div class="in-wave">${Array.from({length:28},(_,k)=>`<i style="height:${18+Math.round(Math.abs(Math.sin(k*1.7))*42)}%"></i>`).join('')}</div></div><div class="in-f-bd"><span class="in-flabel">Latest episode · ${x.len}</span><h3>Ep. ${x.n}: ${x.t}</h3><p>With ${x.g}. What to hire first, what to outsource and how to keep the bar high as you grow.</p><div class="in-f-row"><button class="in-play in-play--lg" type="button" aria-label="Play episode ${x.n}" data-play="${x.n}|${x.t}|${x.len}"><i></i></button><span class="in-avail">Also on Spotify · Apple Podcasts · YouTube</span></div></div></div>`,
 'video-room':(x,i)=>`<button class="in-feat2 in-feat-vid" type="button" data-video="${x.t}"><div class="in-f-vis">${img(i+6,1400,700)}<span class="in-vplay"><i></i></span><span class="in-len">${x.len}</span><div class="in-vcap"><span class="in-flabel">${x.c}</span><h3>${x.t}</h3></div></div></button>`,
 guides:(x,i)=>`<a class="in-feat2" href="#"><div class="in-f-vis in-f-toc"><span class="in-flabel">Inside this guide</span><ol>${['Why hire remotely','Where to find talent','How to vet skills','Rates and budgets','Contracts and compliance','Onboarding in 24 hours','Managing the team','Checklist'].slice(0,x.ch).map(c=>`<li>${c}</li>`).join('')}</ol></div><div class="in-f-bd"><span class="in-flabel">Featured guide · ${x.ch} chapters</span><h3>${x.t}</h3><p>Everything in one place, from finding and vetting talent to onboarding and paying them. ${x.r} min read, or download the PDF.</p><span class="btn">Start reading</span></div></a>`
};
const text=(k,x)=>flat(x).toLowerCase();
const LAYOUT={'case-studies':'in-grid3',blogs:'in-grid3',whitepapers:'in-grid2',podcast:'in-grid2',  'video-room':'in-grid3',newsletters:'in-list',guides:'in-grid3',kb:'in-grid3','hiring-guides':'in-grid3',faqs:'in-grid2'};
let tab='all', q='', blogN=6, F={};
const qa=(s,r)=>[...r.querySelectorAll(s)];
const RT=[['q','Quick read','≤ 6 min',r=>r<=6],['m','Medium','7–8 min',r=>r>=7&&r<=8],['l','In-depth','9+ min',r=>r>=9]];
const FILTERS={
 blogs:[['c','Topic'],['date','Date'],['ep',"Editor's picks"]],
 'case-studies':[['tp','Topic'],['ind','Industry'],['date','Date']],
 newsletters:[['tp','Topic'],['date','Date']]
};
const FICON={ep:'<path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4L4.2 9.7l5.4-.8z"/>',c:'<path d="M4 6h16M7 12h10M10 18h4"/>',tp:'<path d="M4 6h16M7 12h10M10 18h4"/>',ind:'<path d="M4 20V9l6-4v15M10 20V5l10 5v10M14 12h2M14 16h2"/>',rt:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',date:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'};
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const dkey=x=>Date.parse(x.dt)||0;
const uniq=(k,f)=>[...new Set(D[k].map(x=>x[f]))].sort();
const DAY=864e5, today=()=>{const d=new Date();d.setHours(0,0,0,0);return d;};
const fmt=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const isDefault=()=>!Object.entries(F).some(([k,v])=>k==='date'||k==='hq'||k==='ep'?!!v:v!=='all');
function pass(k,x,skip){for(const [f] of (FILTERS[k]||[])){if(f===skip)continue;const v=F[f];if(!v||v==='all')continue;
  if(f==='ep'){if(!x.ep)return false;continue;}
  if(f==='date'){const t=dkey(x);if(t<v.from||t>v.to+DAY-1)return false;}
  else if(f==='rt'){const o=RT.find(o=>o[0]===v);if(o&&!o[3](x.r))return false;}
  else if(x[f]!==v)return false;}return true;}
function match(k,x){return !(q&&!text(k,x).includes(q));}
function list(k,limit){let a=D[k].filter(x=>match(k,x));
 if(tab===k){a=a.filter(x=>pass(k,x));if(a[0]&&a[0].dt)a=[...a].sort((x,y)=>dkey(y)-dkey(x));
  if(k==='hiring-guides'){if(F.fam&&F.fam!=='all')a=a.filter(x=>x[2]===F.fam);if(F.hq)a=a.filter(x=>(x[0]+' '+x[2]).toLowerCase().includes(F.hq));}}
 const n=a.length;if(limit)a=a.slice(0,limit);return{a,n};}
function grid(k,a){return `<div class="${LAYOUT[k]}">${a.map((x)=>R[k](x,D[k].indexOf(x))).join('')}</div>`;}
function nl(){return `<form class="in-nl" data-nl><div><span class="sf-eyebrow">The Talent Brief</span><b>Hiring insights every two weeks.</b><small>Rates, AI talent trends and compliance changes. No spam.</small></div><div class="in-nl-f"><input type="email" required placeholder="Work email" aria-label="Work email"><button class="btn" type="submit">Subscribe</button></div></form>`;}
function bind(root){
 $$(root+' [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go,true));
 $$(root+' .faq-question').forEach(x=>x.onclick=()=>x.parentElement.classList.toggle('open'));
 $$(root+' [data-gate]').forEach(b=>b.onclick=()=>openGate(b.dataset.gate));
 $$(root+' [data-video]').forEach(b=>b.onclick=()=>openVideo(b.dataset.video));
 $$(root+' [data-play]').forEach(b=>b.onclick=()=>play(b));
 $$(root+' [data-nl]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p class="sf-sent">✓ You’re subscribed. The next Talent Brief is on its way.</p>';});
 const m=$('#inMore'); if(m) m.onclick=()=>{blogN+=6;renderRes();};
 $$(root+' [data-clear]').forEach(b=>b.onclick=()=>{resetF();const hs=$('#inHgQ');if(hs)hs.value='';$$('#inFam button').forEach(x=>x.classList.toggle('on',x.dataset.fam==='all'));refresh();});
 $$(root+' [data-unset]').forEach(b=>{const u=e=>{e.stopPropagation();const f=b.dataset.unset;F[f]=f==='date'?null:f==='ep'?false:'all';refresh();};b.onclick=u;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();u(e);}};});
}
function resetF(){F={hq:''};if(tab==='hiring-guides')F.fam='all';(FILTERS[tab]||[]).forEach(([f])=>F[f]=f==='date'?null:f==='ep'?false:'all');}
// ---- filter labels/options ----
function opts(f){const k=tab;
 if(f==='rt') return RT.map(o=>[o[0],o[1],o[2],D[k].filter(x=>match(k,x)&&pass(k,x,f)&&o[3](x.r)).length]);
 return uniq(k,f).map(v=>[v,v,'',D[k].filter(x=>match(k,x)&&pass(k,x,f)&&x[f]===v).length]);}
function valLabel(f){const v=F[f];if(!v||v==='all')return '';if(f==='ep')return "Editor's picks";if(f==='date')return v.label;if(f==='rt')return RT.find(o=>o[0]===v)[1];return v;}
function toolbar(k){
 if(k==='hiring-guides'){
  const fams=['all','Engineering','Data & AI','Cloud & QA','Design & leadership'];
  return `<div class="in-bar in-bar--hg" id="inBar"><label class="in-hgsearch"><span aria-hidden="true">⌕</span><input id="inHgQ" type="search" placeholder="Search a role, e.g. React, DevOps, data" aria-label="Search hiring guides"></label><div class="in-fam" id="inFam" role="group" aria-label="Role family">${fams.map(f=>`<button type="button" data-fam="${f}" class="${f==='all'?'on':''}">${f==='all'?'All roles':f}</button>`).join('')}</div><span class="in-res-n" id="inResN"></span></div>`;}
 if(!FILTERS[k]) return '';
 return `<div class="in-fbar" id="inBar"><div class="in-fbtns">${FILTERS[k].map(([f,l])=>f==='ep'?`<button type="button" class="in-tog" data-tog="${f}" aria-pressed="false">${svg(FICON[f])}<span>${l}</span><em></em></button>`:`<div class="in-dd" data-dd="${f}"><button type="button" class="in-ddb" aria-haspopup="true" aria-expanded="false">${svg(FICON[f])}<span class="in-ddl">${l}</span><b class="in-ddv"></b><i class="in-car"></i></button><span class="in-ddx" role="button" tabindex="0" aria-label="Clear ${l} filter" data-unset="${f}">×</span><div class="in-popv" role="dialog" aria-label="${l}"></div></div>`).join('')}</div><span class="in-res-n" id="inResN"></span></div>`;
}
function paintBar(){
 $$('.in-tog').forEach(b=>{const on=!!F[b.dataset.tog];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('em').textContent=D[tab].filter(x=>match(tab,x)&&pass(tab,x,'ep')&&x.ep).length;});
 $$('.in-dd').forEach(d=>{const f=d.dataset.dd,v=valLabel(f);d.classList.toggle('set',!!v);d.querySelector('.in-ddv').textContent=v;});
 const ch=$('#inChips'); if(ch){const set=(FILTERS[tab]||[]).filter(([f])=>valLabel(f));
  ch.innerHTML=set.length?set.map(([f,l])=>`<span class="in-chip">${l}: <b>${valLabel(f)}</b><button type="button" data-unset="${f}" aria-label="Remove ${l} filter">×</button></span>`).join('')+(set.length>1?`<button type="button" class="in-clr" data-clear>Clear all</button>`:''):'';}
}
function refresh(){closePops();paintBar();renderRes();}
// ---- popovers ----
function closePops(){$$('.in-dd.open').forEach(d=>{d.classList.remove('open');d.querySelector('.in-ddb').setAttribute('aria-expanded','false');});}
function openPop(d){const f=d.dataset.dd,p=d.querySelector('.in-popv');const was=d.classList.contains('open');closePops();if(was)return;
 d.classList.add('open');d.querySelector('.in-ddb').setAttribute('aria-expanded','true');
 if(f==='date'){cal.init();drawCal(p);return;}
 const o=opts(f),cur=F[f]||'all',tot=D[tab].filter(x=>match(tab,x)&&pass(tab,x,f)).length;
 p.innerHTML=`<div class="in-opts">${[['all','All','',tot],...o].map(([v,l,s,n])=>`<button type="button" class="in-opt${v===cur?' on':''}${n===0&&v!=='all'?' dim':''}" data-v="${v}"><i class="in-chk"></i><span>${l}${s?` <small>${s}</small>`:''}</span><em>${n}</em></button>`).join('')}</div>`;
 qa('.in-opt',p).forEach(b=>b.onclick=()=>{F[f]=b.dataset.v;refresh();});
 const first=p.querySelector('.in-opt.on')||p.querySelector('.in-opt');first&&first.focus();}
// ---- calendar ----
const cal={y:0,m:0,s:null,e:null,init(){const v=F.date;const base=v?new Date(v.to):new Date(Math.max(...D[tab].map(dkey)));this.y=base.getFullYear();this.m=base.getMonth();this.s=v?v.from:null;this.e=v?v.to:null;}};
function drawCal(p){
 const has=new Set(D[tab].filter(x=>match(tab,x)&&pass(tab,x,'date')).map(x=>{const d=new Date(dkey(x));d.setHours(0,0,0,0);return +d;}));
 const first=new Date(cal.y,cal.m,1),start=(first.getDay()+6)%7,days=new Date(cal.y,cal.m+1,0).getDate();
 let cells='';for(let i=0;i<start;i++)cells+='<span></span>';
 for(let d=1;d<=days;d++){const t=+new Date(cal.y,cal.m,d);const inR=cal.s&&cal.e&&t>=cal.s&&t<=cal.e;const edge=t===cal.s||t===cal.e;
  cells+=`<button type="button" class="in-day${inR?' in-r':''}${edge?' in-edge':''}${has.has(t)?' has':''}" data-t="${t}" aria-label="${fmt(new Date(t))}${has.has(t)?', has content':''}">${d}</button>`;}
 const T=+today();
 const pre=[['Last 30 days',T-30*DAY,T],['Last 3 months',T-91*DAY,T],['This year',+new Date(new Date().getFullYear(),0,1),T],['Last year',+new Date(new Date().getFullYear()-1,0,1),+new Date(new Date().getFullYear()-1,11,31)]];
 const sel=cal.s?(cal.e?`${fmt(new Date(cal.s))} – ${fmt(new Date(cal.e))}`:`${fmt(new Date(cal.s))} – pick an end date`):'Pick a start date';
 p.innerHTML=`<div class="in-cal"><div class="in-pre">${pre.map(([l,a,b])=>`<button type="button" data-a="${a}" data-b="${b}" data-l="${l}">${l}</button>`).join('')}<button type="button" data-any>Any time</button></div>
  <div class="in-cal-m"><div class="in-cal-h"><button type="button" class="in-nav" data-mv="-1" aria-label="Previous month">‹</button><b>${first.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</b><button type="button" class="in-nav" data-mv="1" aria-label="Next month">›</button></div>
  <div class="in-wk">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}</div><div class="in-days">${cells}</div>
  <div class="in-cal-f"><small><i class="in-dot"></i> Has content · ${sel}</small><button type="button" class="btn in-apply"${cal.s?'':' disabled'}>Apply</button></div></div></div>`;
 qa('[data-mv]',p).forEach(b=>b.onclick=e=>{e.stopPropagation();cal.m+= +b.dataset.mv;if(cal.m<0){cal.m=11;cal.y--;}if(cal.m>11){cal.m=0;cal.y++;}drawCal(p);});
 qa('.in-day',p).forEach(b=>b.onclick=e=>{e.stopPropagation();const t=+b.dataset.t;if(!cal.s||cal.e){cal.s=t;cal.e=null;}else if(t<cal.s){cal.s=t;}else{cal.e=t;}drawCal(p);});
 qa('.in-pre [data-a]',p).forEach(b=>b.onclick=()=>{F.date={from:+b.dataset.a,to:+b.dataset.b,label:b.dataset.l};refresh();});
 p.querySelector('[data-any]').onclick=()=>{F.date=null;refresh();};
 p.querySelector('.in-apply').onclick=()=>{if(!cal.s)return;const e=cal.e||cal.s;const s=new Date(cal.s),en=new Date(e);
  const same=s.getFullYear()===en.getFullYear();F.date={from:cal.s,to:e,label:cal.s===e?fmt(s):`${s.toLocaleDateString('en-US',{month:'short',day:'numeric',...(same?{}:{year:'numeric'})})} – ${fmt(en)}`};refresh();};
}

document.addEventListener('click',e=>{if(!e.target.closest('.in-dd'))closePops();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePops();});
function renderRes(){
 const r=$('#inRes'); if(!r) return;
 let {a,n}=list(tab); let f='';
 if(FEAT[tab]&&a.length>1&&!q&&isDefault()){f=FEAT[tab](a[0],D[tab].indexOf(a[0]));a=a.slice(1);}
 const more=tab==='blogs'&&a.length>blogN; if(tab==='blogs') a=a.slice(0,blogN);
 let h=f;
  if(f&&a.length) h+=`<div class="in-more-h">More ${META[tab][0].toLowerCase()}</div>`;
 h+=a.length||f?grid(tab,a):(tab==='hiring-guides'?`<div class="in-empty"><b>No guide for “${F.hq||F.fam}” yet.</b><p>Tell us the role and we’ll send you skills, interview questions and rates within a day.</p><a class="btn" href="#callback">Ask for this role</a></div>`:`<div class="in-empty"><b>Nothing matches these filters.</b><p>Try another option, or clear the filters.</p><button class="in-viewall" type="button" data-clear>Clear filters</button></div>`);
 if(more) h+=`<div class="in-loadmore"><button class="in-viewall" type="button" id="inMore">Load more</button></div>`;
 r.innerHTML=h;
 const rn=$('#inResN'); if(rn) rn.innerHTML=isDefault()?`${n} ${n===1?'item':'items'}`:`Showing ${n} of ${D[tab].length}`+(true?' <button type="button" class="in-clr" data-clear>Clear</button>':'');
 const hc=$('#inCount'); if(hc) hc.textContent=`${n} ${n===1?'item':'items'}`;
 bind('#inPanel');
}
function render(){
 const out=$('#inPanel'); let h='';
 if(tab==='all'){
  const keys=TABS.slice(1).map(t=>t[0]); let any=0;
  keys.forEach(k=>{const lim={'case-studies':3,blogs:3,whitepapers:2,podcast:2,'video-room':3,newsletters:3,guides:3,kb:3,'hiring-guides':6,faqs:2}[k];const {a,n}=list(k,lim);if(!a.length)return;any++;
   h+=`<section class="in-sec" id="ins-${k}" data-sec="${k}"><div class="in-sec-h"><div><h2>${META[k][0]}</h2><p>${META[k][1]}</p></div><button class="in-viewall" type="button" data-go="${k}">View all ${n>a.length?n:''}</button></div>${grid(k,a)}</section>`;
   if(k==='podcast') h+=nl();});
  if(!any) h=`<div class="in-empty"><b>No results for “${q}”.</b><p>Try another word, or pick a type on the left.</p></div>`;
  out.innerHTML=h; bind('#inPanel'); return;
 }
 const hasBar=FILTERS[tab]||tab==='hiring-guides';
 h+=`<div class="in-sec-h in-sec-h--tab"><div><h2>${META[tab][0]}</h2><p>${META[tab][1]}</p></div>${hasBar?'':`<span class="in-count" id="inCount"></span>`}</div>`;
 if(tab==='newsletters') h+=nl()+`<div class="in-more-h">Past issues</div>`;
 if(tab==='kb') h+=`<div class="in-kb-top"><div><b>Popular right now</b><div class="in-pop">${['How billing works','NDA and IP assignment','Replacing a hire','Benefits by country','Using Lens AI search'].map(x=>`<a href="#">${x}</a>`).join('')}</div></div><a class="hod-link" href="#callback">Contact support</a></div>`;
 h+=toolbar(tab)+'<div id="inRes"></div>';
 if(tab==='hiring-guides') h+=`<p class="in-hg-note">Each guide covers must-have skills, interview questions, rates by region and a job description template.</p>`;
 out.innerHTML=h;
 $$('.in-dd').forEach(d=>d.querySelector('.in-ddb').onclick=e=>{e.stopPropagation();openPop(d);});$$('.in-tog').forEach(b=>b.onclick=()=>{F[b.dataset.tog]=!F[b.dataset.tog];refresh();});paintBar();
 const hq=$('#inHgQ'); if(hq) hq.oninput=()=>{F.hq=hq.value.trim().toLowerCase();renderRes();};
 $$('#inFam button').forEach(b=>b.onclick=()=>{F.fam=b.dataset.fam;$$('#inFam button').forEach(x=>x.classList.toggle('on',x===b));renderRes();});
 renderRes(); bind('#inPanel');
}
function hind(){const i=$('#inHInd'),b=$('.in-side-nav button.on');if(!i||!b)return;i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft}px)`;}
function go(k,scroll){tab=k;blogN=6;resetF();
 $$('.in-side-nav button').forEach(b=>{const on=b.dataset.tab===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);if(on&&(innerWidth<900||$('.in-h'))){const c=$('#inSide');c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});}});
 hind(); history.replaceState(null,'',k==='all'?location.pathname:'#'+k); render();
 const p=$('#inPanel'); p.classList.remove('in-fade'); void p.offsetWidth; p.classList.add('in-fade');
 if(scroll){const sn=document.querySelector('.rb-secnav'),y=$('#library').getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rbhdr'))||82)-(sn?sn.offsetHeight:0)-18;if(scrollY>y+10||scrollY<y-400)window.scrollTo({top:y,behavior:'smooth'});}
 if(window.inSubSync)setTimeout(inSubSync,30);
}
// ---- modals ----
function modal(html){$('#inModalBody').innerHTML=html;$('#inModal').classList.add('open');$('#inScrim').classList.add('on');setTimeout(()=>$('#inModalClose').focus(),50);}
function closeModal(){$('#inModal').classList.remove('open');$('#inScrim').classList.remove('on');}
function openGate(t){modal(`<span class="sf-eyebrow">Free whitepaper</span><h3>${t}</h3><p>Enter your work email and we’ll send the PDF straight away.</p><form class="sf-mform" id="inGate"><input required placeholder="Your name" aria-label="Your name"><input required type="email" placeholder="Work email" aria-label="Work email"><button class="btn" type="submit">Send me the PDF</button></form>`);
 $('#inGate').onsubmit=e=>{e.preventDefault();$('#inGate').innerHTML='<p class="sf-sent">✓ Sent. Check your inbox in a minute.</p>';};}
function openVideo(t){modal(`<div class="in-vframe"><span class="in-vplay"><i></i></span><small>Video placeholder: embed the YouTube or Vimeo player here.</small></div><h3>${t}</h3>`);}
// ---- podcast player: real audio where we have it, preview timer otherwise ----
let timer=null,pos=0,au=null,auEp=null;
const fmtT=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function audioSrc(n){const m=POD_MEDIA[n];return m?window.rbUrl('__RBKEY_'+m.audio):''}
function syncUI(){const p=$('#inPlayer');const playing=!!(au&&!au.paused);const pct=au&&au.duration?au.currentTime/au.duration*100:0;
 $$('.in-play').forEach(x=>{const n=x.dataset.play.split('|')[0];if(n===auEp)x.classList.toggle('playing',playing);else if(playing)x.classList.remove('playing');});
 if(p.classList.contains('has-audio')){p.querySelector('.in-pp').classList.toggle('playing',playing);p.querySelector('.in-p-bar i').style.width=pct+'%';}
 $$(`.in-aud-bar[data-seek="${auEp}"]`).forEach(b=>{b.style.setProperty('--p',pct+'%');b.setAttribute('aria-valuenow',Math.round(pct));});
 $$(`[data-cur="${auEp}"]`).forEach(x=>x.textContent=fmtT(au?au.currentTime:0));
 if(au&&au.duration)$$(`[data-dur="${auEp}"]`).forEach(x=>x.textContent=fmtT(au.duration));
 const t=p.querySelector('.in-p-time');if(t)t.textContent=au?fmtT(au.currentTime)+' / '+fmtT(au.duration||0):'';}
function getAudio(n){if(au&&auEp===n)return au;if(au){au.pause();}const src=audioSrc(n);if(!src)return null;
 au=new Audio(src);au.preload='auto';auEp=n;['timeupdate','play','pause','loadedmetadata','ended'].forEach(ev=>au.addEventListener(ev,syncUI));return au;}
function seekFrom(bar,clientX){const n=bar.dataset.seek||auEp;const a=getAudio(n);if(!a)return;const r=bar.getBoundingClientRect();const f=Math.min(1,Math.max(0,(clientX-r.left)/r.width));
 const go=()=>{a.currentTime=f*a.duration;syncUI();};if(a.duration)go();else a.addEventListener('loadedmetadata',go,{once:true});}
function play(b){const [n,t,len]=b.dataset.play.split('|');const p=$('#inPlayer');
 clearInterval(timer);timer=null;
 if(POD_MEDIA[n]){const a=getAudio(n);if(a){
   p.dataset.ep=n;p.classList.add('on','has-audio');p.querySelector('.in-p-t').innerHTML=`<small>Episode ${n} · ${len}</small><b>${t}</b>`;
   if(a.paused)a.play().catch(()=>{});else a.pause();syncUI();return;}}
 if(au){au.pause();}p.classList.remove('has-audio');
 const same=p.dataset.ep===n&&p.classList.contains('on')&&b.classList.contains('playing');
 $$('.in-play').forEach(x=>x.classList.remove('playing'));
 if(same){p.querySelector('.in-pp').classList.remove('playing');return;}
 p.dataset.ep=n;pos=0;p.classList.add('on');b.classList.add('playing');
 p.querySelector('.in-p-t').innerHTML=`<small>Episode ${n} · ${len}</small><b>${t}</b>`;
 p.querySelector('.in-pp').classList.add('playing');
 timer=setInterval(()=>{pos=Math.min(100,pos+.4);p.querySelector('.in-p-bar i').style.width=pos+'%';},250);}
$('#inPlayer .in-pp').onclick=()=>{const ep=$('#inPlayer').dataset.ep;if(au&&auEp===ep){if(au.paused)au.play().catch(()=>{});else au.pause();return;}
 const b=$(`.in-play[data-play^="${ep}|"]`);if(b)play(b);else{clearInterval(timer);timer=null;$('#inPlayer .in-pp').classList.remove('playing');}};
$('#inPlayer .in-p-x').onclick=()=>{clearInterval(timer);timer=null;if(au)au.pause();$('#inPlayer').classList.remove('on');$$('.in-play').forEach(x=>x.classList.remove('playing'));};
$('#inPlayer .in-p-bar').addEventListener('click',e=>{if(!$('#inPlayer').classList.contains('has-audio'))return;const bar=e.currentTarget;bar.dataset.seek=auEp;seekFrom(bar,e.clientX);});
document.addEventListener('click',e=>{const bar=e.target.closest&&e.target.closest('.in-aud-bar');if(bar)seekFrom(bar,e.clientX);});
document.addEventListener('keydown',e=>{const bar=e.target.closest&&e.target.closest('.in-aud-bar');if(!bar||!au||auEp!==bar.dataset.seek||!au.duration)return;
 if(e.key==='ArrowRight'){au.currentTime=Math.min(au.duration,au.currentTime+10);e.preventDefault();}if(e.key==='ArrowLeft'){au.currentTime=Math.max(0,au.currentTime-10);e.preventDefault();}if(e.key===' '||e.key==='Enter'){au.paused?au.play():au.pause();e.preventDefault();}syncUI();});
new MutationObserver(ms=>{if(!au)return;if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('.in-play,.in-aud-bar')||n.querySelector('.in-play,.in-aud-bar')))))syncUI();}).observe(document.getElementById('inPanel')||document.body,{childList:true,subtree:true});

// ---- wire up ----
window.addEventListener('resize',hind);
const total=Object.values(D).reduce((a,v)=>a+v.length,0);
$('#inSide').insertAdjacentHTML('beforeend',TABS.map(([k,l])=>`<button type="button" role="tab" data-tab="${k}" aria-selected="false">${ico(k)}<span>${l}</span><em>${k==='all'?total:D[k].length}</em></button>`).join(''));

$$('.in-side-nav button').forEach(b=>b.onclick=()=>go(b.dataset.tab,true));
$$('.in-side-nl').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p class="sf-sent">✓ Subscribed.</p>';});
let st;$('#inSearch').addEventListener('input',e=>{clearTimeout(st);st=setTimeout(()=>{q=e.target.value.trim().toLowerCase();render();},120);});
$('#inSearchForm').onsubmit=e=>{e.preventDefault();go(tab,true);};
$$('.in-hero-tags button').forEach(b=>b.onclick=()=>{$('#inSearch').value=b.textContent;q=b.textContent.toLowerCase();go('all',true);});
$$('[data-tab-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(a.dataset.tabLink,true);document.querySelectorAll('.mm-item').forEach(x=>x.classList.remove('open'));}));
$('#inModalClose').onclick=closeModal;$('#inScrim').onclick=closeModal;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
window.addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(D[k])go(k,true);});
(function(){const hd=document.querySelector('header');const f=()=>document.documentElement.style.setProperty('--rbhdr',(hd?Math.round(hd.getBoundingClientRect().height):82)+'px');f();addEventListener('resize',f);})();

// ---- sticky section nav (same pattern as Hire on Demand) ----
(function(){
 const sub=document.createElement('nav');sub.className='rb-secnav';sub.setAttribute('aria-label','On this page');
 sub.innerHTML='<div class="wrap rb-secnav-in"><div class="rb-secnav-links">'+TABS.map(([k,l])=>`<a href="#${k==='all'?'library':k}" data-k="${k}">${k==='all'?'All':l}</a>`).join('')+'</div></div>';
 document.body.appendChild(sub);
 const hdr=document.querySelector('header'),bar=document.querySelector('.in-side'),lib=document.getElementById('library'),wrap=sub.querySelector('.rb-secnav-links');
 const L=[...sub.querySelectorAll('a')];
 const hh=()=>hdr?hdr.getBoundingClientRect().height:82;
 const off=()=>hh()+sub.offsetHeight+16;
 function setOn(k){L.forEach(a=>{const on=a.dataset.k===k;if(on&&!a.classList.contains('active'))wrap.scrollTo({left:rbNavX(wrap,a),behavior:'smooth'});a.classList.toggle('active',on);});}
 function spy(){
  const h=hh();document.documentElement.style.setProperty('--hh',h+'px');
  if(lib) sub.classList.toggle('show',lib.getBoundingClientRect().top<=h+120);
  setOn(tab);return;
  const secs=[...document.querySelectorAll('#inPanel .in-sec[data-sec]')],y=off()+160;let cur='all';
  secs.forEach(s=>{if(s.getBoundingClientRect().top<=y)cur=s.dataset.sec;});
  setOn(cur);
 }
 window.inSubSync=spy;
 L.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.k;
  if(k==='all'&&tab==='all'){
   const t=document.querySelector('#inPanel .in-sec')||lib;
   if(t){window.scrollTo({top:t.getBoundingClientRect().top+scrollY-off(),behavior:'smooth'});return;}
  }
  go(k,true);
 }));
 addEventListener('scroll',()=>requestAnimationFrame(spy),{passive:true});addEventListener('resize',spy);
 setTimeout(spy,60);
})();
const h0=window.__rbHash||location.hash.slice(1); if(D[h0]){const m=document.querySelector('main');if(m)m.classList.add('in-direct');} go(D[h0]?h0:'all',false);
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

