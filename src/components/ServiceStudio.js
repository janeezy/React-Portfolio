import React from 'react';
import FilmmakingMasterclass from './FilmmakingMasterclass';
import { Code2,Workflow,Headphones,TrendingUp,FileText,Video,GraduationCap,Users,Compass,PenTool,ArrowUpRight,ArrowRight,CheckCircle,Youtube } from 'lucide-react';

const offers=[
 {icon:Code2,tag:'ENGINEERING',title:'Web, mobile & application development',intro:'Websites, mobile applications, SaaS tools, product features and integrations from concept to release.',deliver:['Marketing websites, customer portals and responsive dashboards','React Native and Expo apps for iOS and Android','SaaS interfaces, new product features, authentication and API integrations','Testing, deployment and performance improvement'],tools:['React','Next.js','TypeScript','React Native','Expo','REST APIs','Supabase','Git'],proof:'Shipped a revenue-generating consumer app on iOS and Android; experience building responsive interfaces, APIs and secure sign-in flows.',cv:'frontend',page:'frontend',action:'Discuss a build'},
 {icon:Workflow,tag:'AUTOMATION',title:'Connect your apps and automate repetitive work',intro:'Make repetitive work run reliably, with clear rules, human approval where needed and documented handovers.',deliver:['Workflow audit, requirements and automation roadmap','Intake, classification, routing, escalation and notifications','API integrations, reporting and AI-assisted triage','Exception handling, testing and ongoing maintenance guidance'],tools:['Jira Service Management','Jira Automation','Rovo','Confluence','GitLab','Webhooks','REST APIs'],proof:'40+ live automations within a programme of 60+ initiatives spanning support, operations and customer communications.',cv:'automation',page:'automation',action:'Discuss an automation'},
 {icon:Headphones,tag:'TECHNICAL OPERATIONS',title:'Customer support & technical troubleshooting',intro:'Bridge customers and engineering, resolve technical issues and make complex products easier to adopt.',deliver:['Technical troubleshooting, API and webhook investigations','Payment and refund issues, incident management and escalations','Support desk ownership, onboarding and customer education','Knowledge resources, process improvement and customer updates'],tools:['Fintech & payments','SaaS','Jira','Confluence','REST APIs','Root-cause analysis'],proof:'Professional experience leading support operations and coordinating payment-related investigations and technical escalations.',cv:'support',page:'support',action:'Discuss a support role'},
 {icon:TrendingUp,tag:'COMMERCIAL',title:'Sales, business development & customer retention',intro:'Turn customer understanding into stronger sales, relationships, adoption and retention.',deliver:['Sales representation, prospect qualification and conversion','Consultative selling, product walkthroughs and business development','Account management, retention, upselling and client education','Team coaching and stakeholder communication'],tools:['B2B sales','Fintech','Digital assets','Customer lifecycle','Account management'],proof:'Sales, account management and customer support since 2017, with software engineering experience since 2022.',cv:'commercial',page:'commercial',action:'Discuss a commercial role'},
 {icon:FileText,tag:'WRITING',title:'Technical writing, help centres & UX copy',intro:'Clear, useful content that helps customers, developers and teams understand what to do next.',deliver:['API guides, help articles and troubleshooting documentation','SOPs, FAQs, onboarding guides and incident updates','UX writing, product copy, articles and editorial content','Knowledge-base audit and content organisation'],tools:['Markdown','Confluence','Technical documentation','UX writing','SEO fundamentals'],proof:'15+ technical resources and 20+ incident and maintenance communication templates; published books and independent essays.',cv:'writing',page:'writing',sample:'writing',action:'Discuss a writing project'},
 {icon:Video,tag:'CREATIVE STUDIO',title:'AI films, product explainers & video editing',intro:'From an idea to a finished visual story, using AI-assisted production and deliberate editing.',deliver:['Scripts, storyboards and AI-generated scenes','Video editing, explainers and short-form content','Animated GIFs, captions, thumbnails and vertical cuts','Creative direction, narrative films and digital content'],tools:['Higgsfield','Leonardo AI','OpenArt','Grok','CapCut','YouTube','TikTok'],proof:'Three public creative brands: Janeezy, The Riddle Playground and I Affirm It Now.',cv:'creative',page:'creative',sample:'creative',action:'Discuss a creative brief'},
 {icon:GraduationCap,tag:'PRIVATE TRAINING · FLAGSHIP PROGRAMME',title:'AI Filmmaking Masterclass & private AI classes',intro:'Go from your first story idea to a finished short film in eight weeks of private live training, or book a focused AI lesson.',masterclass:true},
 {icon:Users,tag:'TEAM WORKSHOP',title:'Team AI training',intro:'Practical workshops tailored to your team, tools and goals.',deliver:['Choose a relevant workflow, support or creative problem','Guided walkthrough and hands-on practice','Typical two-hour session for up to eight people','Take-home guide and agreed learning outcomes'],tools:['AI literacy','Workflow design','Prompting','Responsible AI use'],price:'Custom quote',action:'Discuss team training'},
 {icon:Compass,tag:'ADVISORY · 60 MINUTES',title:'Technical & product consulting',intro:'Get an independent perspective on a technical problem, product plan or business process.',deliver:['Requirements and integration review','Product strategy, MVP scoping and technical options','Automation opportunities and implementation priorities','Written priorities after the session'],tools:['Product strategy','SaaS','Fintech','Automation','Technical delivery'],price:'€150 / session',action:'Book an introductory call'}
, {icon:PenTool,tag:'PRODUCT DESIGN',title:'Mobile UI/UX, templates & app screenshots',intro:'Give customers a clear path through your app and show them why to try it before they download.',deliver:['User flows, wireframes, mobile screens and clickable prototypes','Responsive website templates, product pages and dashboards','App store screenshot sets, launch graphics and editable social templates','Design notes covering empty states, errors and handover to engineering'],tools:['UI design','UX writing','Prototyping','Responsive layouts','App screenshots'],proof:'Try the finance, booking and retail samples, then turn a screen into a launch poster, an app listing or a social post.',action:'Discuss a design'}
];

