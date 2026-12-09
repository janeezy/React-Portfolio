import React from 'react';
import { ArrowUpRight, Github, Linkedin, Youtube, Facebook, Sparkles } from 'lucide-react';

const profiles=[
 {name:'LinkedIn',detail:'Professional network',href:'https://www.linkedin.com/in/janeezy',icon:Linkedin,color:'#7cafff'},
 {name:'GitHub',detail:'Code & projects',href:'https://github.com/janeezy',icon:Github,color:'#e6e9f2'},
 {name:'X',detail:'Ideas & conversations',href:'https://x.com/iamjaneezy',icon:XMark,color:'#e6e9f2'},
 {name:'Threads',detail:'Daily conversations',href:'https://www.threads.com/@iam_janeezy',icon:ThreadsMark,color:'#e6e9f2'},
 {name:'YouTube',detail:'Films & channels',href:'#youtube',icon:Youtube,color:'#ff8f9b'},
 {name:'Substack',detail:'Essays & newsletter',href:'https://janeezyofficial.substack.com/',icon:SubstackMark,color:'#ffb38b'},
 {name:'Facebook',detail:'Creative community',href:'https://www.facebook.com/JaneezyOfficialBeats',icon:Facebook,color:'#8aaeff'}
];
function XMark(){return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3h4.8L20 21h-4.8L4 3Zm16 0L4 21" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>}
function ThreadsMark(){return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 9c-.8-4.2-3.5-6.3-7.9-6.3C6.5 2.7 3.4 6.4 3.4 12s3.2 9.3 8.7 9.3c4.5 0 7.7-2.6 7.7-6.1 0-3.7-3-5.3-6.8-5.3-3.2 0-5.2 1.2-5.2 3.4 0 1.7 1.4 2.8 3.3 2.8 3.2 0 4.7-2.3 4.7-6.1 0-3-1.6-4.3-3.9-4.3-1.7 0-2.8.6-3.6 1.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function SubstackMark(){return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3h16M4 7h16M4 11h16v10l-8-4.5L4 21V11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/></svg>}
export function SocialDock(){return <div className="socialDock" aria-label="Follow and connect with Jane"><div className="socialDockLabel"><span className="socialDot" aria-hidden="true"/><strong>Find me online</strong><span>Connect, follow or subscribe.</span></div><div className="socialDockLinks">{profiles.map(({name,detail,href,icon:Icon,color})=><a className="socialTile" href={href} key={name} title={detail} aria-label={name+' — '+detail} style={{'--social-color':color}} {...(href.startsWith('https:')?{target:'_blank',rel:'noopener noreferrer'}:{})}><Icon aria-hidden="true"/><span>{name}</span><ArrowUpRight className="socialArrow" aria-hidden="true"/></a>)}</div></div>}
export function PortraitStage(){
 const ref=React.useRef(null);
 const move=e=>{if(e.pointerType!=='mouse'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const node=ref.current;if(!node)return;const r=node.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;node.style.setProperty('--tilt-x',(-y*5).toFixed(2)+'deg');node.style.setProperty('--tilt-y',(x*5).toFixed(2)+'deg');};
 const reset=()=>{ref.current?.style.setProperty('--tilt-x','0deg');ref.current?.style.setProperty('--tilt-y','0deg');};
 return <div className="portraitStage"><div className="portraitOrbitLine" aria-hidden="true"/><div className="portraitOrbitLine second" aria-hidden="true"/><figure ref={ref} className="experiencePortrait" onPointerMove={move} onPointerLeave={reset}><div className="portraitImage"><img src="/IMG.png" alt="Jane Duru" fetchPriority="high"/><div className="portraitLight" aria-hidden="true"/></div><figcaption className="portraitSignature"><div><strong>Jane Duru</strong><span>Engineer · Consultant · Creator</span></div><span className="portraitStamp" aria-hidden="true"><Sparkles size={18}/></span></figcaption></figure><figure className="experiencePortrait secondPortrait"><div className="portraitImage"><img src="/Img2.png" alt="Jane Duru, product builder" loading="eager"/></div><figcaption className="portraitSignature"><div><strong>Product builder</strong><span>Web · Mobile · Automation</span></div></figcaption></figure><span className="portraitLocation"><span/> LISBON / WORLDWIDE</span></div>
}
export function CinemaIntro({onClose}){
 const closeRef=React.useRef(null);
 React.useEffect(()=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)closeRef.current?.focus({preventScroll:true});},[]);
 return <div className="jdIntro experienceIntro" role="dialog" aria-label="Jane Duru portfolio introduction"><div className="introAura" aria-hidden="true"/><div className="cinemaGrid" aria-hidden="true"/><div className="cinemaOrbit one" aria-hidden="true"/><div className="cinemaOrbit two" aria-hidden="true"/><div className="cinemaOrbit three" aria-hidden="true"/><div className="cinemaCorner" aria-hidden="true">JD / DIGITAL PORTFOLIO</div><div className="introContent"><img className="cinemaMark" src="/jd-brand-20261208.svg" alt="JD"/><div className="introName">JANE DURU</div><div className="introTag">BUILD · AUTOMATE · CREATE</div><div className="introMeter" aria-hidden="true"><i/></div></div><button ref={closeRef} type="button" className="introDismiss" onClick={onClose}>Skip intro <ArrowUpRight aria-hidden="true"/></button></div>
}
