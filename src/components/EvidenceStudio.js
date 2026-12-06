import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Code2, FileText, Workflow, Video, BriefcaseBusiness } from 'lucide-react';
import './EvidenceStudio.css';

const linkedIn='https://www.linkedin.com/in/janeezy';
const calendar='https://calendly.com/janeezyofficial/30min';
const github='https://github.com/janeezy';
const contact='mailto:janeezyofficial@gmail.com';
const cases=[
 {title:'Support operations & automation',kind:'Professional experience · anonymised',body:'Owned a support automation pipeline spanning intake, classification, engineering handoffs, customer communication and operational reporting. Designed governance and workflow rules to make support more consistent.',outcome:'Live automations, integrated workflows and a structured delivery roadmap.',skills:'Jira Service Management · Rovo · Confluence · integrations'},
 {title:'Payments & technical investigation',kind:'Professional experience · anonymised',body:'Investigated payment, refund and API issues, collaborated with engineering, and contributed to fixes and improvements in settlement reporting.',outcome:'Resolved escalations and contributed to more reliable payment reporting and customer guidance.',skills:'API troubleshooting · React · TypeScript · incident management'},
 {title:'Web & mobile product delivery',kind:'Independent products & prior engineering',body:'Built responsive dashboards, secure login flows and reusable interfaces. Co-founded Zemio Labs and shipped a consumer app on iOS and Android.',outcome:'Shipped products, integrated APIs, tested interfaces and iterated on real user feedback.',skills:'React · Next.js · Expo · React Native · Tailwind · testing'},
 {title:'Documentation & enablement',kind:'Professional experience · anonymised',body:'Authored knowledge-base guides, engineering process documentation, incident communication templates and customer education material.',outcome:'Practical resources for customers, support teams and engineering; clear communication across technical and business audiences.',skills:'Technical writing · UX writing · SOPs · incident communications'},
 {title:'Commercial & client leadership',kind:'Prior financial services experience',body:'Managed client relationships, consultative sales, retention, team coaching and digital asset education. Worked across acquisition, onboarding and account expansion.',outcome:'A commercial perspective on technical delivery, adoption and customer success.',skills:'B2B sales · account management · fintech · client enablement'},
 {title:'Digital media & content',kind:'Independent creative work',body:'Develop original stories, educational content, published books, music videos and short-form productions across independent channels.',outcome:'Public creative portfolio spanning film, animation, editing, copy and visual storytelling.',skills:'Storyboarding · editing · motion · content strategy'}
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
 const reveal=reduce?{}:{initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.12},transition:{duration:.45}};
 return <>
 <section className="section evSection" id="evidence">
 <header><div><small>02 / Proof of work</small><h2>Don't just take my word for it.</h2></div><p>Explore professional experience, interactive prototypes and public work. Client identities and confidential details are deliberately withheld.</p></header>
 <div className="evCaseGrid">{cases.map((c,i)=><motion.article key={c.title} {...reveal} className={'evCase evCase'+i}><span className="kicker">{c.kind}</span><h3>{c.title}</h3><p>{c.body}</p><details><summary>Outcome &amp; capabilities</summary><p>{c.outcome}</p><small>{c.skills}</small></details></motion.article>)}</div>
 <div className="evLabHead"><span className="kicker">Hands-on studio · independent demonstrations</span><h3>Try the work yourself.</h3></div>
 <div className="evLabGrid"><AutomationDemo/><FrontendDemo/></div>
 <div className="evSampleGrid">
 <article className="evDemo evDoc"><span className="kicker"><FileText size={16}/> Technical writing sample</span><h3>Troubleshooting a webhook.</h3><p>Original, illustrative knowledge-base article written for a fictional payment platform.</p><details><summary>Read the sample guide</summary><div className="evGuide"><h4>Webhook not arriving? Start here.</h4><ol><li>Confirm that the endpoint URL is correct and accessible over HTTPS.</li><li>Inspect the delivery attempt, response status and timestamp. Never paste secrets into a ticket.</li><li>Verify the configured signature using the provider's documented method.</li><li>Return a successful response promptly, then process the event asynchronously where supported.</li><li>Make event handling idempotent and test retries in a sandbox.</li></ol><h4>When to escalate</h4><p>Share a redacted event ID, timestamp, expected behaviour and actual result. Include the environment and reproduction steps, not credentials or payment details.</p></div></details><Out href={linkedIn}>Explore public articles and recommendations</Out></article>
 <article className="evDemo evMotion"><span className="kicker"><Video size={16}/> Motion design sample</span><h3>Make the message move.</h3><div className="evMotionFrame" aria-label="Animated original typography sample"><div className="evMotionOrb" aria-hidden="true"/><strong>IDEA<span>IN MOTION.</span></strong><span className="evMotionLabel">JD / CREATIVE STUDIO</span></div><p>Original CSS motion study, with reduced-motion support. Explore the independent channels for full video and editing work.</p><a className="pill" href="#youtube">See my creative work ↓</a></article>
 </div>
 <div className="evNote"><strong>Professional confidentiality.</strong> Case studies summarise capabilities rather than expose proprietary workflows, customer records, internal documents or code. Demonstrations are newly created examples using fictional data.</div>
 </section>
 <section className="section evSection" id="experience">
 <header><div><small>Career journey</small><h2>Experience that connects the dots.</h2></div><p>From finance and client leadership to engineering, product building and technical operations.</p></header>
 <div className="evTimeline">
 {[
 ['2026 – present','Independent contract · payments & SaaS','Customer Support & Enablement Specialist / support desk lead. Own technical escalations, workflow automation, documentation and cross-functional delivery.'],
 ['2025 – present','Zemio Labs · Co-founder','Product strategy, frontend and mobile development, growth experiments and independent creative projects.'],
 ['2025','ROY · Contract frontend development','Responsive dashboards, authentication interfaces, REST API integration and collaboration with design and engineering.'],
 ['2022 – 2025','Jether Tech · Frontend development','React, Next.js, TypeScript, reusable interfaces, testing and responsive web development. Began with a frontend internship.'],
 ['Earlier career','Financial services · sales, retention & digital assets','Consultative selling, portfolio and client relationship management, team leadership, market education and commercial operations.']
 ].map(([date,title,desc])=><article key={title}><span>{date}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}
 </div>
 <div className="evCareerFoot"><div><strong>Education &amp; professional development</strong><p>Meta Front-End Developer certificate · European Leadership University software engineering training · responsive web development · medical studies.</p></div><div><Out className="pill" href={linkedIn}>LinkedIn experience &amp; recommendations</Out><Out className="pill" href={github}>GitHub projects</Out><a className="pill" href="/jane-duru-professional-profile.txt" download>Download professional profile</a></div></div>
 </section>
 <section className="section evSection" id="engagements">
 <header><div><small>Work with Jane</small><h2>Choose how we collaborate.</h2></div><p>Flexible engagements based on the scope of the work, agreed availability and project requirements.</p></header>
 <div className="evCaseGrid evOfferGrid">{[
 ['Recruiters','Remote & contract roles','Frontend, technical support, technical writing, customer success and commercial technology roles.','Discuss a role',contact],
 ['Businesses','Automation & technical consulting','Workflow audits, integration planning, support operations, documentation and MVP delivery.','Book a discovery call',calendar],
 ['Creative teams','Content & creative production','Video editing, explainers, GIFs, animated content, scripts and editorial collaborations.','Discuss a creative brief',calendar]
 ].map(([k,t,d,cta,href])=><article className="evCase" key={k}><span className="kicker"><BriefcaseBusiness size={15}/> {k}</span><h3>{t}</h3><p>{d}</p>{href.startsWith('mailto:')?<a className="pill dark" href={href}>{cta}<ArrowUpRight size={15}/></a>:<Out className="pill dark" href={href}>{cta}</Out>}</article>)}</div>
 </section>
 </>
}
