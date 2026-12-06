import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight, Mail, Heart, Coffee, Github, Linkedin, Youtube, Menu, X as CloseIcon, Workflow, Code2, Headphones, FileText, Video, TrendingUp } from 'lucide-react';
import './PortfolioHierarchy.css';
import './PortfolioStudio.css';
import BooksShelf from './BooksShelf';
import EvidenceStudio from './EvidenceStudio';
import './PortfolioEditorial.css';
import ProductWaitlist from './ProductWaitlist';
import './PortfolioElectric.css';
import './PortfolioSignature.css';

const links = {
  calendar: 'https://calendly.com/janeezyofficial/30min',
  email: 'mailto:janeezyofficial@gmail.com?subject=Working%20with%20Jane%20Duru',
  stripe: 'https://buy.stripe.com/4gMeVe3vqe2AfMdbXK0x200',
  linkedin: 'https://www.linkedin.com/in/janeezy',
  github: 'https://github.com/janeezy',
  x: 'https://x.com/iamjaneezy',
  threads: 'https://www.threads.com/@iam_janeezy',
  youtube: 'https://www.youtube.com/@Iamjaneezy',
  coffee: 'https://buymeacoffee.com/janeezyoffb',
  substack: 'https://janeezyofficial.substack.com/',
  subscribe: 'https://janeezyofficial.substack.com/subscribe',
  featuredArticle: 'https://janeezyofficial.substack.com/p/ai-is-making-us-more-productive-so',
  affirm: 'https://www.youtube.com/@iaffirmitnow',
  riddle: 'https://www.youtube.com/@theriddleplayground',
  riddleTikTok: 'https://www.tiktok.com/@theriddleplayground',
  riddleBooks: 'https://www.amazon.com/s?k=The+Riddle+Playground+Storytimes+Day',
  membership: 'https://iamjaneezystore.gumroad.com/l/janeezy?layout=profile',
  post: 'https://x.com/iamjaneezy/status/2128420606093697471'
};
const nav = [['services','Expertise'],['evidence','Portfolio'],['experience','CVs'],['engagements','Consulting'],['work','Ventures'],['writing','Writing'],['youtube','Creative studio']];
const capabilities = [
  { icon: Code2, title:'Frontend & Mobile App Development', desc:'Build responsive websites, mobile applications, SaaS products, dashboards and MVPs from design to deployment.', tags:['React & Next.js','React Native & Expo','TypeScript','UI/UX & API integration'], sample:'frontend', cv:'frontend', group:'build' },
  { icon: Headphones, title:'Technical & Customer Support', desc:'Troubleshoot APIs and payments, investigate incidents, resolve customer issues and lead customer onboarding, enablement and support operations.', tags:['Technical support','Customer support & enablement','Incident management','Fintech & payments'], sample:'enablement', cv:'support', group:'customers' },
  { icon: Workflow, title:'AI & Workflow Automation', desc:'Design and implement intelligent workflows, business automations and integrations that simplify operations and remove repetitive manual work.', tags:['AI-assisted automation','Workflow design','Webhooks & integrations','Process improvement'], sample:'automation', cv:'automation', group:'automation' },
  { icon: TrendingUp, title:'Sales & Customer Success', desc:'Convert prospects, manage accounts and grow customer relationships through consultative selling, retention, onboarding and business development.', tags:['Sales representative','Lead generation & conversion','Account management','Retention & upselling'], sample:'sales', cv:'commercial', group:'growth' },
  { icon: FileText, title:'Technical & Content Writing', desc:'Turn complex ideas into clear API documentation, product guides, SOPs, knowledge bases, articles and customer-facing communications.', tags:['Technical documentation','UX writing','Tutorials & guides','Editorial content'], sample:'writing', cv:'writing', group:'writing' },
  { icon: Video, title:'AI Content Creation & Video Production', desc:'Create AI-assisted films, videos, animated GIFs, short-form content, scripts and visual stories for brands and digital audiences.', tags:['AI filmmaking','Video editing','Animation & GIFs','Storyboarding'], sample:'creative', cv:'creative', group:'create' }
];
const channels = [
  { id: 'janeezy', name: 'Janeezy', type: 'FILM & COMMENTARY', desc: 'Cinematic stories about AI, work, money and being human.', href: links.youtube },
  { id: 'riddle-channel', name: 'The Riddle Playground', type: 'INTERACTIVE ENTERTAINMENT', desc: 'Original riddles, animated characters and playful problem-solving.', href: links.riddle },
  { id: 'i-affirm-it-now', name: 'I Affirm It Now', type: 'MUSIC & AFFIRMATIONS', desc: 'Original music for confidence, abundance and personal growth.', href: links.affirm }
];
const stack = ['React','React Native','Next.js','TypeScript','JavaScript','Expo','Tailwind CSS','REST APIs','Webhooks','Git','CI/CD','QA & testing','Jira','Confluence','Jira Service Management','Rovo','GitLab','Jest','React Testing Library','Figma','Supabase','Stripe','CapCut','AI filmmaking tools'];

