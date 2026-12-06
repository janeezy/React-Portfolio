import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Code2, FileText, Workflow, Video, BriefcaseBusiness } from 'lucide-react';
import './EvidenceStudio.css';

const linkedIn='https://www.linkedin.com/in/janeezy';
const calendar='https://calendly.com/janeezyofficial/30min';
const github='https://github.com/janeezy';
const contact='mailto:janeezyofficial@gmail.com';
const cases=[
 {id:'automation',metric:'45 live',metricLabel:'automations, within 60+ initiatives',title:'Support operations & automation',kind:'Professional experience · anonymised',body:'Owned a support automation pipeline spanning intake, classification, engineering handoffs, customer communication and operational reporting. Designed governance and workflow rules to make support more consistent.',outcome:'Production-ready workflows spanning classification, escalations, release notifications, reporting and AI-assisted triage; 45 live and additional initiatives in development or planned.',skills:'Jira Service Management · Rovo · Confluence · integrations'},
 {id:'payments',metric:'End-to-end',metricLabel:'technical investigation & resolution',title:'Payments & technical investigation',kind:'Professional experience · anonymised',body:'Investigated payment, refund and API issues, collaborated with engineering, and contributed to fixes and improvements in settlement reporting.',outcome:'Investigated checkout, webhooks and refunds; contributed to reporting fixes, query improvements and clearer customer communications.',skills:'API troubleshooting · React · TypeScript · incident management'},
 {id:'frontend',metric:'Web + mobile',metricLabel:'iOS and Android product delivery',title:'Web & mobile product delivery',kind:'Independent products & prior engineering',body:'Built responsive dashboards, secure login flows and reusable interfaces. Co-founded Zemio Labs and shipped a consumer app on iOS and Android.',outcome:'Shipped products, integrated APIs, tested interfaces and iterated on real user feedback.',skills:'React · Next.js · Expo · React Native · Tailwind · testing'},
 {id:'writing',metric:'15+ resources',metricLabel:'technical documentation and guides',title:'Documentation & enablement',kind:'Professional experience · anonymised',body:'Authored knowledge-base guides, engineering process documentation, incident communication templates and customer education material.',outcome:'Created knowledge-base and engineering guides, FAQs, governance documentation and 20+ incident and maintenance communication templates.',skills:'Technical writing · UX writing · SOPs · incident communications'},
 {id:'commercial',metric:'7+ years',metricLabel:'financial services and client leadership',title:'Commercial & client leadership',kind:'Prior financial services experience',body:'Managed client relationships, consultative sales, retention, team coaching and digital asset education. Worked across acquisition, onboarding and account expansion.',outcome:'A commercial perspective on technical delivery, adoption and customer success.',skills:'B2B sales · account management · fintech · client enablement'},
 {id:'creative',metric:'3 channels',metricLabel:'independent public creative brands',title:'Digital media & content',kind:'Independent creative work',body:'Develop original stories, educational content, published books, music videos and short-form productions across independent channels.',outcome:'Public creative portfolio spanning film, animation, editing, copy and visual storytelling.',skills:'Storyboarding · editing · motion · content strategy'}
];
const scenarios=[
 {id:'checkout',name:'Checkout error',priority:'High',category:'Payments',team:'Payments engineering',message:'Acknowledge the issue and request a test transaction reference.'},
 {id:'webhook',name:'Webhook delivery issue',priority:'Medium',category:'Integrations',team:'Integration engineering',message:'Confirm endpoint availability and request a redacted delivery log.'},
 {id:'guide',name:'How do I enable a feature?',priority:'Normal',category:'Product guidance',team:'Customer enablement',message:'Send the relevant help guide and confirm the next step.'}
];
const records=[
 {id:'DEMO-101',name:'Checkout error',type:'Payments',state:'Open'},
 {id:'DEMO-102',name:'Webhook delivery',type:'Integrations',state:'Investigating'},
 {id:'DEMO-103',name:'Account setup',type:'Product guidance',state:'Resolved'},
 {id:'DEMO-104',name:'Refund status',type:'Payments',state:'Resolved'}
];
const steps=['Receive request','Classify & prioritise','Route to owner','Prepare response'];
function Out({href,children,className='textLink'}){return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true"/></a>}

function AutomationDemo(){
 const [choice,setChoice]=useState('checkout');
 const [stage,setStage]=useState(-1);
 const reduced=useReducedMotion();
 const selected=scenarios.find(x=>x.id===choice);
 useEffect(()=>{if(stage<0||stage>=4)return;const timer=window.setTimeout(()=>setStage(s=>s+1),reduced?30:470);return()=>window.clearTimeout(timer)},[stage,reduced]);
 const busy=stage>=0&&stage<4;
 return <article className="evDemo evAutomation">
  <span className="kicker"><Workflow size={16}/> Interactive automation lab</span><h3>From request to resolution-ready.</h3>
  <p>Choose a fictional incoming request and watch an illustrative support workflow classify, route and prepare a response.</p>
  <label htmlFor="evScenario">Incoming request</label><select id="evScenario" value={choice} disabled={busy} onChange={e=>{setChoice(e.target.value);setStage(-1)}}>{scenarios.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
  <ol className="evSteps">{steps.map((step,i)=><li className={stage>i?'done':stage===i?'active':''} key={step}><span>{stage>i?<CheckCircle size={16}/>:i+1}</span>{step}</li>)}</ol>
  <button className="pill dark" onClick={()=>setStage(0)} disabled={busy}>{busy?'Running…':stage===4?'Run again':'Run workflow'}</button>
  <div className="evResult" aria-live="polite">{stage===4?<><strong>{selected.priority} · {selected.category}</strong><span>Assigned to: {selected.team}</span><span>{selected.message}</span></>:<span>{busy?'Processing fictional request…':'The workflow result will appear here.'}</span>}</div>
  <small>Independent simulation. No live integrations, AI calls or customer data.</small>
 </article>
}
function FrontendDemo(){
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('All');
 const shown=records.filter(r=>(filter==='All'||r.state===filter)&&[r.name,r.id,r.type].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 return <article className="evDemo evFrontend">
 <span className="kicker"><Code2 size={16}/> Interactive frontend lab</span><h3>A dashboard you can actually use.</h3><p>Responsive component design, live search, status filtering and accessible interface states.</p>
 <div className="evDash"><div className="evDashTop"><strong>Support workspace</strong><span>DEMO DATA</span></div>
 <div className="evDashStats"><div><b>{records.length}</b>Requests</div><div><b>{records.filter(r=>r.state==='Resolved').length}</b>Resolved</div><div><b>{records.filter(r=>r.state!=='Resolved').length}</b>Active</div></div>
 <label htmlFor="evSearch">Search tickets</label><input id="evSearch" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search title, ID or category"/>
 <label htmlFor="evFilter">Status</label><select id="evFilter" value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Open','Investigating','Resolved'].map(x=><option key={x}>{x}</option>)}</select>
 <div aria-live="polite" className="evList">{shown.length?shown.map(r=><div key={r.id}><span><strong>{r.name}</strong><small>{r.id} · {r.type}</small></span><span className={'evStatus '+r.state.toLowerCase()}>{r.state}</span></div>):<p>No matching tickets. Try another search or status.</p>}</div></div>
 <small>Original portfolio prototype · fictional dataset · no backend connection.</small>
 </article>
}
export default function EvidenceStudio(){
 const reduce=useReducedMotion();
 const [view,setView]=useState('all');
 const visible=view==='all'?cases:cases.filter(c=>c.id===view);
 useEffect(()=>{const selectFromHash=()=>{const match=window.location.hash.match(/^#sample-(.+)$/);if(match&&cases.some(c=>c.id===match[1])){setView('all');window.setTimeout(()=>document.getElementById('sample-'+match[1])?.scrollIntoView({block:'start'}),60)}};selectFromHash();window.addEventListener('hashchange',selectFromHash);return()=>window.removeEventListener('hashchange',selectFromHash)},[]);
 const reveal=reduce?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.12},transition:{duration:.45}};
 return <>
 <section className="section evSection" id="evidence">
 <header><div><small>02 / Proof of work</small><h2>Don't just take my word for it.</h2></div><p>Explore professional experience, interactive prototypes and public work. Client identities and confidential details are deliberately withheld.</p></header>
 <div className="evTabs" aria-label="Filter work samples">{[['all','All work'],['automation','Automation'],['frontend','Engineering'],['payments','Payments'],['writing','Writing'],['commercial','Commercial'],['creative','Creative']].map(([id,label])=><button key={id} type="button" aria-pressed={view===id} onClick={()=>setView(id)}>{label}</button>)}</div><div className="evCaseGrid">{visible.map(c=><motion.article id={'sample-'+c.id} key={c.id} {...reveal} className={'evCase evCase'+cases.indexOf(c)}><span className="kicker">{c.kind}</span><div className="evMetric">{c.metric}<small>{c.metricLabel}</small></div><h3>{c.title}</h3><p>{c.body}</p><details><summary>Outcome &amp; capabilities</summary><p>{c.outcome}</p><small>{c.skills}</small></details></motion.article>)}</div>
 <div className="evLabHead"><span className="kicker">Hands-on studio · independent demonstrations</span><h3>Try the work yourself.</h3></div>
 <div className="evLabGrid"><AutomationDemo/><FrontendDemo/></div>
 <div className="evSampleGrid">
 <article className="evDemo evDoc"><span className="kicker"><FileText size={16}/> Technical writing sample</span><h3>Troubleshooting a webhook.</h3><p>Original, illustrative knowledge-base article written for a fictional payment platform.</p><details><summary>Read the sample guide</summary><div className="evGuide"><h4>Webhook not arriving? Start here.</h4><ol><li>Confirm that the endpoint URL is correct and accessible over HTTPS.</li><li>Inspect the delivery attempt, response status and timestamp. Never paste secrets into a ticket.</li><li>Verify the configured signature using the provider's documented method.</li><li>Return a successful response promptly, then process the event asynchronously where supported.</li><li>Make event handling idempotent and test retries in a sandbox.</li></ol><h4>When to escalate</h4><p>Share a redacted event ID, timestamp, expected behaviour and actual result. Include the environment and reproduction steps, not credentials or payment details.</p></div></details><div className="evDocList"><details><summary>Sample: Incident status update</summary><div className="evGuide"><h4>Investigating intermittent payment errors</h4><p>We are investigating reports of intermittent payment failures. Some transactions may require a retry after the underlying issue is resolved. Our engineering team is assessing the affected service; please avoid repeated submissions if the payment status is uncertain.</p><h4>Next update</h4><p>We will share confirmed progress and any recommended customer action in the next update. This is a fictional communication sample.</p></div></details><details><summary>Sample: API integration checklist</summary><div className="evGuide"><ol><li>Confirm environment, credentials and expected permissions.</li><li>Test the smallest valid request in a sandbox.</li><li>Record response codes, request identifiers and expected results without including secrets.</li><li>Validate error handling, retries, duplicate prevention and webhook delivery.</li><li>Agree production rollout checks and a rollback plan.</li></ol></div></details></div><Out href={linkedIn}>Explore public articles and recommendations</Out></article>
 <article className="evDemo evMotion"><span className="kicker"><Video size={16}/> Motion design sample</span><h3>Make the message move.</h3><div className="evMotionFrame" aria-label="Animated original typography sample"><div className="evMotionOrb" aria-hidden="true"/><strong>IDEA<span>IN MOTION.</span></strong><span className="evMotionLabel">JD / CREATIVE STUDIO</span></div><p>Portfolio concept studies in animated typography and workflow communication. These newly created demonstrations are separate from commissioned or previously published client work.</p><div className="evGifGrid"><figure><img src="/motion-workflow.gif" alt="Animated workflow progress across four milestones" loading="lazy"/><figcaption>Workflow animation · GIF</figcaption><a href="/motion-workflow.gif" download>Download GIF <ArrowUpRight size={13}/></a></figure><figure><img src="/motion-idea.gif" alt="Animated typography and moving geometric shapes" loading="lazy"/><figcaption>Kinetic typography · GIF</figcaption><a href="/motion-idea.gif" download>Download GIF <ArrowUpRight size={13}/></a></figure></div><a className="pill" href="#youtube">See my published creative work ↓</a></article>
 </div>
 <div className="evNote"><strong>Confidentiality &amp; accuracy.</strong> Career metrics are from my professional activity records as of December 2026; 45 live automations are distinct from the broader 60+ initiatives. Client names, proprietary workflows, internal records and code are withheld. Demonstrations use fictional data.</div>
 </section>
 <section className="section evSection" id="experience">
 <header><div><small>Career journey</small><h2>Experience that connects the dots.</h2></div><p>From finance and client leadership to engineering, product building and technical operations.</p></header>
 <div className="evTimeline">
 {[
 ['2026 – present','Independent contract · payments & SaaS','Customer Support & Enablement Specialist / support desk lead. Own technical escalations, workflow automation, documentation and cross-functional delivery.'],
 ['2025 – present','Zemio Labs · Co-founder','Product strategy, frontend and mobile development, growth experiments and independent creative projects.'],
 ['2025','Contract frontend engineering · Digital products','Responsive dashboards, authentication interfaces, REST API integration and collaboration with design and engineering.'],
 ['2022 – 2025','Frontend development · Web applications','React, Next.js, TypeScript, reusable interfaces, testing and responsive web development. Began with a frontend internship.'],
 ['Earlier career','Financial services · sales, retention & digital assets','Consultative selling, portfolio and client relationship management, team leadership, market education and commercial operations.']
 ].map(([date,title,desc])=><article key={title}><span>{date}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}
 </div>
 <div className="evCareerFoot"><div><strong>Education &amp; professional development</strong><p>Meta Front-End Developer certificate · JavaScript and responsive web development training · medical studies.</p></div><div><Out className="pill" href={linkedIn}>LinkedIn experience &amp; recommendations</Out><Out className="pill" href={github}>GitHub projects</Out><a className="pill" href="/jane-duru-professional-profile.txt" download>Download general profile</a></div></div><div className="cvGrid">{[['frontend','Frontend & mobile','React, responsive UI, testing, API integration'],['automation','AI & automation','Workflow design, Jira, reporting, integrations'],['support','Technical support & payments','Technical investigations, enablement, incident management'],['writing','Technical & content writing','Documentation, customer education, UX and content'],['commercial','Customer success & sales','Fintech, account management, retention, leadership'],['creative','Creative production & consulting','Video, storytelling, motion, product consulting']].map(([id,title,desc])=><article key={id} className="cvCard"><strong>{title}</strong><p>{desc}</p><a href={'/cv-jane-'+id+'.pdf'} download>Download PDF profile <ArrowUpRight size={14}/></a><a href={'/'+id+'.html'}>Explore role profile <ArrowUpRight size={14}/></a></article>)}</div>
 </section>
 <section className="section evSection" id="engagements">
 <header><div><small>Work with Jane</small><h2>Choose how we collaborate.</h2></div><p>Flexible engagements based on the scope of the work, agreed availability and project requirements.</p></header>
 <div className="evCaseGrid evOfferGrid">{[
 ['Recruiters','Remote & contract roles','Frontend, technical support, technical writing, customer success and commercial technology roles.','Discuss a role',contact],
 ['Businesses','Automation & technical consulting','Workflow audits, integration planning, support operations, documentation and MVP delivery.','Book a discovery call',calendar],
 ['Creative teams','Content & creative production','Video editing, explainers, GIFs, animated content, scripts and editorial collaborations.','Discuss a creative brief',calendar]
 ].map(([k,t,d,cta,href])=><article className="evCase" key={k}><span className="kicker"><BriefcaseBusiness size={15}/> {k}</span><h3>{t}</h3><p>{d}</p><ul>{(k==='Recruiters'?['Remote or contract hiring','Role-specific CVs & work samples','Technical and commercial delivery']:k==='Businesses'?['Workflow audit & automation roadmap','Implementation sprint & handover','Technical support or product advisory']:['Video, GIFs & motion deliverables','Technical or editorial content','Creative direction & production']).map(t=><li key={t}>{t}</li>)}</ul>{href.startsWith('mailto:')?<a className="pill dark" href={href}>{cta}<ArrowUpRight size={15}/></a>:<Out className="pill dark" href={href}>{cta}</Out>}</article>)}</div>
 </section>
 </>
}
