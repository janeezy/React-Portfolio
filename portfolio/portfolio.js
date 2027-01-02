'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const fiverr='https://www.fiverr.com/janeezy1',cal='https://calendly.com/janeezyofficial/30min';
const gigs={auto:'automate-your-business-workflows-and-connect-your-apps-using-apis',fix:'diagnose-and-fix-payment-api-and-webhook-issues',write:'audit-your-saas-onboarding-and-rewrite-confusing-ux-copy',ad:'create-an-ai-product-explainer-or-short-video-ad-for-your-brand'};
const order=(id,label='Hire me on Fiverr')=>`<a href="${fiverr}/${gigs[id]}" class="btn red">${label}</a>`;
const ico=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const link=(url,title)=>`<a class="underline" href="${url}">${title}</a>`;
const trial=(slug,label='Try the demo')=>`<button data-project="${slug}" class="underline">${label}</button>`;
const book='<button data-book class="btn red">Book a call</button>';
$$('[data-fiverr]').forEach(a=>a.href=fiverr);

const drawer=$('#drawer'),viewer=$('#viewer'),panel=$('#panel'),menu=$('.iconMenu');
menu.onclick=()=>{drawer.showModal();menu.setAttribute('aria-expanded','true')};
drawer.addEventListener('close',()=>menu.setAttribute('aria-expanded','false'));
viewer.addEventListener('close',()=>{if(!viewer.open)panel.replaceChildren()});
for(const el of [drawer,viewer])el.onclick=e=>{if(e.target===el){const box=el.getBoundingClientRect();if(e.clientY<box.top||e.clientY>box.bottom||e.clientX<box.left||e.clientX>box.right)el.close()}};
function modal(title,html,style=''){
 if(drawer.open)drawer.close();
 $('#modalName').textContent=title;panel.innerHTML=html;viewer.className='viewer '+style;
 if(!viewer.open)viewer.showModal();viewer.scrollTop=0;viewer.querySelector('[data-close]').focus({preventScroll:true});
}
function call(){
 modal('Book a call with Jane',`<div class="inside"><p>Bring a project, a technical issue or a class enquiry. Choose a time for a 30-minute conversation.</p>${link(cal,'Open Calendly')}</div><iframe title="Jane Duru’s Calendly booking page" class="cal" src="${cal}?embed_domain=${encodeURIComponent(location.hostname)}&amp;embed_type=Inline"></iframe>`);
}
function tabs(id,choices,render,first=choices[0]){
 const el=$(id);
 el.innerHTML=choices.map(t=>`<button type="button" aria-pressed="${t===first}">${t}</button>`).join('');
 el.onclick=e=>{const btn=e.target.closest('button');if(!btn)return;[...el.children].forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));render(btn.textContent);if(el.scrollWidth>el.clientWidth)el.scrollTo({left:el.scrollLeft+btn.getBoundingClientRect().left-el.getBoundingClientRect().left-22,behavior:'smooth'})};
 render(first);
}
const work=[
 ['trace','Payment recovery','Payments','Find the incorrect order ID mapping, fix it and replay the confirmation. Test a duplicate to check the order updates only once.','fix','demo'],
 ['pocket','Pocket Ledger','Web & mobile','Explore a mobile finance prototype. Set a budget or add a saving goal to see how the screens fit together.',null,'phone'],
 ['relay','Relay','Automation','Send a sales enquiry twice. Watch the workflow create one contact and alert the sales team only once.','auto','demo'],
 ['riddle','The Riddle Playground','AI video','Can you beat Big Head in three seconds? I paired the original character voices with real gameplay, timed the reveal and brought all three books into the closing shot.','ad','video','riddle-playground.mp4'],
 ['game','Game Night','AI video','A 30-second ad for The Riddle Playground. The viewer has five seconds to solve a riddle before the answer and the book reveal.','ad','video','game-night.mp4'],
 ['nuit','Nuit 04','AI video','A 12-second fragrance concept ad built around warm light, product detail and a three-line script.','ad','video','show_nuit.mp4'],
 ['play','First-time player experience','Writing & design','Try the before-and-after onboarding flow for The Riddle Playground and see what changes in the first few seconds.','write','demo'],
 ['inbox','Inbox Pilot','Automation','Classify a support ticket, check the suggested route and decide when a human should intervene.','auto','demo'],
 ['orders','Order Check','Payments','Compare payments and order records, flag duplicates and export the exceptions for review.','fix','demo'],
 ['daybreak','Daybreak','Web & mobile','Book a sample studio session, pick a time and manage a visit in this mobile prototype.',null,'phone'],
 ['form-field','Form & Field','Web & mobile','Test a mobile furniture shop. Browse a collection, choose a piece and change the bag before checkout.',null,'phone'],
 ['lume','Lume','Web & mobile','Explore a restaurant website and try the reservation flow. No real booking is made.',null,'demo'],
 ['zesto','Zesto','Web & mobile','Mix a six-pack and explore a custom order flow in this interactive shop sample.',null,'demo'],
 ['sales','From call to follow-up','Sales & support','Work through a sales discovery conversation and turn the details into a follow-up plan.',null,'desk'],
 ['support','Customer help centre','Sales & support','Find the next step for a customer who cannot accept an invitation to their team.','write','desk'],
 ['help','Where’s my order?','Writing & design','A customer guide and a support team checklist for a payment that did not produce an order.','write','demo','show_orbit.webp'],
 ['queue','Queuekit','AI video','A short product explainer showing how a support team can assign a checkout issue and track the fix.','ad','video','show_queue.mp4'],
 ['pace','Pace','AI video','A 12-second concept reel for an ecommerce launch, with a vertical cut for social feeds.','ad','video','show_pace.mp4'],
 ['story','Relay in 24 seconds','AI video','Watch the workflow turn an enquiry into a single sales alert.','ad','video','demos_media_relay.mp4'],
 ['store','Pocket Ledger launch','Writing & design','An app store screenshot sequence for the finance prototype, from available spending to saving goals.',null,'gallery',['store1','store2','store3']],
 ['carousel','The follow-up gap','Writing & design','A seven-slide carousel for sales teams about what happens between a new lead and a first response.',null,'gallery',Array.from({length:7},(_,i)=>'slide'+(i+1))],
 ['moss','Moss 02','Writing & design','A skincare concept campaign, from launch creative to product details.',null,'gallery',['moss-0','moss-1','moss-2']],
 ['lumeDesign','Lume social campaign','Writing & design','A three-post restaurant campaign designed to bring diners from the menu to the booking screen.',null,'gallery',['lume-0','lume-1','lume-2']]
];
const projects=Object.fromEntries(work.map(p=>[p[0],p]));
const more=$('#showMore'),workgrid=$('#workgrid');
function art([slug,title,group,body,gig,kind,file]){
 const special={riddle:'riddle',game:'game-night',nuit:'show_nuit-0',pace:'show_pace-0',story:'demos_media_relay-cover',queue:'show_saas',sales:'mobile_sales_cover',support:'mobile_support_cover',help:'show_help'};
 const name=kind==='gallery'?'show_'+file[0]:special[slug]||'demos_media_'+slug+'-cover';
 let visual=kind==='phone'?[1,2].map(n=>`<img loading="lazy" src="assets/mobile_screens_${slug}-${n}.jpg" alt="">`).join(''):`<img loading="lazy" src="assets/${name}.webp" alt="">`;
 return `<button class="project" data-project="${slug}"><span class="art ${kind} ${slug}">${visual}${kind==='video'?'<span class="circle">'+ico('play')+'</span>':''}</span><h3>${title}</h3><p>${group} &nbsp; / &nbsp; ${{phone:'Mobile prototype',desk:'Interactive sample',demo:'Interactive demo',gallery:'Design sample',video:'Watch sample'}[kind]}</p></button>`;
}
let currentWork,shown,filterName;
const highlights=['pocket','riddle','daybreak','inbox','zesto','nuit'].map(id=>projects[id]);
function drawWork(group){
 if(group){workSelect.value=group;filterName=group;currentWork=group==='Featured'?highlights:group==='All work'?[...highlights,...work.filter(item=>!highlights.includes(item))]:work.filter(w=>w[2]===group);shown=6;}
 workgrid.innerHTML=currentWork.slice(0,shown).map(art).join('');
 more.hidden=filterName!=='Featured'&&currentWork.length<=6;
 more.textContent=filterName==='Featured'?'Browse all work':shown>=currentWork.length?'Show fewer projects':'Show more projects';
}
const groups=['Featured','Automation','Payments','Web & mobile','AI video','Writing & design','Sales & support','All work'];
const workSelect=$('#workSelect');
groups.forEach(name=>workSelect.add(new Option(name,name)));
tabs('#filters',groups,drawWork);
workSelect.onchange=()=>$('#filters').children[workSelect.selectedIndex].click();
more.onclick=()=>{if(filterName==='Featured'){$('#filters').lastElementChild.click();shown=12;drawWork();$('#work').scrollIntoView();return}if(shown>=currentWork.length){shown=6;$('#work').scrollIntoView()}else shown+=6;drawWork()};
function openProject(slug){
 const [id,title,group,desc,gig,kind,file]=projects[slug];let media='';
 const cta=gig?order(gig,{auto:'Automate my workflow',fix:'Fix my integration',write:'Improve my UX copy',ad:'Create my video'}[gig]+' on Fiverr'):'<button data-book class="btn red">Discuss a similar project</button>';
 const moreAction=slug==='riddle'?link('https://theriddleplaygound.com/easy-play','Play this round'):slug==='game'?link('https://theriddleplaygound.com/play','Play the game'):slug==='relay'?trial('story','Watch walkthrough'):slug==='story'?trial('relay'):slug==='store'?trial('pocket','Try the prototype'):slug==='lumeDesign'?trial('lume','Try booking'):slug==='help'?trial('trace','Try recovery'):'';
 if(kind==='video')media=`<div class="stage"><video controls autoplay playsinline class="${['pace','nuit'].includes(id)?'vertical':''}" src="studio/${file}"></video></div>`;
 else if(kind==='gallery')media=`<div class="gallery">${file.map((name,i)=>`<img src="assets/show_${name}.webp" alt="${title} sample ${i+1}">`).join('')}</div><div class="galleryNav"><button class="underline">Previous</button><span></span><button class="underline">Next</button></div>`;
 else media=`<iframe title="${title} sample" class="demo" src="samples/${id}${['phone','desk'].includes(kind)?'/index.html?embed=1':'.html'}"></iframe>`;
 modal(title+' · '+({phone:'Prototype',desk:'Work sample',demo:'Demo',video:'Video',gallery:'Design sample'}[kind]),media+`<div class="inside"><p>${desc}</p><div class="actions">${cta}${moreAction}</div></div>`,kind==='phone'?'mobile':'');
 if(kind==='gallery'){
  const rail=$('.gallery'),[prev,next]=$$('.galleryNav button');function update(){const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;const n=Math.round(rail.scrollLeft/step)+1;prev.disabled=rail.scrollLeft<4;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-5;$('.galleryNav span').textContent=(innerWidth<=760?n:n+'–'+Math.min(n+1,file.length))+' of '+file.length;[prev,next].forEach((btn,i)=>btn.onclick=()=>rail.scrollBy({left:step*(i?1:-1),behavior:'smooth'}))}
  rail.onscroll=update;update();
 }
}
function reel(){
 const tall=matchMedia('(max-width:760px) and (orientation:portrait)').matches;
 const render=portrait=>{
  const label=portrait?'Watch widescreen':'Watch vertical';
  const video=portrait?'showreel-mobile':'showreel';
  modal('Jane Duru · Showreel',`<video controls playsinline autoplay preload="metadata" aria-label="36-second portfolio reel with music and on-screen text" src="studio/${video}.mp4"></video><div class="reelFooter"><a class="btn red" href="${fiverr}">Hire me on Fiverr</a><button class="underline" id="cut">${label}</button><a class="underline" id="tryDemo" href="#demos">Try a demo</a></div>`, 'reelViewer '+(portrait?'tallCut':'wideCut'));
  $('#cut').onclick=()=>{const v=$('#panel video'),time=v.ended?0:v.currentTime,paused=v.paused&&!v.ended;render(!portrait);const next=$('#panel video');next.currentTime=time;if(paused)next.pause()};
  $('#tryDemo').onclick=()=>viewer.close();
  const v=$('#panel video');
  v.onended=()=>{viewer.classList.add('finished');$('#tryDemo')?.focus({preventScroll:true})};v.onplay=()=>viewer.classList.remove('finished')
 };render(tall);
}
const offers=[
 ['Workflow automation & AI assistants','A lead arrives twice. A support ticket waits for an owner. I connect your forms, CRM and help desk, then add checks for duplicates, missing data and failed handoffs.','relay','auto','APIs, webhooks, CRM integrations and AI-assisted routing','automation'],
 ['Payments, APIs & technical support','I trace payment failures from the customer report to the API response, isolate the issue and document how to recover and verify the order.','trace','fix','Payment integrations, debugging, QA and incident response','support'],
 ['Websites, dashboards & mobile apps','I turn a customer journey into a working product, from the first mobile screen to the integrations, error states and tests behind it.','pocket',null,'React, React Native, Expo, TypeScript, JavaScript and Tailwind','frontend'],
 ['UI/UX, templates & launch graphics','I design the screens your customers use and the material that brings them there. That includes website templates, app store screenshots, carousels and campaign graphics.','store',null,'Prototypes, mobile UI, social templates and brand campaigns'],
 ['Technical writing & UX copy','I rewrite confusing onboarding screens and create API guides, help articles and operating procedures that show readers what to do next.','play','write','Onboarding audits, knowledge bases and developer guides','writing'],
 ['AI video, ads & product explainers','I script, storyboard and edit AI-assisted adverts, demos and short films, with cuts for social, websites and product launches.','riddle','ad','Creative direction, video editing, storyboards and launch reels','creative'],
 ['Sales, customer experience & retention','I help teams qualify prospects, follow up after demos, onboard new customers and respond when an account is at risk.','sales',null,'Discovery, account management, enablement and coaching','commercial']
];
$('#offers').innerHTML=offers.map(([name,body,sample,gig,tags,cv],i)=>`<details name="offer" ${i===0?'open':''}><summary>${name}${ico('plus')}</summary><div><p>${body}</p><small>${tags}</small><div class="actions">${gig?order(gig):book}${trial(sample,'View sample')}${cv?link('/cv-jane-'+cv+'.pdf','View CV'):''}</div></div></details>`).join('');
const classes=[
 ['AI filmmaking masterclass','€500 · Eight weeks','Work with me privately on a three to five minute film. We’ll develop your story, plan shots, create consistent characters and edit the final scenes in 16 live sessions of 90 minutes each.'],
 ['Private AI lesson','€120 · 60 minutes','Choose one challenge, from improving a prompt to getting a consistent look across scenes. We’ll work on your example together.'],
 ['Team AI workshop','Custom quote','A typical workshop runs two hours for up to eight people. We’ll use a real team workflow and leave you with a guide your team can use afterwards.'],
 ['Technical & product consulting','€150 · 60 minutes','Bring your integration, product plan or manual process. I’ll help you compare options and send written priorities after the session.']
];
$('#classes').innerHTML=classes.map(([name,terms,body],i)=>`<details name="class" ${i===0?'open':''}><summary><span>${name}<small>${terms}</small></span>${ico('plus')}</summary><div><p>${body}</p><div class="actions"><button class="underline" data-enquire="${i}">Enquire about this session</button></div></div></details>`).join('');


