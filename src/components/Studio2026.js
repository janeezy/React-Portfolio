import React from 'react';
import ProjectSource from './ProjectSource';
import { ArrowUpRight, ArrowRight, Smartphone, Workflow, PenTool, TrendingUp, FileText, Video } from 'lucide-react';
import { MobileBanner, MobileDesk, TemplateEditor } from './MobileShowcase';
import ProductWaitlist from './ProductWaitlist';
import { EditorialShowcase } from './EditorialShowcase';
const apps=[
 {id:'orbit',legacy:'commerce',name:'Orbit Commerce',type:'Web application',industry:'Retail operations',desc:'Sales analytics, order fulfilment and inventory management.',color:'#dce4ff',ink:'#3049a3',stack:'JavaScript · responsive dashboard · local persistence'},
 {id:'northstar',legacy:'workflow',name:'Northstar',type:'Web application',industry:'Project management',desc:'Project planning, delivery boards and team workload.',color:'#e4ddf8',ink:'#5d3b9c',stack:'JavaScript · Kanban workflow · local persistence'},
 {id:'atlas',name:'Atlas Living',type:'Web application',industry:'Property management',desc:'Occupancy, maintenance requests and rental ledgers.',color:'#d7e9e1',ink:'#24715b',stack:'JavaScript · workflow management · local persistence'},
 {id:'daybreak',legacy:'booking',name:'Daybreak',type:'Mobile experience',industry:'Appointment booking',desc:'Service discovery, reservations and cancellation flows.',color:'#efd9c5',ink:'#844831',stack:'Responsive mobile UI · booking flow · local persistence'},
 {id:'pocket',legacy:'money',name:'Pocket Ledger',type:'Mobile experience',industry:'Personal finance',desc:'Spending, transaction history and savings goals.',color:'#d2e7dd',ink:'#176f62',stack:'Responsive mobile UI · financial calculations · local persistence'},
 {id:'form-field',legacy:'shop',name:'Form & Field',type:'Mobile experience',industry:'Commerce',desc:'Product discovery, shopping bag and sample checkout.',color:'#e9e1d3',ink:'#5b6248',stack:'Responsive mobile UI · shopping flow · local persistence'}
];
const ventures=[
{
  id:'riddle',
  cover: {
    src: 'https://theriddleplaygound.com/brand/playground-share.jpg',
    fallback: '/product-covers/riddle-share.jpg',
    width: 1200, height: 630,
    alt: 'Big Head and Side Eye from The Riddle Playground. Two hosts. One riddle. Your move.'
  },
  name:'The Riddle Playground',category:'Entertainment / Learning',status:'Launching soon · Early access',phase:'active',line:'Two hosts. One riddle. Your move.',description:'We’re bringing our riddle books to life at Zemio Labs. Join Big Head and Side Eye, ask for a hint and solve your first riddle. You can play in your browser ahead of the official launch.',color:'#111d36',accent:'#ffe17e',website:'https://theriddleplaygound.com/',live:[['Watch on YouTube','https://www.youtube.com/@theriddleplayground'],['Follow on TikTok','https://www.tiktok.com/@theriddleplayground'],['Explore the books','https://www.amazon.com/s?k=The+Riddle+Playground+Storytimes+Day']]},
{id:'afterfight',name:'AfterFight',category:'Relationships / Consumer',status:'Next in development',phase:'next',line:'A better way back to each other.',description:'Our next planned product: a relationship app designed to help couples reflect, return to difficult conversations and reconnect after an argument.',color:'#e4b7bf',accent:'#4a2937'},
{id:'runveriq',name:'Runveriq',category:'AI / Developer tooling',status:'Product pipeline',phase:'pipeline',line:'Understand the cost of AI coding.',description:'A planned developer tool designed to make repeated AI coding attempts and their costs visible, so teams can identify expensive loops and decide when to intervene.',color:'#0b1425',accent:'#94e9d4'},
{id:'translator',name:'Translation app',category:'Language / Communication',status:'Product pipeline · Working title',phase:'pipeline',line:'Connect across languages.',description:'A planned translation experience for everyday conversations. The final product name and features are still being defined.',color:'#d7e6ff',accent:'#18366e'},
{id:'affirm',name:'I Affirm It Now',category:'Wellbeing / Daily rituals',status:'Content live · App in pipeline',phase:'pipeline',line:'Build a daily affirmation ritual.',description:'A planned affirmation app around the existing I Affirm It Now content and music brand.',color:'#324b3f',accent:'#f7e5a7',live:[['Explore the channel','https://www.youtube.com/@iaffirmitnow']]}
];
const url=a=>'/apps/'+a.id+'/index.html';
const previewUrl=a=>url(a)+'?preview=1';
export function StudioHeroLinks(){return <div className="studioHeroLinks"><a className="jdFiverr" href="https://www.fiverr.com/janeezy1" target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a><a className="btn" href="#studio">Explore my work</a><a className="textBtn jdConsult" href="#contact">Book a consultation <ArrowUpRight aria-hidden="true"/></a></div>}
function AppPreview({app,feature=false}) {
 const ref=React.useRef(null);
 const [width,setWidth]=React.useState(0),[visible,setVisible]=React.useState(false),[loaded,setLoaded]=React.useState(false);
 const mobile=app.type==='Mobile experience';
 React.useEffect(()=>{
  const e=ref.current;if(!e)return;
  const update=()=>setWidth(e.clientWidth);
  update();
  const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(update);
  if(resize)resize.observe(e);else window.addEventListener('resize',update);
  const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect()}},{rootMargin:'150px'});
  if(observer)observer.observe(e);else setVisible(true);
  return()=>{resize?.disconnect();observer?.disconnect();window.removeEventListener('resize',update)};
 },[]);
 const base=mobile?390:1120;
 const frameWidth=mobile?Math.min(width*.62,260):width*.93;
 const scale=frameWidth/base;
 return <div ref={ref} className={'appPreview '+(mobile?'mobilePreview':'webPreview')+(feature?' featuredPreview':'')} style={{'--project':app.color}}>
  <span className="previewLabel">{app.industry}</span>
  <div className="previewFrame" style={{width:frameWidth||'90%',height:frameWidth?(mobile?780:760)*scale:'75%'}}>
   {visible&&width>0&&<iframe src={previewUrl(app)} title={app.name+' interface preview'} loading="lazy" tabIndex={-1} aria-hidden="true" onLoad={()=>setLoaded(true)} style={{width:base,height:mobile?780:760,transform:'scale('+scale+')'}}/>}
   {!loaded&&<div className="previewLoading" aria-hidden="true"><div/><div/><div/></div>}
  </div>
  <span className="previewArrow"><ArrowUpRight/></span>
 </div>
}
const directGigs = {"relay":"https://www.fiverr.com/janeezy1/automate-your-business-workflows-and-connect-your-apps-using-apis","inbox":"https://www.fiverr.com/janeezy1/automate-your-business-workflows-and-connect-your-apps-using-apis","orders":"https://www.fiverr.com/janeezy1/automate-your-business-workflows-and-connect-your-apps-using-apis","trace":"https://www.fiverr.com/janeezy1/diagnose-and-fix-payment-api-and-webhook-issues","play":"https://www.fiverr.com/janeezy1/audit-your-saas-onboarding-and-rewrite-confusing-ux-copy","video":"https://www.fiverr.com/janeezy1/create-an-ai-product-explainer-or-short-video-ad-for-your-brand"};
const newWork = [
 ['zesto','Zesto','E-commerce website','Websites','Build a custom six-pack, change the mix and check out.','Try the shop','zesto','The cart checks the quantity, remembers each mix and calculates the total before the sample checkout.'],
 ['relay','Relay','Lead automation','Automation','Send an enquiry twice and see how I prevent duplicate sales alerts.','Run workflow','flow','The contact and the alert have separate states. Simulate an alert failure, then retry it without creating another contact.'],
 ['trace','Trace','Payment APIs','Payments','The customer paid. Why does the store still say pending?','Trace payment','trace','Inspect a fictional event, recover a failed webhook, then replay it to check that the order only updates once. Download the diagnostic notes.'],
 ['lume','Lume','Restaurant website','Websites','Browse a Lisbon pasta bar’s menu and reserve a table.','Try booking','lume','Choose a date and party size to see available seats. Closed days are blocked and guests can edit or cancel a demo reservation.'],
 ['inbox','Inbox Pilot','AI assistance','AI & product','Which team should handle this ticket? Check the model’s suggestion.','Route a ticket','inbox','A small classifier runs in the browser. Review the words behind a suggestion, spot an ambiguous request and override a route before approving it.'],
 ['play','First-time player experience','UX writing · My product','AI & product','See how I designed the first minute of The Riddle Playground, from the welcome screen to the first hint.','Compare copy','play','I rewrote a vague welcome screen around the first useful action. Try both drafts and see which events I would use to measure completion.'],
 ['orders','Order Check','Reconciliation','Automation','Find paid orders missing from the warehouse and export the exceptions.','Check orders','orders','Compare two sample exports, separate duplicates from missing orders and simulate a safe resync. The total changes as each exception is resolved.'],
 ['video','Relay in motion','Product explainer · 24 sec','Video','See how a sales team can avoid chasing the same lead twice.','Watch film','relay','An illustrated software walkthrough with original sound. The story follows two enquiries through a duplicate check and a failed notification.']
].map(([id,name,type,group,desc,action,cover,detail])=>({id,name,type,group,desc,action,cover,detail,href:'/demos/index.html#'+id}));
const appStories = {
 orbit:'Create a sample order and check what happens to stock.',
 northstar:'Assign a task, set its priority and move it across the board.',
 atlas:'Log a repair and follow it from assignment to resolution.',
 daybreak:'Pick an appointment, reserve a slot and manage your booking.',
 pocket:'Add an expense and follow its effect on your balance.',
 'form-field':'Choose a product, edit the shopping bag and try a checkout.'
};
const examples=[
 {id:'sales',name:'Sales follow-up',group:'Sales & support',type:'Sales · Client development',desc:'Change the answers on a discovery call and see how I qualify the lead and write the follow-up.',detail:'A fictional sales conversation turns into a recommendation and an editable email. No message is sent.',action:'Try a call'},
 {id:'support',name:'Support playbook',group:'Sales & support',type:'Support · Technical writing',desc:'See the same sign-in problem through the eyes of a customer, a support agent and an engineer.',detail:'Choose the invite problem, check membership and compare the help article with an internal runbook and customer reply.',action:'Open guide'}
].map(p=>({...p,href:'/mobile/'+p.id+'/index.html',image:'/mobile/'+p.id+'/cover.webp'}));
const catalogue=[newWork[0],newWork[1],...examples,...newWork.slice(2),...apps.filter(a=>a.type!=='Mobile experience').map(a=>({...a,href:url(a),desc:appStories[a.id],detail:a.desc+' '+a.stack,group:a.type.startsWith('Mobile')?'Mobile samples':'Web apps',type:a.industry,action:'Try sample'}))];
const groups=['All work','Websites','Automation','Sales & support','Payments','AI & product','Web apps','Video'];
function WorkTile({item:p}) {
 return <article className="jdProject">
  <a className="jdLaunch" href={p.href} aria-label={p.action+' · '+p.name}>
    {(p.cover||p.image)?<img className="jdCover" alt="" width="1000" height="601" loading="lazy" src={p.image||'/demos/media/'+p.cover+'-cover.webp'}/>:<AppPreview app={p}/>}
    <div className="jdTitle"><div><span className="jdType">{p.type}</span><h3>{p.name}</h3></div><span className="jdGo">{p.action}</span></div>
  </a>
  <p>{p.desc}</p>
  {p.id==='play'&&<a className="jdProductLink" href="#products-riddle">Explore The Riddle Playground <ArrowRight aria-hidden="true"/></a>}
  <div className="jdTileOptions">
   <details><summary>How it works</summary><p>{p.detail}</p><ProjectSource id={p.id} name={p.name}>View source on GitHub</ProjectSource></details>
   {directGigs[p.id]&&<a href={directGigs[p.id]} target="_blank" rel="noopener noreferrer" className="jdProjectService" aria-label={'View gig on Fiverr · '+p.name}>View gig on Fiverr</a>}
  </div>
 </article>
}
function WorkShelf(){
 const routes=[
  [Smartphone,'Launch a product','Websites, dashboards, e-commerce and mobile apps.','Explore web & mobile','#offer0'],
  [Workflow,'Automate your operations','Connect your CRM, route support tickets and flag payment issues automatically.','Explore automation services','#offer1'],
  [TrendingUp,'Follow up with leads','Sales discovery, qualification, account management and retention.','Try a discovery call','/mobile/sales/index.html'],
  [FileText,'Help customers get unstuck','Technical support, help centres, onboarding and UX writing.','Read a support playbook','/mobile/support/index.html'],
  [PenTool,'Design the experience','Mobile UI/UX, clickable prototypes, website templates and app screenshots.','Customise a template','#studio-design'],
  [Video,'Show how it works','Product videos, AI filmmaking, editing and team workshops.','Watch a 24-second demo','/demos/index.html#video']
 ];
 return <div className="jdShelf">
  <div className="sectionHeading"><div><span className="kicker">SERVICES FOR BUSINESSES</span><h2>Where can I help?</h2></div><a className="textBtn" href="#services">View all services</a></div>
  <div className="jmNeed">{routes.map(([Icon,title,desc,action,link])=><a href={link} key={link}><Icon size={25} aria-hidden="true"/><strong>{title}</strong><span>{desc}</span><span>{action}</span></a>)}</div>
  <MobileBanner small/><nav aria-label="Interactive mobile concepts" style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:12,margin:'20px 0'}}><strong>Try a mobile app</strong>{[['fintech','Send a payment'],['saas','Resolve a ticket'],['consumer','Book a workshop']].map(([key,label])=><a key={key} style={{padding:'12px 18px',border:'1px solid currentColor',borderRadius:28,color:'inherit'}} href={'/mobile-lab.html#'+key}>{label} ↗</a>)}</nav>
  <div className="jmHomeLinks"><a href="#studio">See all {catalogue.length+3} projects</a><a href="#work">My experience</a></div>
 </div>;
}
function WorkIndex(){
 const [filter,setFilter]=React.useState('All work');
 const visible=catalogue.filter(p=>filter==='All work'||p.group===filter||(filter==='Automation'&&['inbox','trace'].includes(p.id))||(filter==='Payments'&&p.id==='orders'));
 return <div className="jdIndex">
   <div className="jdMast"><div><span className="kicker">SELECTED WORK</span><h2>Interactive work samples.</h2></div><div className="jdMastSide"><p>Explore how I design and build for businesses. Try a booking flow, automate a lead follow-up or trace a payment using sample data.</p><div className="jdCodeLinks"><ProjectSource>Browse code on GitHub</ProjectSource><a className="jdFiverr" href="https://www.fiverr.com/janeezy1" target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a></div></div></div>
   <div className="jdChoices" role="group" aria-label="Filter projects"><a className="jmBrowse" href="#studio-mobile">Mobile samples</a><a className="jmBrowse" href="#studio-design">Templates &amp; design</a>{groups.map(f=><button type="button" key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{f}</button>)}</div>
   {filter==='All work'&&<><MobileBanner/><nav aria-label="Interactive mobile concepts" style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:12,margin:'20px 0'}}><strong>Try a mobile app</strong>{[['fintech','Send a payment'],['saas','Resolve a ticket'],['consumer','Book a workshop']].map(([key,label])=><a key={key} style={{padding:'12px 18px',border:'1px solid currentColor',borderRadius:28,color:'inherit'}} href={'/mobile-lab.html#'+key}>{label} ↗</a>)}</nav></>}<div className="jdTiles" aria-live="polite">{visible.map(p=><WorkTile item={p} key={p.id}/>)}</div>
   <div className="jdCommission"><div><h3>What would you like to build?</h3><p>A short brief or a screenshot is enough to start.</p></div><a className="btn" href="#contact">Discuss a project</a></div>
 </div>;
}
function ProductCover({v, detail=false}){
 const {src, fallback, width, height, alt} = v.cover || {
   src: '/product-covers/'+v.id+'.svg', width: 1200, height: 750, alt: ''
 };
 function useBackup(event) {
   const image = event.currentTarget;
   if (fallback && image.getAttribute('src') !== fallback) image.src = fallback;
 }
 return <div className={'productArt productCoverArt '+(detail?'productCoverDetail':'')}
   style={{'--venture':v.color, aspectRatio:detail && v.cover ? width+' / '+height : undefined}}>
   <img src={src} width={width} height={height} alt={alt} loading={detail?'eager':'lazy'}
     decoding="async" referrerPolicy="no-referrer" onError={useBackup}/>
   {!detail&&<span className="coverArrow" aria-hidden="true"><ArrowUpRight/></span>}
 </div>
}
function ProductTile({v}){return <div className={'productTile productPhase-'+v.phase}><a className="productCoverLink" href={'#products-'+v.id} aria-label={'Explore '+v.name}><ProductCover v={v}/><div className="productMeta"><span className={'productStatus status-'+v.phase}><span aria-hidden="true"/>{v.status}</span><h3>{v.name}</h3><p>{v.line}</p></div></a><div className="productTileActions">{v.website?<a className="productVisit" href={v.website} target="_blank" rel="noopener noreferrer">Play before launch <ArrowUpRight/></a>:<a className="productVisit" href={'#products-'+v.id}>Join waitlist <ArrowUpRight/></a>}<a className="productDetailLink" href={'#products-'+v.id}>Explore product <ArrowRight/></a></div></div>}
export function StudioHome(){return <div className="studioHome"><WorkShelf/><div className="sectionHeading"><div><span className="kicker">ZEMIO LABS · CO-FOUNDER</span><h2>My products.</h2></div><a className="textBtn" href="#products">All products &amp; waitlists <ArrowUpRight/></a></div><div className="productGrid homeProducts">{ventures.filter(v=>v.phase!=='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="sectionHeading"><div><span className="kicker">ESSAYS &amp; COMMENTARY</span><h2>The Uncomfortable Question</h2></div><a className="textBtn" href="#writing">All writing</a></div><EditorialShowcase compact/><div className="homeConversion" data-motion><div><span className="kicker">LET’S BUILD SOMETHING</span><h2>What can I solve for you?</h2><p>Send a project brief or bring a problem to a 30-minute call.</p></div><div><a className="btn" href="#contact">Discuss a project <ArrowUpRight/></a><a className="jdFiverr" href="https://www.fiverr.com/janeezy1" target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a></div></div></div>}
export function StudioPage(){const selected=window.location.hash.replace('#studio-',''),active=apps.find(a=>a.id===selected||a.legacy===selected);if(selected==='design')return <TemplateEditor/>;if(selected==='mobile'||active?.type==='Mobile experience')return <MobileDesk initial={active?.id}/>;if(!active)return <WorkIndex/>;return <div className="studioPage"><span className="kicker">WEB DEVELOPMENT · WORK SAMPLE</span><a className="textBtn" href="#studio">← All applications</a><h2>{active.name}</h2><p>{active.desc}</p><div className="caseGrid"><AppPreview app={active}/><div><span className="kicker">{active.industry}</span><h3>{active.type}</h3><p>{active.stack}</p><p>Try the workflow with sample data.</p><div className="jdCodeLinks"><ProjectSource id={active.id} name={active.name}>View code on GitHub</ProjectSource></div><a className="btn" href={url(active)} target="_blank" rel="noopener noreferrer">Open interactive sample <ArrowUpRight/></a><a className="textBtn" href="#contact">Discuss a similar build <ArrowUpRight/></a></div></div></div>}
export function ProductsPage(){
 const active=ventures.find(v=>window.location.hash==='#products-'+v.id);
 return <div className="studioPage"><span className="kicker">ZEMIO LABS · ORIGINAL PRODUCTS</span>{active?<><a className="textBtn" href="#products">← All products</a><div className="ventureDetail"><div><span className={'productStatus status-'+active.phase}><span aria-hidden="true"/>{active.status}</span><h2>{active.name}</h2><h3>{active.line}</h3><p>{active.description}</p>{active.website&&<a className="btn productLiveButton" href={active.website} target="_blank" rel="noopener noreferrer">Play The Riddle Playground <ArrowUpRight/></a>}{active.live&&<div className="ventureLinks">{active.live.map(([name,href])=><a href={href} key={href} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight/></a>)}</div>}<div className="ventureWait"><ProductWaitlist product={active.name} updatesOnly={Boolean(active.website)}/></div></div><div className="productDetailVisual"><ProductCover v={active} detail/><p className="productArtNote">{active.website?'Original product artwork':'Illustrated product concept'}</p></div></div></>:<><h2>My products.</h2><p className="pageLead">These are the products I’m building with my co-founder at Zemio Labs. You can play The Riddle Playground ahead of launch and join the waitlist for what’s next.</p><div className="productGroupHeading"><h3>Upcoming launches.</h3><span>01 / IN DEVELOPMENT</span></div><div className="productGrid priorityProducts">{ventures.filter(v=>v.phase!=='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="productGroupHeading"><h3>In the pipeline.</h3><span>02 / EARLY CONCEPTS</span></div><div className="productGrid pipelineProducts">{ventures.filter(v=>v.phase==='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="archive"><span className="kicker">PREVIOUS RELEASE</span><h3>Ohh</h3><p>Previously shipped on iOS and Android by Zemio Labs. Now discontinued.</p><a href="#work">Explore my experience <ArrowUpRight/></a></div><div className="jdCodeLinks jdOtherWork"><a className="textBtn" href="#studio">Explore my work samples <ArrowUpRight aria-hidden="true"/></a><ProjectSource>Work samples on GitHub</ProjectSource></div></>}</div>
}

