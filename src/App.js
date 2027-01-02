import React from 'react';
import {MotionConfig} from 'framer-motion';
import PortfolioV2 from './components/PortfolioV2';
import './studioHome.css';
const fiverr='https://www.fiverr.com/janeezy1';
const areas=[
['build','Build a product','Websites, mobile apps, ecommerce and dashboards','Bring a rough idea or an existing product. I’ll map the customer journey, prototype the hardest step and build the screens and integrations around it.',[['Explore a sales dashboard','/apps/orbit/index.html'],['Try a workshop booking','/mobile-lab.html#consumer'],['Browse mobile work samples','#studio-mobile']]],
['design','Design the experience','UI/UX, app screenshots, website templates and social carousels','I design the screens your customers use and the images they see before they download. Start with a wireframe or a few screenshots.',[['Customise a screenshot','#studio-design'],['Try the fintech prototype','/mobile-lab.html#fintech'],['View launch graphics','#creative']]],
['automate','Automate the handoffs','AI assistants, APIs, CRM and support workflows','Show me one task your team keeps repeating. I’ll map what triggers it, who owns it and how to recover if it fails.',[['Route a support ticket','/demos/index.html#inbox'],['Test a duplicate lead','/demos/index.html#relay']]],
['film','Show how it works','AI ads, product videos, explainers and editing','I turn a feature into a short story for a launch, landing page or social feed. I can take it from script and storyboard to the final edit.',[['Watch campaign samples','#creative'],['See my channels','#youtube']]],
['supporting','Fix issues and write guides','Bug fixes, payments, technical writing and customer support','If payment went through but the order is missing, I can trace the event, test the fix and document the recovery steps for support.',[['Debug a payment','/demos/index.html#trace'],['Read the support guide','/help-sample.html'],['Try the team inbox','/mobile-lab.html#saas']]],
['consult','Plan your next move','Product strategy, sales discovery, retention and customer experience','Bring the problem you’re weighing up. We’ll identify the customer, the decision and the smallest useful test, then agree on a plan you can act on.',[['Try a sales call','/mobile/sales/index.html'],['Review the onboarding audit','/demos/index.html#play'],['Book a consultation','#contact']]]
];
const projects=[
['film','The Better Me','AI short film','https://www.youtube.com/watch?v=8JHkNUFcQb0','What if your girlfriend preferred your AI clone?','Watch my short film on Janeezy.'],
['nuit-0','NUIT 04','AI fragrance commercial','nuit.mp4','A fragrance launch told through light, texture and three short lines.','A vertical concept spot using AI product photography, motion typography and original music.'],
['store1','Pocket Ledger','App store screenshot design',['store1','store2','store3'],'A mobile listing needs to explain the value before the download.','Three portrait graphics for a budgeting prototype, with one job per screen.'],
['slide1','The follow-up gap','Seven-slide business carousel',Array.from({length:7},(_,i)=>'slide'+(i+1)),'What happens between a lead arriving and a salesperson replying?','Swipe through a practical audit, an example reply and a measurement plan.'],
['moss-0','Moss 02','Skincare campaign',['moss-0','moss-1','moss-2'],'One serum, three moments in a morning routine.','A coordinated campaign using AI photography, editorial typography and square-friendly focal points.'],
['lume-0','Lume','Restaurant social templates',['lume-0','lume-1','lume-2'],'From the first slice to a table for two.','A series of social posts for discovery, dinner plans and reservations.'],
['pace-0','Pace','Ecommerce launch reel','pace.mp4','Sell the motivation to start moving.','A vertical product ad with bold type, AI imagery and an original beat.'],
['saas','Queuekit','SaaS product launch','queue.mp4','A checkout ticket needs an owner.','A short walkthrough for a mobile support dashboard. Try the matching interactive sample.','/mobile-lab.html#saas'],
['orbit','Orbit Commerce','Business intelligence dashboard','/apps/orbit/index.html','Explore sales, orders and stock in one place.','Use sample data to see how a new order affects inventory.'],
['help','Payment help centre','Technical writing','/help-sample.html','Answer the customer and give support a safe next step.','A searchable guide for delayed orders, duplicate charges and failed payment notifications.'],
['inbox','Inbox Pilot','AI support assistant','/demos/index.html#inbox','How should a support team handle a new issue?','Try a simulated ticket classification and review a suggested reply before it goes out.']
];
function Collection({all=false}){
 const [active,set]=React.useState(null);
 const ref=React.useRef(null);
 return <section className="cases"><div className="cap"><h2>{all?'Creative & technical work':'Selected work'}</h2><a href={all?'#studio':'#creative'}>{all?'More interactive work':'All samples'} ↗</a></div>
 <div className="gridwork">{(all?projects:[projects[2],projects[0],projects[3],projects[7],projects[8],projects[9]]).map(p=><button key={p[1]} onClick={()=>{set(p);ref.current.showModal()}}><div className="artbox"><img loading="lazy" src={'/show/'+p[0]+'.webp'} alt={p[2]}/></div><b>{p[1]} ↗</b>{p[2]}</button>)}</div>
 <dialog ref={ref} aria-label="Work sample" onClose={()=>set(null)}><button className="dismiss" onClick={()=>ref.current.close()}>Close ×</button>{active&&<><small>Independent work sample</small><h2>{active[1]}</h2><p>{active[4]} {active[5]}</p>{Array.isArray(active[3])?<div className="strip">{active[3].map((src,i)=><img key={src} src={'/show/'+src+'.webp'} alt={active[2]+' '+(i+1)}/>)}</div>:active[3].endsWith('.mp4')?<video controls autoPlay playsInline src={'/show/'+active[3]}><track kind="captions" src="/show/music.vtt" label="Music"/></video>:<a className="pill" href={active[3]}>{active[0]==='film'?'Watch on YouTube ↗':'Try the sample ↗'}</a>}{active[6]&&<a href={active[6]}>Try Queuekit ↗</a>}<p><a href={fiverr}>Discuss a similar project on Fiverr ↗</a></p></>}</dialog></section>
}
function Home({hash}){
 const reel=React.useRef(null);
 const area=areas.find(a=>'#service-'+a[0]===hash);
 return <div id="jstudio"><header><a className="brand" href="#home">Jane Duru<span>.</span></a><nav><a href="#services">Services</a><a href="#creative">Work samples</a><a href="#products">Products</a><a href="#youtube">YouTube</a><a href="#writing">Writing</a></nav><a className="pill" href="#contact">Book a call ↗</a></header>
 {area?<section className="detail"><a href="#home">← Home</a><h1>{area[1]}</h1><p>{area[2]}</p><p>{area[3]}</p>{area[4].map(([label,url])=><a className="line" key={label} href={url}>{label} ↗</a>)}</section>:hash==='#creative'?<><p>Independent work samples · Interactive prototypes use sample data.</p><Collection all/></>:<>
 <section className="lead"><div><small>Jane Duru　 /　 Engineer &amp; creative consultant</small><h1>I help businesses <em>build, automate</em> and launch products.</h1><p>I design and build apps, fix technical problems and automate operations. I also create app screenshots, carousels and AI product videos that show customers why your product matters.</p><div className="actions"><a className="pill" href={fiverr}>Hire me on Fiverr ↗</a><a href="#creative">Explore my work ↓</a></div></div><div className="portrait"><img src="/show/jane.webp" alt="Jane Duru"/><button onClick={()=>{reel.current.showModal();reel.current.querySelector('video').play().catch(()=>{})}}>▶　Watch my work　 0:57</button></div></section>
 <dialog ref={reel} onClose={()=>reel.current.querySelector('video').pause()} aria-label="Watch my work"><button className="dismiss" onClick={()=>reel.current.close()}>Close ×</button><small>Selected work · Demos and AI film footage</small><video preload="none" controls playsInline src="/show/reel.mp4"><track kind="captions" src="/show/music.vtt" label="Music"/></video><p><a href="/demos/index.html#trace">Try the payment demo ↗</a>　 <a href="/mobile-lab.html#saas">Explore mobile prototypes ↗</a></p></dialog>
 <section><h2>What do you need?</h2><div className="areas">{areas.map(([id,n,s],i)=><a href={'#service-'+id} key={id}><small>0{i+1}　↗</small><b>{n}</b>{s}</a>)}</div></section>
 <Collection/><section className="experience"><small>Experience　 /　 Lisbon · Worldwide</small><h2>I’ve worked on both sides of the support ticket.</h2><p>I’ve worked in sales, support and retention since 2017 and software engineering since 2022. As co-founder of Zemio Labs, I work on the product and the customer experience together.</p><a href="#work">My experience ↗</a>　　 <a href="#products">Products in development ↗</a></section></>}
 <footer><h2>What are you working on?</h2><div className="actions"><a className="pill" href="#contact">Book a consultation ↗</a><a href={fiverr}>Message me on Fiverr ↗</a></div><p><a href="#youtube">YouTube</a> · <a href="https://janeezyofficial.substack.com/">Newsletter</a> · <a href="#support">Support my work</a> · <a href="https://x.com/iamjaneezy">X</a> · <a href="https://www.threads.net/@iam_janeezy">Threads</a></p></footer></div>
}
export default function App(){
 const [hash,setHash]=React.useState(window.location.hash);
 React.useEffect(()=>{const update=()=>{setHash(window.location.hash);window.scrollTo(0,0)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
 const home=['','#home','#creative'].includes(hash)||hash.startsWith('#service-');
 return <MotionConfig reducedMotion="user">{home?<Home key={hash} hash={hash}/>:<PortfolioV2/>}</MotionConfig>
}