const shows=[
 ['Janeezy','iamjaneezy','janeezy','Short films and conversations about what AI is changing at work and at home.',
 [['taP9iIspz5s','Why would you pay me €750 if we use the same AI?'],['8JHkNUFcQb0','The Better Me · My girlfriend gave my AI clone a key to our home'],['H_MQxokbUhA','Did You Mean It? · Short film'],['bIg0W6e88-w','AI won’t resign. Who becomes less necessary?'],['FuhiG20k8Qc','Is it cheating if my girlfriend prefers my AI clone?']]],
 ['The Riddle Playground','theriddleplayground','riddle','Play along with Big Head and Side Eye in animated riddles and short mysteries.',[['4zcoBFmOnO8','Which box has the key?'],['Q7Mf-zbcKLI','Can you save Christmas in 29 minutes?'],['1joMPWJYu4k','The safe lied once. Can you crack the three-digit code?']]],
 ['I Affirm It Now','iaffirmitnow','affirm','Original affirmation songs for mornings when you need to hear a different story about yourself.',[['pwBymc31M-0','2027 is my year, my time'],['XI_roUYFKIo','I will never be broke again'],['miBDm8-smqY','I am done surviving']]]
];
const posterIDs=new Set(shows.flatMap(s=>s[4].map(v=>v[0])));
const safeTitle=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll(String.fromCharCode(34),'&quot;');
function displayChannel(name){
 const [title,handle,pic,body,videos]=shows.find(s=>s[0]===name),url='https://www.youtube.com/@'+handle;
 $('#program').innerHTML=`<button data-yt="${videos[0][0]}" class="videoCover" aria-label="Watch ${safeTitle(videos[0][1])}"><img loading="lazy" src="${posterIDs.has(videos[0][0])?'studio/'+videos[0][0]+'-wide.jpg':'https://i.ytimg.com/vi/'+videos[0][0]+'/hqdefault.jpg'}" alt=""><span class="circle">${ico('play')}</span></button><div><div class="channelTitle"><img src="studio/${pic}.webp" loading="lazy" alt=""><h3>${title}</h3></div><p>${body}</p><div class="actions"><a href="${url}?sub_confirmation=1" class="btn red">Subscribe on YouTube</a>${link(url+'/videos','Latest videos')}</div>${videos.map(([id,text])=>`<button class="videoLink" data-yt="${id}">${ico('play')}${safeTitle(text)}</button>`).join('')}</div>`;
}
tabs('#channels',shows.map(s=>s[0]),displayChannel);
function playYouTube(id){
 const title=shows.flatMap(s=>s[4]).find(v=>v[0]===id)[1];
 modal(title,`<iframe class="tube" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&amp;rel=0" title="${safeTitle(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><div class="inside">${link('https://www.youtube.com/watch?v='+id,'Watch on YouTube')}${book}</div>`);
}
const gum='https://iamjaneezystore.gumroad.com/l/';