// IDs match the existing #offer0 … #offer9 routes, independent of display order.
const categories = [
  { title: 'Engineering & product', roles: [
    { id: 0, role: 'Web & mobile development', skills: 'Websites, mobile apps & SaaS' },
    { id: 9, role: 'UI/UX & graphic design', skills: 'Templates, prototypes & screenshot design' },
    { id: 1, role: 'Workflow automation', skills: 'AI workflows, APIs & integrations' },
    { id: 8, role: 'Product consulting', skills: 'Product strategy & technical reviews' },
  ]},
  { title: 'Customer experience', roles: [
    { id: 2, role: 'Technical support', skills: 'Payments, troubleshooting & onboarding' },
    { id: 3, role: 'Commercial services', skills: 'Sales, account management & retention' },
    { id: 4, role: 'Documentation', skills: 'API guides, help articles & product copy' },
  ]},
  { title: 'Creative work & training', roles: [
    { id: 5, role: 'Creative production', skills: 'Short films, explainers & social video' },
    { id: 6, role: 'Private classes', skills: 'Masterclass & private AI lessons' },
    { id: 7, role: 'Workshops', skills: 'Hands-on workshops for teams' },
  ]},
];

export function RoleDirectory() {
  return <div className="roleDirectory">
    {categories.map(({ title, roles }) =>
      <div className="roleGroup" key={title}>
        <h3>{title}</h3>
        <div className="homeServices">
          {roles.map(({id, role, skills}) => {
            const Icon = offers[id].icon;
            return <a key={id} href={'#offer'+id}>
              <Icon aria-hidden="true"/>
              <span><strong>{role}</strong><span className="roleSkills">{skills}</span></span>
              <ArrowUpRight aria-hidden="true"/>
            </a>;
          })}
        </div>
      </div>
    )}
    <a className="roleChannel" href="https://www.youtube.com/@iamjaneezy" target="_blank" rel="noopener noreferrer">
      <Youtube aria-hidden="true"/> Janeezy on YouTube <ArrowUpRight aria-hidden="true"/>
    </a>
  </div>;
}