function External({href, children, className = 'textLink'}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true"/></a>;
}
function Chips({items}) {
  return <ul className="chips">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Socials() {
  return <div className="socialrow" aria-label="Social profiles">
    <a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a>
    <a href={links.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>
    <a href={links.x} target="_blank" rel="noreferrer">X</a>
    <a href={links.threads} target="_blank" rel="noreferrer">Threads</a>
    <a href={links.substack} target="_blank" rel="noreferrer">Substack</a>
  </div>;
}
function Heading({eyebrow, title, description}) {
  return <header><div><small>{eyebrow}</small><h2>{title}</h2></div>{description && <p>{description}</p>}</header>;
}
export default function PortfolioV2() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [tickerPaused,setTickerPaused]=useState(false);
  const reduceMotion = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const [intro,setIntro] = useState(() => !window.location.hash);
  useEffect(() => {
    if (!intro || reduceMotion) return;
    const timer = window.setTimeout(() => setIntro(false), 2300);
    return () => window.clearTimeout(timer);
  },[intro,reduceMotion]);
  useEffect(() => {if (!intro || reduceMotion) return;const onKey = e => {if(e.key==='Escape')setIntro(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[intro,reduceMotion]);
  const reveal = (i=0) => reduceMotion ? {} : {initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:true,amount:0.12},transition:{duration:.48,delay:Math.min(i*.07,.18),ease:[.22,1,.36,1]}};
  useEffect(() => {
    if (!menuOpen) return;
    const close = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown',close);
    return () => window.removeEventListener('keydown',close);
  },[menuOpen]);
  return <main className="v2 signature" id="top">
    <a className="skip" href="#services">Skip to expertise</a>
    <AnimatePresence>{intro && !reduceMotion && <motion.div className="studioIntro" key="studio-intro" exit={{opacity:0,scale:1.04}} transition={{duration:.38,ease:'easeInOut'}}><div className="introHalo"/><div className="introGrain"/><span className="introCorner top">JD / DIGITAL STUDIO</span><span className="introCorner bottom">ENGINEER · CREATE · ENABLE</span><div className="introOrbit" aria-hidden="true"/><div className="introOrbit two" aria-hidden="true"/><motion.div className="introCenter" initial={{opacity:0,scale:.9,y:18}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.55,ease:[.22,1,.36,1]}}><div className="introMark">JD<span>.</span></div><div className="introName">Jane Duru</div><motion.div className="introWords" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.6,duration:.5}}>BUILD WHAT MATTERS.</motion.div><div className="introLine"/></motion.div><button className="introSkip" onClick={()=>setIntro(false)}>Skip intro</button></motion.div>}</AnimatePresence>
    {!reduceMotion && <motion.div className="scrollProgress" aria-hidden="true" style={{scaleX:scrollYProgress}}/>}
    <div className="navBar">
      <nav className="shell" aria-label="Main navigation">
        <a className="jd" href="#top" aria-label="Jane Duru, home">JD<span>.</span></a>
        <div className="links">{nav.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</div>
        <External className="pill dark navConsult" href={links.calendar}>Work with me</External>
        <button className="menuBtn" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<CloseIcon size={25}/>:<Menu size={25}/>}</button>
        {menuOpen && <div className="mobileMenu" id="mobile-menu">{[...nav,['books','Books'],['support','Support']].map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="pill dark" href={links.calendar} target="_blank" rel="noreferrer" onClick={()=>setMenuOpen(false)}>Work with me <ArrowUpRight size={15}/></a></div>}
      </nav>
    </div>

    <section className="hero shell" aria-label="Introduction">
      <motion.div {...(reduceMotion?{}:{initial:{opacity:0,y:22},animate:{opacity:intro?0:1,y:intro?22:0},transition:{duration:.65,ease:[.22,1,.36,1]}})}>
        <span className="name">JANE DURU <span className="nameDot">✳</span> CO-FOUNDER, ZEMIO LABS</span>
        <span className="eyebrow">Software engineer · Automation consultant · Customer enablement · Commercial & creative specialist</span>
        <h1>Build better.<br/>Work smarter.<br/><em>Make it matter.</em></h1>
        <p className="lede">I help businesses build better products, support and enable customers, automate operations, grow revenue and communicate complex ideas clearly.</p>
        <div className="roleRail" aria-label="Areas of expertise">{['Web & mobile development','Technical & customer support','Workflow automation','Sales & customer success','Technical writing','AI content creation'].map(role=><span key={role}>{role}</span>)}</div>
        <div className="availability"><i aria-hidden="true"/> Lisbon, Portugal · Open to remote roles, contracts &amp; consulting</div>
        <div className="actions"><External className="pill dark" href={links.calendar}>Work with me</External><a className="pill" href="#evidence">See my work in action ↓</a></div>
        <Socials/><a className="heroNewsletter" href={links.subscribe} target="_blank" rel="noreferrer"><Mail size={16}/> Subscribe to my newsletter <ArrowUpRight size={14}/></a>{!reduceMotion&&<button className="replayIntro" onClick={()=>setIntro(true)}>↻ Replay cinematic intro</button>}
      </motion.div>
      <motion.div className="portrait" {...(reduceMotion?{}:{initial:{opacity:0,y:18},animate:{opacity:intro?0:1,y:intro?18:0},transition:{duration:.8,delay:.08}})}>
        <div className="portraitFrame"><div className="portraitHalo" aria-hidden="true"/><img src="/IMG.png" alt="Jane Duru" fetchPriority="high"/><span className="portraitSpark" aria-hidden="true">✦</span></div>
        <div className="portraitCaption"><div><strong>Jane Duru</strong><span>Engineer · Founder · Creator</span></div><span className="portraitCoordinate">LISBON<br/>WORLDWIDE</span></div>
      </motion.div>
    </section>

    <div className={"pulseTicker "+(tickerPaused?"tickerPaused":"")}><div className="pulseTickerTrack" aria-hidden="true">{[0,1].map(i=><div key={i}>{["ENGINEER","AUTOMATE","DESIGN","WRITE","CREATE","CONSULT","SHIP"].map(word=><React.Fragment key={word}>{word}<b>✦</b></React.Fragment>)}</div>)}</div>{!reduceMotion&&<button className="tickerControl" onClick={()=>setTickerPaused(v=>!v)} aria-label={tickerPaused?"Resume moving skills banner":"Pause moving skills banner"}>{tickerPaused?"▶":"Ⅱ"}</button>}</div>
    <div className="proofStrip shell" aria-label="Selected career evidence">
      <div><strong>40+ live</strong><span>60+ automation initiatives including roadmap</span></div>
      <div><strong>iOS + Android</strong><span>Shipped products with real users</span></div>
      <div><strong>15+</strong><span>Technical documentation resources</span></div>
    </div>

    <div className="pathGrid shell" aria-label="Choose your path"><a href="#experience"><div>Recruiting Jane?<span>Experience &amp; downloadable CVs</span></div><ArrowUpRight size={20}/></a><a href="#engagements"><div>Need a consultant?<span>Automation, product &amp; technical services</span></div><ArrowUpRight size={20}/></a><a href="#youtube"><div>Commission creative work<span>Video, content &amp; motion</span></div><ArrowUpRight size={20}/></a></div>

    <section className="section audienceSection" id="writing" aria-labelledby="audience-title">
      <header><div><small>PUBLIC VOICE / WRITING &amp; CONVERSATION</small><h2 id="audience-title">Ideas that travel.</h2></div><p>I build technology, question the systems around it and share what I learn in public. Join the conversation or get the deeper story in your inbox.</p></header>
      <div className="audienceGrid">
        <motion.article className="audiencePost" id="featured-x" {...reveal()}>
          <div className="audienceLabel"><span className="audiencePlatform">𝕏</span><span>FEATURED POST · @Iamjaneezy</span><span className="audienceSpark" aria-hidden="true">✦</span></div>
          <h3>The real cost of AI coding.</h3>
          <blockquote>“The AI coding industry is becoming increasingly ridiculous.”</blockquote>
          <p>Every generation, review and correction costs tokens. My post questions whether AI is delivering genuine productivity or creating a new cycle of spending.</p>
          <div className="audienceNumbers"><div><strong>71,840</strong><span>Views</span></div><div><strong>1,267</strong><span>Likes</span></div></div>
          <small className="audienceDate">Engagement snapshot · 5 December 2026</small>
          <div className="audienceActions"><External className="pill acid" href={links.post}>Read the original post</External><External className="audienceFollow" href={links.x}>Follow me on X</External></div>
        </motion.article>
        <motion.article className="audienceNewsletter" {...reveal(1)}>
          <div className="audienceLabel"><span className="audiencePlatform"><Mail size={23}/></span><span>SUBSTACK · THE UNCOMFORTABLE QUESTION</span><span className="audienceSpark" aria-hidden="true">✷</span></div>
          <h3>Think deeper.<br/>Question more.</h3>
          <p>Essays on AI, money, startups, founder life, relationships, power and humanity. Independent thinking for curious people.</p>
          <a className="audienceArticle" href={links.featuredArticle} target="_blank" rel="noreferrer"><span>FEATURED ESSAY</span><strong>AI Is Making Us More Productive. So Why Are We Working Harder?</strong><span className="audienceRead">Read the essay <ArrowUpRight size={15}/></span></a>
          <div className="audienceActions"><External className="pill dark" href={links.subscribe}>Subscribe on Substack</External><External className="audienceFollow" href={links.substack}>Explore the publication</External></div>
        </motion.article>
        <motion.article className="audienceThreads" id="threads" {...reveal(2)}>
          <div className="threadsIdentity"><span className="threadsIcon" aria-hidden="true">@</span><div><span className="threadsKicker">THREADS · @iam_janeezy</span><h3>Let's talk about it.</h3></div></div>
          <p>Join my ongoing conversations about AI, money, work, startups, relationships and the things that make us human. Follow along, challenge an idea or share your perspective.</p>
          <External className="pill dark" href={links.threads}>Follow me on Threads</External>
        </motion.article>
      </div>
      <div className="audienceContact"><span><strong>Let's continue the conversation.</strong> Open to interviews, podcasts, editorial collaborations and speaking opportunities.</span><External className="pill dark" href={links.calendar}>Invite me to collaborate</External></div>
    </section>

    <section className="section" id="services">
      <Heading eyebrow="01 / Work with me" title="What I can do for you." description="Six distinct areas of expertise. Hire me for a role, a project or a consulting engagement."/>
      <div className="capGrid" aria-live="polite">{capabilities.map((c,i)=><motion.article className="capCard" data-group={c.group} key={c.title} {...reveal(i)}>
        <div className="capTop"><div className="capIcon"><c.icon size={23} aria-hidden="true"/></div><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span></div><h3>{c.title}</h3><p>{c.desc}</p><Chips items={c.tags}/><div className="capLinks"><a className="textLink" href={'#sample-'+c.sample}>Explore evidence <ArrowUpRight size={13}/></a><a className="textLink" href={'/cv-jane-'+c.cv+'.pdf'} download>Download CV <ArrowUpRight size={13}/></a></div>
      </motion.article>)}</div>
      <details className="stack" id="expertise"><summary><span className="kicker">Technical toolkit</span><span>Explore tools &amp; technologies</span></summary><Chips items={stack}/></details>
      <div className="workCta"><p>Available for remote roles, contract assignments, freelance projects and consulting, subject to agreed availability and existing commitments.</p><External href={links.calendar}>Discuss a project or role</External></div>
    </section>

    <EvidenceStudio/>

    <section className="section" id="work">
      <Heading eyebrow="03 / Selected products" title="From ideas to execution." description="Shipped work, experiments and products in development."/>
      <div className="productGrid">
        <motion.article className="productCard run" {...reveal()}>
          <div><span className="kicker">Zemio Labs · In development</span><h3>Runveriq</h3><div className="productState"><span><i/> In development</span></div><p>Developer tooling to surface the hidden costs of repeated AI coding loops and help teams understand where their budget goes.</p><Chips items={['Developer tools','AI economics','Cost visibility']}/><ProductWaitlist product="Runveriq"/></div>
          <div className="runArt" aria-hidden="true"><div className="signal"><span>AI coding loops</span><span>↻</span></div><div className="bar"><i/></div><div className="signal"><span>Cost visibility</span><span>↗</span></div><div className="bar"><i/></div><small style={{color:'#bcc4b9'}}>Concept illustration · not live metrics</small></div>
        </motion.article>
        <motion.article className="productCard riddle" {...reveal(1)}><span className="kicker">Interactive entertainment</span><h3>The Riddle Playground</h3><div className="productState"><span><i/> Web app in development</span><span className="live"><i/> Channels &amp; books live</span></div><div className="productVisual riddleArt" aria-hidden="true"><b>?</b><b>!</b></div><p>Original riddles, animated characters and three published books. The interactive web app is in development; the YouTube and TikTok channels and books are already live.</p><div className="productLinks"><External className="pill" href={links.riddle}>YouTube</External><External className="pill" href={links.riddleTikTok}>TikTok</External><External className="pill" href={links.riddleBooks}>Find books on Amazon</External></div><ProductWaitlist product="The Riddle Playground"/></motion.article>
        <motion.article className="productCard after" {...reveal(2)}><span className="kicker">Zemio Labs · In production</span><h3>AfterFight</h3><div className="productState"><span><i/> In production · pre-launch</span></div><div className="productVisual afterArt" aria-hidden="true"><span className="flower">✿</span><span className="flower">❀</span><span className="flower">✦</span><strong>Find your<br/>way back.</strong></div><p>A relationship product designed to help couples reconnect after difficult moments.</p><ProductWaitlist product="AfterFight"/></motion.article>
        <motion.article className="productCard ohh" {...reveal()}><div><span className="kicker">Shipped · Closed</span><h3>Ohh</h3><Chips items={['iOS','Android','Revenue']}/></div><p>A consumer relationship app launched on both mobile platforms, acquired users and earned revenue before we closed it. Building includes knowing when to move on.</p></motion.article>
      </div>
    </section>

    <section className="section" id="about">
      <motion.div className="aboutGrid" {...reveal()}><img src="/Img2.png" alt="Jane Duru" loading="lazy"/><div><span className="kicker">About me</span><h2>More than one discipline.</h2><p>My path through medical studies, finance and technology taught me to see the people, business decisions and systems behind a technical problem. Today, I bring that perspective to engineering and building products at Zemio Labs.</p></div></motion.div>
      <div className="contactPanel" id="contact"><div><span className="kicker">Let's work together</span><h2>Have a problem worth solving?</h2><p>Available for remote roles, contract assignments, freelance projects and consulting. Explore the six specialisations above to find the right fit.</p></div><div className="contactActions"><External className="pill dark" href={links.calendar}>Book a 30-minute call</External><a className="pill" href={links.email}><Mail size={16}/> Email Jane</a></div></div>
    </section>

    <section className="section" id="youtube">
      <Heading eyebrow="Creative work" title="Beyond the code." description="A creative portfolio across film, video editing, animated content, music and digital storytelling."/>
      <div className="channelGrid">{channels.map((c,i)=><motion.article id={c.id} className="channelCard" key={c.id} {...reveal(i)}><div className="channelVisual" aria-hidden="true"><span>{c.id==="janeezy"?"✳":c.id==="riddle-channel"?"?":"♫"}</span><i/><b>STUDIO / {String(i+1).padStart(2,"0")}</b></div><span className="kicker"><Youtube size={15} style={{verticalAlign:'middle',marginRight:5}} aria-hidden="true"/>{c.type}</span><h3>{c.name}</h3><p>{c.desc}</p><External href={c.href}>Watch on YouTube</External></motion.article>)}</div>
      <div className="creativeSample"><div><strong>Selected video work</strong><p>Browse my independent channels for full productions, short-form edits and original storytelling.</p><External href="https://youtu.be/miBDm8-smqY">Watch a selected music video</External></div><div><strong>Commission a production</strong><p>Explainers, animated GIFs, branded content, editing, scripts and visual storytelling.</p><External href={links.calendar}>Discuss a creative brief</External></div></div>
    </section>

    <BooksShelf/>

    <section className="supportBlock" id="support">
      <div className="shell supportGrid">
        <div><span className="kicker">Independent work</span><h2>Support what I build.</h2><p>Help fund new products, films, writing and experiments.</p><div className="actions"><External className="pill" href={links.coffee}><Coffee size={16}/> Buy me a coffee</External><External className="pill dark" href={links.stripe}><Heart size={16}/> Monthly support</External></div></div>
        <div><span className="kicker">Private membership</span><h2>Jane’s Inner Circle.</h2><p>Insights for builders and creators. €12+ per month, with a one-week free trial.</p><External href={links.membership}>Join the Inner Circle</External></div>
      </div>
    </section>
    <footer className="shell signatureFooter"><div><a className="jd" href="#top">JD<span>.</span></a><p>Build better. Make it matter.</p></div><Socials/><a className="backTop" href="#top">Back to top ↑</a><span>Jane Duru © 2026</span></footer>
  </main>;
}