const riddles='https://theriddleplaygound.com/books#buy-series';
const catalogue=[
 ['Nobody Pays You for Working Hard Anymore','new-book.jpg','https://www.amazon.com/dp/B0HJDL4R17'],
 ['Quiet the Noise','quiet-the-noise.webp','https://a.co/d/0cxUSUnC',gum+'vieeyb'],
 ['Selective Empathy','book-selective-empathy.webp','https://a.co/d/03ilrJ8u',gum+'ikgpou'],
 ['The Riddle Playground · Series 1','series-1.webp','https://www.amazon.com/dp/B0HG3LH41V',riddles+'1'],
 ['The Riddle Playground · Series 2','series-2.webp','https://www.amazon.com/dp/B0HGDSNHR4',riddles+'2'],
 ['The Riddle Playground · Game Night','series-3.webp','https://www.amazon.com/s?i=stripbooks&amp;k=The+Riddle+Playground+Game+Night+Edition+Storytimes+Day+paperback',riddles+'3'],
 ['Reset','reset-book.jpg',null,gum+'qpdnta'],
 ['50 AI Prompts to Make Money','book-ai-prompts.webp',null,gum+'iskap']
];
$('#books').innerHTML=catalogue.map(([title,img,amazon,digital],i)=>{
  const action=i===0?'Buy on Amazon':amazon?.includes('/s?')?'Search Amazon':'Amazon paperback';
  return `<article><a class="cover ${i===0?'spread':''}" href="${amazon&&!amazon.includes('/s?')?amazon:digital}"><img loading="lazy" src="books/${img}" alt="${title}"></a><h3>${title}</h3><div class="actions">${amazon?'<a class="underline amazon" href="'+amazon+'">'+action+'</a>':''}${digital?link(digital,'Digital edition'):''}</div></article>`;
}).join('');
const x='https://x.com/iamjaneezy/status/',threads='https://www.threads.com/@iam_janeezy/post/',sub='https://janeezyofficial.substack.com/p/';
const posts=[
 ['Substack','AI won’t resign. Who becomes less necessary?',sub+'ai-wont-resign-who-becomes-less-necessary','27 Dec 2026'],
 ['Substack','We were promised a better life. Why are we all so exhausted?',sub+'we-were-promised-a-better-life-why','24 Dec 2026'],
 ['Substack','What happens when AI no longer needs us to manage it?',sub+'what-happens-when-ai-no-longer-needs','23 Dec 2026'],
 ['Substack','Everyone wants to replace workers. Who will buy the products?',sub+'everyone-wants-to-replace-workers','19 Dec 2026'],
 ['X','Who pays for the AI coding loop?',x+'2128420606093697471','75K views on 9 Dec 2026'],
 ['Threads','The economics of replacing people with AI',threads+'DgnAFe2CCqf','17.9K views on 9 Dec 2026'],
 ['X','Is our value measured by what we earn?',x+'2129426302058820065'],
 ['Threads','When extraordinary effort becomes expected',threads+'Dgl4X7YCJDJ'],
 ['X','What kind of world are we leaving behind?',x+'2125906311065841907']
];
tabs('#socialFilters',['Substack','X','Threads'],name=>{
 const more=$('.latest>.underline');
 const feeds={Substack:['All articles on Substack','https://janeezyofficial.substack.com/archive'],X:['Follow me on X','https://x.com/iamjaneezy'],Threads:['Follow me on Threads','https://www.threads.com/@iam_janeezy']};
 [more.textContent,more.href]=feeds[name];
 $('#posts').innerHTML=posts.filter(([p])=>p===name).map(([platform,title,url,stat])=>`<a href="${url}"><span class="kicker">${stat||platform}</span>${title}</a>`).join('');
});
document.addEventListener('click',event=>{
 const target=event.target.closest('button,a');if(!target)return;
 const data=target.dataset;
 if('close' in data)target.closest('dialog').close();
 else if('reel' in data)reel();
 else if('book' in data)call();
 else if('enquire' in data)openClass(Number(data.enquire));

 else if(data.project)openProject(data.project);
 else if(data.yt)playYouTube(data.yt);
 else if(target.closest('#drawer')&&target.matches('a'))drawer.close();
});
new MutationObserver(linkOut).observe(document.body,{childList:true,subtree:true});
function linkOut(){$$('a[href^="https"]:not([target])').forEach(el=>{el.target='_blank';el.rel='noopener noreferrer'})}linkOut();