const fiverrServices = {"1":"https://www.fiverr.com/janeezy1/automate-your-business-workflows-and-connect-your-apps-using-apis","2":"https://www.fiverr.com/janeezy1/diagnose-and-fix-payment-api-and-webhook-issues","4":"https://www.fiverr.com/janeezy1/audit-your-saas-onboarding-and-rewrite-confusing-ux-copy","5":"https://www.fiverr.com/janeezy1/create-an-ai-product-explainer-or-short-video-ad-for-your-brand"};
const examples = {
 0:[['zesto','Build a custom order'],['lume','Book a table']],
 1:[['relay','Test a sales workflow'],['inbox','Try AI ticket routing'],['orders','Reconcile orders']],
 2:[['trace','Trace a failed webhook'],['inbox','Review support tickets']],
 3:[['relay','Route a sales enquiry']],
 9:[['zesto','Try the shop template'],['lume','Try restaurant booking']],
 4:[['play','Compare onboarding copy'],['trace','Explore a diagnostic report']],
 5:[['video','Watch a product explainer']],
 7:[['inbox','Try a classifier with human review']],
 8:[['play','Explore an onboarding audit']]
};
function ServiceCard({id:i,role,opened,setOpened}) {
  const o = offers[i];
  return <details className="serviceCard" id={'offer'+i} open={opened===i} onToggle={e=>{if(e.currentTarget.open)setOpened(i);else setOpened(prev=>prev===i?null:prev)}}><summary><span className="serviceIcon"><o.icon size={23} aria-hidden="true"/></span><span className="serviceSummary"><span className="serviceEyebrow roleTitle">{role}</span><strong>{o.title}</strong><span className="serviceTeaser">{o.intro}</span></span><span className="serviceExpand" aria-hidden="true"/></summary><div className="serviceBody"><div className="serviceEyebrow roleDetailTag">{o.tag}</div>{o.masterclass?<FilmmakingMasterclass/>:<><div className="serviceColumns"><div><h4>What I deliver</h4><ul className="deliverables">{o.deliver.map(x=><li key={x}><CheckCircle size={16} aria-hidden="true"/>{x}</li>)}</ul></div><div className="serviceProof"><span className="serviceEyebrow">{o.price?'ENGAGEMENT':'SELECTED EXPERIENCE'}</span><h4>{o.price||'Practical experience'}</h4>{o.proof&&<p>{o.proof}</p>}<div className="serviceTools">{o.tools.map(t=><span key={t}>{t}</span>)}</div></div></div>{examples[i]&&<div className="serviceSamples">{examples[i].map(([key,title])=><a key={key} href={'/demos/index.html#'+key}>{title}</a>)}</div>}{(i===0||i===9)&&<div className="serviceSamples"><a href="#studio-mobile">Explore mobile work samples</a><a href="#studio-design">Customise a screenshot template</a></div>}{i===3&&<div className="serviceSamples"><a href="/mobile/sales/index.html">Qualify a lead and draft a follow-up</a></div>}{(i===2||i===4)&&<div className="serviceSamples"><a href="/mobile/support/index.html">Read a help article, runbook and customer reply</a></div>}{i===1&&<div className="serviceSamples"><a href="/apps/northstar/index.html" target="_blank" rel="noopener noreferrer">Explore a delivery workflow <ArrowUpRight/></a></div>}{o.sample==='writing'&&<div className="serviceSamples"><a href="#writing">Read published essays and books <ArrowUpRight/></a><a href="/writing.html">View writing profile <ArrowUpRight/></a></div>}{o.sample==='creative'&&<div className="serviceSamples"><a href="https://www.youtube.com/@iamjaneezy" target="_blank" rel="noopener noreferrer">Janeezy on YouTube <ArrowUpRight/></a><a href="https://youtu.be/H_MQxokbUhA">Watch Did You Mean It? <ArrowUpRight/></a><a href="#youtube">Explore all channels <ArrowUpRight/></a><a href="/motion-workflow.gif">Workflow GIF <ArrowUpRight/></a><a href="/motion-idea.gif">Motion sample <ArrowUpRight/></a></div>}<div className="serviceActions"><a className="btn" href="#contact">{o.action} <ArrowRight/></a>{fiverrServices[i]&&<a className="jdFiverr" target="_blank" rel="noopener noreferrer" href={fiverrServices[i]}>View gig on Fiverr</a>}{!fiverrServices[i]&&<a className="jdFiverr" href="https://www.fiverr.com/janeezy1" target="_blank" rel="noopener noreferrer">Contact me on Fiverr</a>}{o.cv&&<a className="secondaryLink" href={'/cv-jane-'+o.cv+'.pdf'} download>Download CV <ArrowUpRight/></a>}{o.page&&<a className="secondaryLink" href={'/'+o.page+'.html'}>Career profile <ArrowUpRight/></a>}</div></>}</div></details>;
}

function selectedOffer() {
  const match=window.location.hash.match(/^#offer([0-9])$/);
  return match ? Number(match[1]) : null;
}

export default function ServiceStudio() {
  const [opened,setOpened]=React.useState(selectedOffer);
  React.useEffect(()=>{
    const sync=()=>setOpened(selectedOffer());
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  return <>
    {categories.map(({title,roles})=>
      <div className="serviceCategory" key={title}>
        <h3>{title}</h3>
        <div className="serviceGrid">
          {roles.map(({id,role})=>
            <ServiceCard key={id} id={id} role={role} opened={opened} setOpened={setOpened}/>
          )}
        </div>
      </div>
    )}
    <div className="serviceEnd"><div><span className="serviceEyebrow">PROJECT ENQUIRIES</span><h3>What’s taking up your team’s time?</h3><p>Show me one example and tell me what a good outcome looks like.</p></div><a className="btn" href="#contact">Choose a time <ArrowRight/></a></div>
  </>;
}

