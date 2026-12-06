import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Heart, Coffee, Github, Linkedin, Youtube, Menu, X as CloseIcon, Workflow, Code2, CreditCard } from 'lucide-react';
import './PortfolioHierarchy.css';
import BooksShelf from './BooksShelf';

const links = {
  calendar: 'https://calendly.com/janeezyofficial/30min',
  email: 'mailto:janeezyofficial@gmail.com?subject=Working%20with%20Jane%20Duru',
  stripe: 'https://buy.stripe.com/4gMeVe3vqe2AfMdbXK0x200',
  linkedin: 'https://www.linkedin.com/in/janeezy',
  github: 'https://github.com/janeezy',
  x: 'https://x.com/iamjaneezy',
  youtube: 'https://www.youtube.com/@Iamjaneezy',
  coffee: 'https://buymeacoffee.com/janeezyoffb',
  substack: 'https://janeezyofficial.substack.com/',
  affirm: 'https://www.youtube.com/@iaffirmitnow',
  riddle: 'https://www.youtube.com/@theriddleplayground',
  membership: 'https://iamjaneezystore.gumroad.com/l/janeezy?layout=profile',
  post: 'https://x.com/iamjaneezy/status/2128420606093697471'
};
const nav = [['services','Expertise'],['work','Products'],['writing','Insights'],['about','About'],['youtube','Creative work']];
const capabilities = [
  { icon: Workflow, title: 'AI & workflow automation', desc: 'Replace repetitive operations with reliable workflows, routing, reporting and AI-assisted tools.', tags: ['Business processes','Integrations','Support operations'] },
  { icon: Code2, title: 'Product engineering', desc: 'Design, build and ship web and mobile applications, internal tools and SaaS MVPs.', tags: ['Frontend & mobile','Product discovery','Testing & delivery'] },
  { icon: CreditCard, title: 'Fintech & technical solutions', desc: 'Investigate payment and API issues, improve merchant experiences and connect customers with engineering.', tags: ['Payments','Technical enablement','API troubleshooting'] }
];
const channels = [
  { id: 'janeezy', name: 'Janeezy', type: 'FILM & COMMENTARY', desc: 'Cinematic stories about AI, work, money and being human.', href: links.youtube },
  { id: 'riddle-channel', name: 'The Riddle Playground', type: 'INTERACTIVE ENTERTAINMENT', desc: 'Original riddles, animated characters and playful problem-solving.', href: links.riddle },
  { id: 'i-affirm-it-now', name: 'I Affirm It Now', type: 'MUSIC & AFFIRMATIONS', desc: 'Original music for confidence, abundance and personal growth.', href: links.affirm }
];
const stack = ['React','React Native','Next.js','TypeScript','JavaScript','Expo','Tailwind CSS','REST APIs','Webhooks','Git','CI/CD','QA & testing','Jira','Confluence'];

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
    <a href={links.substack} target="_blank" rel="noreferrer">Substack</a>
  </div>;
}
function Heading({eyebrow, title, description}) {
  return <header><div><small>{eyebrow}</small><h2>{title}</h2></div>{description && <p>{description}</p>}</header>;
}
export default function PortfolioV2() {
  const [email,setEmail] = useState('');
  const [status,setStatus] = useState('idle');
  const [menuOpen,setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const reveal = (i=0) => reduceMotion ? {} : {initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:true,amount:0.12},transition:{duration:.48,delay:Math.min(i*.07,.18),ease:[.22,1,.36,1]}};
  useEffect(() => {
    if (!menuOpen) return;
    const close = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown',close);
    return () => window.removeEventListener('keydown',close);
  },[menuOpen]);
  const join = async e => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    try {
      const r = await fetch('https://formsubmit.co/ajax/zemiolabs@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email,product:'AfterFight early access',_subject:'AfterFight early access',_captcha:'false'})});
      if(!r.ok) throw new Error('Waitlist request failed');
      setEmail('');setStatus('success');
    } catch {setStatus('error');}
  };
  return <main className="v2" id="top">
    <a className="skip" href="#services">Skip to expertise</a>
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
      <motion.div {...(reduceMotion?{}:{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.55}})}>
        <span className="name">Jane Duru · Co-founder, Zemio Labs</span>
        <span className="eyebrow">Software engineering · AI automation · fintech</span>
        <h1>I build things<br/><em>people use.</em></h1>
        <p className="lede">I turn complex business problems into practical software, from web and mobile products to automation and payment solutions.</p>
        <div className="availability"><i aria-hidden="true"/> Lisbon, Portugal · Open to remote roles, contracts &amp; consulting</div>
        <div className="actions"><External className="pill dark" href={links.calendar}>Work with me</External><a className="pill" href="#work">Explore my products ↓</a></div>
        <Socials/>
      </motion.div>
      <motion.div className="portrait" {...(reduceMotion?{}:{initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.65,delay:.1}})}>
        <img src="/IMG.png" alt="Jane Duru" fetchPriority="high"/>
        <div className="portraitCaption"><span>Engineer. Founder. Writer.</span><span>Lisbon · Worldwide</span></div>
      </motion.div>
    </section>

    <div className="proofStrip shell" aria-label="Selected career evidence">
      <div><strong>60+</strong><span>Automations designed and delivered</span></div>
      <div><strong>iOS + Android</strong><span>Shipped products with real users</span></div>
      <div><strong>Fintech + SaaS</strong><span>Cross-functional technical experience</span></div>
    </div>

    <section className="section" id="services">
      <Heading eyebrow="01 / Work with me" title="Where I make an impact." description="Engineering and operational expertise for companies building better products and systems."/>
      <div className="capGrid">{capabilities.map((c,i)=><motion.article className="capCard" key={c.title} {...reveal(i)}>
        <div className="capIcon"><c.icon size={23} aria-hidden="true"/></div><h3>{c.title}</h3><p>{c.desc}</p><Chips items={c.tags}/>
      </motion.article>)}</div>
      <div className="stack" id="expertise"><span className="kicker">Technical toolkit</span><Chips items={stack}/></div>
      <div className="workCta"><p>Employer and client details remain confidential.</p><External href={links.calendar}>Discuss a project or role</External></div>
    </section>

    <section className="section" id="work">
      <Heading eyebrow="02 / Selected products" title="From ideas to execution." description="Shipped work, experiments and products in development."/>
      <div className="productGrid">
        <motion.article className="productCard run" {...reveal()}>
          <div><span className="kicker">Current exploration · Zemio Labs</span><h3>Runveriq</h3><p>Developer tooling to surface the hidden costs of repeated AI coding loops and help teams understand where their budget goes.</p><Chips items={['Developer tools','AI economics','Cost visibility']}/></div>
          <div className="runArt" aria-hidden="true"><div className="signal"><span>AI coding loops</span><span>↻</span></div><div className="bar"><i/></div><div className="signal"><span>Cost visibility</span><span>↗</span></div><div className="bar"><i/></div><small style={{color:'#bcc4b9'}}>Concept illustration · not live metrics</small></div>
        </motion.article>
        <motion.article className="productCard riddle" {...reveal(1)}><span className="kicker">Creative product · In development</span><h3>The Riddle Playground</h3><p>Riddles, published books and animated characters, with an interactive web experience in development.</p><Chips items={['Edutainment','Interactive web']}/><External href={links.riddle}>Explore the channel</External></motion.article>
        <motion.article className="productCard after" {...reveal(2)}><div className="garden" aria-hidden="true"><span>✿</span><span>❀</span><span>✦</span></div><span className="kicker">Early access · Zemio Labs</span><h3>AfterFight</h3><p>A relationship product designed to help couples reconnect after difficult moments.</p><details className="waitlist"><summary>Join the early access list</summary><form onSubmit={join}><input aria-label="Email address for AfterFight waitlist" required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address"/><button disabled={status==='loading'}>{status==='loading'?'Joining…':'Join waitlist'}</button></form><div className="formNote" role="status">{status==='success'?"You’re on the early list.":status==='error'?'Please try again.':''}</div></details></motion.article>
        <motion.article className="productCard ohh" {...reveal()}><div><span className="kicker">Shipped · Closed</span><h3>Ohh</h3><Chips items={['iOS','Android','Revenue']}/></div><p>A consumer relationship app launched on both mobile platforms, acquired users and earned revenue before we closed it. Building includes knowing when to move on.</p></motion.article>
      </div>
    </section>

    <section className="section" id="writing">
      <Heading eyebrow="03 / Writing & perspectives" title="Ideas worth questioning."/>
      <div className="insightGrid">
        <motion.article className="insightCard xpost" id="featured-x" {...reveal()}>
          <div><span className="kicker">Featured perspective · X</span><h3>The real cost of AI coding.</h3><p>Why repeated coding attempts, token consumption and hidden costs deserve a closer look.</p><div className="metrics"><div><strong>71,840</strong><span>views</span></div><div><strong>1,267</strong><span>likes</span></div></div><div className="snapshot">Engagement snapshot · 5 December 2026</div></div>
          <External className="pill acid" href={links.post}>Read the original post</External>
        </motion.article>
        <motion.article className="insightCard" {...reveal(1)}><div><span className="kicker">Substack · Essays</span><h3>The Uncomfortable Question.</h3><p>Independent writing on technology, startups, money, relationships, human behaviour and the systems shaping our lives.</p></div><External className="pill dark" href={links.substack}>Read &amp; subscribe</External></motion.article>
      </div>
    </section>

    <section className="section" id="about">
      <motion.div className="aboutGrid" {...reveal()}><img src="/Img2.png" alt="Jane Duru" loading="lazy"/><div><span className="kicker">04 / About me</span><h2>More than one discipline.</h2><p>My path through medical studies, finance and technology taught me to see the people, business decisions and systems behind a technical problem. Today, I bring that perspective to engineering and building products at Zemio Labs.</p></div></motion.div>
      <div className="contactPanel" id="contact"><div><span className="kicker">Let's work together</span><h2>Have a problem worth solving?</h2><p>I'm open to engineering roles, automation engagements, fintech and SaaS technical solutions, product collaborations and speaking opportunities.</p></div><div className="contactActions"><External className="pill dark" href={links.calendar}>Book a 30-minute call</External><a className="pill" href={links.email}><Mail size={16}/> Email Jane</a></div></div>
    </section>

    <section className="section" id="youtube">
      <Heading eyebrow="05 / Creative work" title="Beyond the code." description="Three independent channels exploring ideas through film, play and music."/>
      <div className="channelGrid">{channels.map((c,i)=><motion.article id={c.id} className="channelCard" key={c.id} {...reveal(i)}><span className="kicker"><Youtube size={15} style={{verticalAlign:'middle',marginRight:5}} aria-hidden="true"/>{c.type}</span><h3>{c.name}</h3><p>{c.desc}</p><External href={c.href}>Watch on YouTube</External></motion.article>)}</div>
    </section>

    <BooksShelf/>

    <section className="supportBlock" id="support">
      <div className="shell supportGrid">
        <div><span className="kicker">Independent work</span><h2>Support what I build.</h2><p>Help fund new products, films, writing and experiments.</p><div className="actions"><External className="pill" href={links.coffee}><Coffee size={16}/> Buy me a coffee</External><External className="pill dark" href={links.stripe}><Heart size={16}/> Monthly support</External></div></div>
        <div><span className="kicker">Private membership</span><h2>Jane’s Inner Circle.</h2><p>Insights for builders and creators. €12+ per month, with a one-week free trial.</p><External href={links.membership}>Join the Inner Circle</External></div>
      </div>
    </section>
    <footer className="shell"><a className="jd" href="#top">JD<span>.</span></a><Socials/><span>Jane Duru © 2026</span></footer>
  </main>;
}