const cases={
 Payments:{
  title:'Your customer paid.<br>Where’s the order<span>?</span>',
  text:'Your store still says “pending”. I trace the payment and update the order without charging the customer again.',
  project:'trace',gig:'fix',label:'Fix my checkout',sample:'Trace the event',
  name:'Order #1048',first:'Fix & replay',second:'Test a duplicate',
  feedback:['The store checked the wrong field for the order ID. Fix it and replay the confirmation.','The store marked the order paid. Replay the same event to see how I prevent a duplicate.','Duplicate ignored. The event ID matched the first delivery. One charge, one order update.'],
  rows:s=>[
   ['Payment received','€184.00 · Card payment','Paid','ok'],
   ['Payment event',s? 'Order ID matched': 'Order ID not found',s?'Matched':'Failed',s?'ok':'fail'],
   ['Order #1048',s?'One paid update':'Awaiting confirmation',s?'Paid':'Pending',s?'ok':'wait']
  ]
 },
 Automation:{
  title:'Two submissions.<br>One sales lead<span>.</span>',
  text:'A prospect clicks twice. I connect your form to your CRM and make sure your sales team gets one alert, with the right details to follow up.',
  project:'relay',gig:'auto',label:'Automate my workflow',sample:'Explore Relay',
  name:'Lead EV-104',first:'Send enquiry',second:'Send it twice',
  feedback:['Maya wants a product demo. Send her enquiry to create a contact and alert the sales team.','One contact and one sales alert. Try submitting Maya’s enquiry again.','The event ID is already on file. The duplicate was skipped and the team received just one alert.'],
  rows:s=>[
   ['Website enquiry','Maya at Leaf Studio',s===2?'Repeated':s?'Sent':'Ready',s===2?'wait':'ok'],
   ['CRM contact',s?'Maya Okafor · CRM-601':'Check for duplicates',s?'Saved':'Waiting',s?'ok':'wait'],
   ['Sales alert',s?'Book a product demo':'No message sent',s?'Sent':'Waiting',s?'ok':'wait']
  ]
 },
 Support:{
  title:'Two issues.<br>Who takes the ticket<span>?</span>',
  text:'I build support workflows that spot mixed requests and let your team decide who takes the lead.',
  project:'inbox',gig:'auto',label:'Connect my help desk',sample:'Try Inbox Pilot',
  name:'Support inbox',first:'Review ticket',second:'Assign to billing',
  feedback:['“Please refund a duplicate charge. I also need help with my password reset.”','This ticket needs a person. Choose billing as the lead team and include the login issue in the handoff.','Billing owns the ticket. The password reset request is in the handoff notes. Open Inbox Pilot to try another route.'],
  rows:s=>[
   ['Incoming message','One customer · Two issues','Received','ok'],
   ['Suggested route',s?'Billing and account access':'Scan for mixed requests',s?'Mixed':'Waiting',s?'fail':'wait'],
   ['Ticket owner',s===2?'Billing · Login issue noted':s?'Needs your approval':'Unassigned',s===2?'Assigned':'Pending',s===2?'ok':'wait']
  ]
 }
};
const sim=$('#sim'),run=$('#recover'),feedback=$('#feedback'),reset=$('#reset');
let scenario,step=0;
function drawCase(){
 const data=cases[scenario];
 $('#caseName').textContent=data.name;
 $('#steps').innerHTML=data.rows(step).map(([title,detail,status,type])=>`<div class="simRow ${type}"><span class="indicator">${type==='ok'?ico('tick'):type==='wait'?'·':'!'}</span><div><b>${title}</b><small>${detail}</small></div><strong>${status}</strong></div>`).join('');
 feedback.textContent=data.feedback[step];
 run.textContent=step===0?data.first:step===1?data.second:'Try full demo';
 reset.disabled=step===0;
 sim.dataset.step=step;
}
tabs('#scenes',Object.keys(cases),choice=>{
 scenario=choice;step=0;const data=cases[choice];
 $('#caseTitle').innerHTML=data.title;
 $('#caseText').textContent=data.text;
 $('#caseHire').innerHTML=order(data.gig,data.label+' on Fiverr')+trial(data.project,data.sample);
 drawCase();
});
run.onclick=()=>{if(step===2){openProject(cases[scenario].project);return}step++;drawCase()};
reset.onclick=()=>{step=0;drawCase();run.focus({preventScroll:true})};

