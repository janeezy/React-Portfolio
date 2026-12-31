import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { RoleDirectory } from './ServiceStudio';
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
  name:'The Riddle Playground',category:'Entertainment / Learning',status:'Live web app · Active development',phase:'active',line:'Two hosts. One riddle. Your move.',description:'A live interactive riddle and storytelling playground featuring Big Head and Side Eye, game modes, 3D challenges and the original riddle book collection. We are actively expanding the experience.',color:'#111d36',accent:'#ffe17e',website:'https://theriddleplaygound.com/',live:[['Watch on YouTube','https://www.youtube.com/@theriddleplayground'],['Follow on TikTok','https://www.tiktok.com/@theriddleplayground'],['Explore the books','https://www.amazon.com/s?k=The+Riddle+Playground+Storytimes+Day']]},
{id:'afterfight',name:'AfterFight',category:'Relationships / Consumer',status:'Next in development',phase:'next',line:'A better way back to each other.',description:'Our next planned product: a relationship app designed to help couples reflect, return to difficult conversations and reconnect after an argument.',color:'#e4b7bf',accent:'#4a2937'},
{id:'runveriq',name:'Runveriq',category:'AI / Developer tooling',status:'Product pipeline',phase:'pipeline',line:'Understand the cost of AI coding.',description:'A planned developer tool designed to make repeated AI coding attempts and their costs visible, so teams can identify expensive loops and decide when to intervene.',color:'#0b1425',accent:'#94e9d4'},
{id:'translator',name:'Translation app',category:'Language / Communication',status:'Product pipeline · Working title',phase:'pipeline',line:'Connect across languages.',description:'A planned translation experience for everyday conversations. The final product name and features are still being defined.',color:'#d7e6ff',accent:'#18366e'},
{id:'affirm',name:'I Affirm It Now',category:'Wellbeing / Daily rituals',status:'Content live · App in pipeline',phase:'pipeline',line:'Build a daily affirmation ritual.',description:'A planned affirmation app around the existing I Affirm It Now content and music brand.',color:'#324b3f',accent:'#f7e5a7',live:[['Explore the channel','https://www.youtube.com/@iaffirmitnow']]}
];
const url=a=>'/apps/'+a.id+'/index.html';
const previewUrl=a=>url(a)+'?preview=1';
export function StudioHeroLinks(){return <div className="studioHeroLinks"><a className="btn" href="#services">Build with me <ArrowUpRight/></a><a className="outlineBtn" href="#contact">Hire me <ArrowUpRight/></a><a className="textBtn" href="#writing">Read my work <ArrowRight/></a></div>}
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
function AppCard({app}){return <article className="galleryCard"><a href={url(app)} target="_blank" rel="noopener noreferrer" aria-label={'Open '+app.name+' in a new tab'}><AppPreview app={app}/></a><div className="galleryMeta"><div><span className="kicker">{app.type}</span><h3>{app.name}</h3><p>{app.desc}</p></div><a className="roundLink" href={url(app)} target="_blank" rel="noopener noreferrer" aria-label={'Open '+app.name}><ArrowUpRight/></a></div><div className="galleryBottom"><span>{app.industry}</span><a href={url(app)} target="_blank" rel="noopener noreferrer">Launch application <ArrowUpRight/></a></div></article>}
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
function ProductTile({v}){return <div className={'productTile productPhase-'+v.phase}><a className="productCoverLink" href={'#products-'+v.id} aria-label={'Explore '+v.name}><ProductCover v={v}/><div className="productMeta"><span className={'productStatus status-'+v.phase}><span aria-hidden="true"/>{v.status}</span><h3>{v.name}</h3><p>{v.line}</p></div></a><div className="productTileActions">{v.website?<a className="productVisit" href={v.website} target="_blank" rel="noopener noreferrer">Play now <ArrowUpRight/></a>:<a className="productVisit" href={'#products-'+v.id}>Join waitlist <ArrowUpRight/></a>}<a className="productDetailLink" href={'#products-'+v.id}>Explore product <ArrowRight/></a></div></div>}
export function StudioHome(){return <div className="studioHome"><div className="sectionHeading"><div><span className="kicker">01 / WHAT I DO</span><h2>Build. Improve. Automate.</h2></div><a className="textBtn" href="#services">All services <ArrowUpRight/></a></div><RoleDirectory/><div className="sectionHeading"><div><span className="kicker">02 / ZEMIO LABS</span><h2>What I’m building.</h2></div><a className="textBtn" href="#products">All products &amp; waitlists <ArrowUpRight/></a></div><div className="productGrid homeProducts">{ventures.filter(v=>v.phase!=='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="homeFeature"><div><span className="kicker">03 / SELECTED WORK</span><h2>Explore the<br/>applications.</h2><p>Three web applications. Three mobile experiences.</p><a className="btn" href="#studio">View selected work <ArrowUpRight/></a></div><a className="featureLive" href={url(apps[0])} target="_blank" rel="noopener noreferrer" aria-label="Launch Orbit Commerce"><AppPreview app={apps[0]} feature/></a></div><div className="sectionHeading"><div><span className="kicker">04 / WRITING &amp; MEDIA</span><h2>Ideas in public.</h2></div><a className="textBtn" href="#writing">All writing <ArrowUpRight/></a></div><EditorialShowcase compact/><div className="homeConversion" data-motion><div><span className="kicker">LET’S BUILD SOMETHING</span><h2>What can I solve for you?</h2><p>Software, automation, technical support or a new product.</p></div><div><a className="btn" href="#contact">Discuss a project <ArrowUpRight/></a><a className="outlineBtn" href="#offer1">Automate a workflow <ArrowRight/></a></div></div></div>}
export function StudioPage(){const selected=window.location.hash.replace('#studio-',''),active=apps.find(a=>a.id===selected||a.legacy===selected);const [filter,setFilter]=React.useState('All');const visible=apps.filter(a=>filter==='All'||a.type.startsWith(filter));return <div className="studioPage"><span className="kicker">INDEPENDENT APPLICATIONS</span>{active?<><a className="textBtn" href="#studio">← All applications</a><h2>{active.name}</h2><p>{active.desc}</p><div className="caseGrid"><AppPreview app={active}/><div><span className="kicker">{active.industry}</span><h3>{active.type}</h3><p>{active.stack}</p><p>Interactive concept using sample data.</p><a className="btn" href={url(active)} target="_blank" rel="noopener noreferrer">Launch application <ArrowUpRight/></a><a className="textBtn" href="#contact">Discuss a similar build <ArrowUpRight/></a></div></div></>:<><h2>Selected applications.</h2><p className="pageLead">Explore three web applications and three mobile experiences. Each opens into its own working interface.</p><div className="galleryFilters" aria-label="Filter applications">{['All','Web','Mobile'].map(t=><button type="button" className={t===filter?'selected':''} aria-pressed={t===filter} key={t} onClick={()=>setFilter(t)}>{t}</button>)}</div><div className="galleryGrid">{visible.map(a=><AppCard app={a} key={a.id}/>)}</div><p className="sampleNote">Independent portfolio concepts · sample data · mobile previews run in your browser.</p></>}</div>}
export function ProductsPage(){
 const active=ventures.find(v=>window.location.hash==='#products-'+v.id);
 return <div className="studioPage"><span className="kicker">ZEMIO LABS / ORIGINAL PRODUCTS</span>{active?<><a className="textBtn" href="#products">← All products</a><div className="ventureDetail"><div><span className={'productStatus status-'+active.phase}><span aria-hidden="true"/>{active.status}</span><h2>{active.name}</h2><h3>{active.line}</h3><p>{active.description}</p>{active.website&&<a className="btn productLiveButton" href={active.website} target="_blank" rel="noopener noreferrer">Play The Riddle Playground <ArrowUpRight/></a>}{active.live&&<div className="ventureLinks">{active.live.map(([name,href])=><a href={href} key={href} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight/></a>)}</div>}<div className="ventureWait"><ProductWaitlist product={active.name} updatesOnly={Boolean(active.website)}/></div></div><div className="productDetailVisual"><ProductCover v={active} detail/><p className="productArtNote">{active.website?'Original product artwork':'Illustrated product concept'}</p></div></div></>:<><h2>Products from Zemio Labs.</h2><p className="pageLead">Explore what is live, what we are building next, and what is in the pipeline.</p><div className="productGroupHeading"><h3>Now &amp; next.</h3><span>01 / CURRENT PRIORITIES</span></div><div className="productGrid priorityProducts">{ventures.filter(v=>v.phase!=='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="productGroupHeading"><h3>Coming next.</h3><span>02 / PRODUCT PIPELINE</span></div><div className="productGrid pipelineProducts">{ventures.filter(v=>v.phase==='pipeline').map(v=><ProductTile v={v} key={v.id}/>)}</div><div className="archive"><span className="kicker">PREVIOUS RELEASE</span><h3>Ohh</h3><p>Previously shipped on iOS and Android by Zemio Labs. Now discontinued.</p><a href="#work">Explore my experience <ArrowUpRight/></a></div></>}</div>
}