const header=$('header'),navLinks=$$('nav a');
function track(){header.classList.toggle('scrolled',window.scrollY>24);const active=navLinks.filter(a=>$(a.hash).getBoundingClientRect().top<=120).pop();navLinks.forEach(a=>a.classList.toggle('active',a===active))}
window.addEventListener('scroll',track,{passive:true});track();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduced.matches){
 const show=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('inview');show.unobserve(e.target)}}),{threshold:.04});
 $$('.titleRow,.split>div:not(.sticky),.productGrid,.writingGrid').forEach(n=>show.observe(n))
}
{
 const hero=$('.hero'),clock=$('#clock'),cvs=$('#city'),ctx=cvs.getContext('2d'),control=$('#pauseMotion');
 const formatted=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',hour:'2-digit',minute:'2-digit'});const tick=()=>clock.textContent=formatted.format(new Date());tick();setInterval(tick,20000);
 let paused=reduced.matches,visible=true,start=0,last=0,raf;
 let seed=9427;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const colors=['241,112,52','240,188,128','255,227,172','92,164,203','252,77,38'];
 const lights=Array.from({length:87},(_,i)=>({x:rand(),y:.14+rand()*.64,r:2+Math.pow(rand(),3)*18,c:colors[Math.floor(rand()*5)],a:.13+rand()*.35,v:.12+rand()*.55,move:i%4===0}));
 function resize(){cvs.height=490;cvs.width=Math.round(490*cvs.clientWidth/Math.max(1,cvs.clientHeight));draw()}
 function draw(){let w=cvs.width,h=cvs.height;ctx.clearRect(0,0,w,h);for(const l of lights){
  const pos=l.x+(l.move?start*l.v*.057:.011*Math.cos(start*.12+l.x));let x=(pos%1)*w,y=(l.move?.51+l.y*.29:l.y)*h+2*Math.sin(l.v*start),r=l.move?l.r*.65:l.r;
  const g=ctx.createRadialGradient(x,y,0,x,y,r*1.6);let v=l.a*(.78+.22*Math.sin(start*l.v*2+l.y*33));const rgba=f=>'rgba('+l.c+','+v*f+')';g.addColorStop(0,rgba(1));g.addColorStop(.42,rgba(.62));g.addColorStop(.63,rgba(.12));g.addColorStop(1,rgba(0));ctx.fillStyle=g;ctx.fillRect(x-2*r,y-2*r,r*4,r*4)
 }}
 function loop(t){if(paused||!visible||document.hidden)return;if(t-last>40){start+=Math.min(.07,(t-last)/1000);last=t;draw()}raf=requestAnimationFrame(loop)}
 function play(){cancelAnimationFrame(raf);hero.classList.toggle('paused',paused);control.setAttribute('aria-label',(paused?'Play':'Pause')+' background motion');control.innerHTML=ico(paused?'play':'pause');if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(loop)}
 control.onclick=()=>{paused=!paused;play()};new ResizeObserver(resize).observe(cvs);new IntersectionObserver(es=>{visible=es[0].isIntersecting;play()}).observe(hero);document.addEventListener('visibilitychange',play);resize();play()
}

