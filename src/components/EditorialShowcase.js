import React from 'react';
import { Link2, Mail } from 'lucide-react';

const publication='https://janeezyofficial.substack.com/';
const profiles={X:'https://x.com/iamjaneezy',Threads:'https://www.threads.com/@iam_janeezy'};
const pieces=[
 ['Substack','Work & money','19 Dec 2026','Everyone Wants to Replace Workers. Nobody Is Asking Who Will Buy the Products.','We are building an economy that increasingly wants human beings as customers but not as employees.','everyone-wants-to-replace-workers',true,true],
 ['X','Engineering','3 Dec 2026','Who pays for the AI coding loop?','Stop selling us the illusion of productivity.','https://x.com/iamjaneezy/status/2128420606093697471',true,false,'75K views on 9 Dec 2026'],
 ['Threads','Work & money','6 Dec 2026','The economics of replacing people with AI','A salary is a cost to one business and a customer’s spending money to another. What happens when that salary disappears?','https://www.threads.com/@iam_janeezy/post/DgnAFe2CCqf',false,false,'17.9K views on 9 Dec 2026'],
 ['Substack','Society','24 Dec 2026','We Were Promised a Better Life. Why Are We All So Exhausted?','Humanity has become remarkably good at making life more efficient and remarkably bad at making it worth living.','we-were-promised-a-better-life-why',true,true],
 ['Threads','Relationships','6 Dec 2026','When extraordinary effort becomes expected','If you always go out of your way for someone, what happens the first time you can’t?','https://www.threads.com/@iam_janeezy/post/Dgl4X7YCJDJ'],
 ['Substack','Love & technology','13 Dec 2026','Is It Cheating If Your Partner Prefers Your AI Clone?','Imagine calling your girlfriend and hearing her say, “Can you put the other you on the phone?”','is-it-cheating-if-your-partner-prefers',true],
 ['X','Technology & humanity','6 Dec 2026','Is our value measured by what we earn?','What does it say about us if a machine can change how much we think a person is worth?','https://x.com/iamjaneezy/status/2129426302058820065'],
 ['Substack','Practical guides','9 Dec 2026','Give Yourself 365 Hours','Imagine dedicating just one hour every day to learning a new skill.','give-yourself-365-hours-how-to-use',true,true],
 ['Substack','Relationships','7 Dec 2026','Love Is Not Enough','You can genuinely love someone and still be a terrible partner to them.','love-is-not-enough-what-nobody-tells',true,true],
 ['X','Society','26 Nov 2026','What kind of world are we leaving behind?','On the responsibility we have to make the world safer for the children who will inherit it.','https://x.com/iamjaneezy/status/2125906311065841907'],
 ['Substack','AI & power','27 Dec 2026','AI Won’t Resign. Who Becomes Less Necessary?','An AI agent doesn’t negotiate its salary.','ai-wont-resign-who-becomes-less-necessary',true]
].map(([platform,topic,date,title,excerpt,path,quote,paid,views])=>({platform,topic,date,title,excerpt,quote,paid,views,href:platform==='Substack'?publication+'p/'+path:path}));
const outside={target:'_blank',rel:'noopener noreferrer'};
function Byline(){return <div className="jdByline"><img src="/demos/media/jane.webp" alt="" width="42" height="42" loading="lazy"/><div><strong>Jane Duru</strong><span>Writer, software engineer &amp; founder</span></div></div>}
function LeadEssay(){
 const essay=pieces[0];
 return <article className="jdEssay">
  <a className="jdIllustration" href={essay.href} {...outside} aria-label="Read the featured essay on Substack"><img alt="An industrial robot holding an empty shopping cart" width="1100" height="733" loading="lazy" src="/jd-essay-work.webp"/></a>
  <div className="jdEssayCopy">
   <div className="jdDateline">Substack · Featured essay · {essay.date}</div>
   <h3><a href={essay.href} {...outside}>{essay.title}</a></h3>
   <blockquote>“{essay.excerpt}”</blockquote>
   <Byline/>
   <div className="jdTextLinks"><a href={essay.href} {...outside}>Read on Substack</a><a href={pieces[2].href} {...outside}>Related Threads post</a></div>
   <span className="jdAccess">Subscriber essay · Preview available</span>
  </div>
 </article>
}
function Piece({p}){
 return <article className="jdPiece">
  <div className="jdDateline">{p.platform} · {p.topic}</div>
  <h4><a href={p.href} {...outside}>{p.title}</a></h4>
  {p.quote?<blockquote>“{p.excerpt}”</blockquote>:<p>{p.excerpt}</p>}
  <div className="jdPieceFoot"><a href={p.href} {...outside}>{p.paid?'Preview':'Read'} on {p.platform}</a><span>{p.views||p.date}</span></div>
 </article>
}
export function EditorialShowcase({compact=false}){
 const [filter,setFilter]=React.useState('Highlights');
 const featured=filter==='Highlights';
 const list=compact?pieces.slice(1,3):featured?pieces.slice(1):pieces.filter(p=>p.platform===filter);
 return <div className="jdJournal">
  {!compact&&<><p className="jdWritingNote">I build software for a living. I also write about who gets paid, who gets replaced and what happens when your girlfriend prefers your AI clone.</p>
  <div className="jdChoices" role="group" aria-label="Choose a publication">{['Highlights','Substack','X','Threads'].map(t=><button type="button" className="jdTab" aria-pressed={filter===t} key={t} onClick={()=>setFilter(t)}>{t}</button>)}</div></>}
  {featured&&<LeadEssay/>}
  <div className="jdPieces" aria-live="polite">{list.map(p=><Piece key={p.href} p={p}/>)}</div>
  <div className="jdSubscribe">
   <div><h3>The Uncomfortable Question</h3><p>Get my essays on technology, money and relationships in your inbox.</p></div>
   <a className="btn" href={publication+'subscribe'} {...outside}><Mail size={18} aria-hidden="true"/> Subscribe on Substack</a>
  </div>
  <div className="jdFollow"><a href={publication+'archive'} {...outside}>Essay archive</a><a href={profiles.X} {...outside}>X · @iamjaneezy</a><a href={profiles.Threads} {...outside}>Threads · @iam_janeezy</a>{compact?<a href="#writing">All writing &amp; books</a>:<><a href="https://www.facebook.com/JaneezyOfficialBeats" {...outside}>Facebook</a><a href="#youtube">YouTube</a></>}<a href="#offer4">Commission writing</a></div>
  {!compact&&<div className="jdCommission"><div><h3>Have a story or a product to explain?</h3><p>I write opinion pieces, technical articles, product guides and onboarding copy. <a href="/demos/index.html#play">See a before-and-after rewrite</a> or <a href="https://www.fiverr.com/janeezy1/audit-your-saas-onboarding-and-rewrite-confusing-ux-copy" {...outside}>book a UX writing audit on Fiverr</a>.</p></div><a className="btn" href="#contact">Discuss a writing project</a></div>}
 </div>
}
export function SharePortfolio(){const [status,setStatus]=React.useState('');const url='https://www.janeduru.site/';const copy=async()=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);setStatus('Portfolio link copied.');return}}catch{}setStatus('Copy this link: '+url)};return <div className="portfolioShare"><button type="button" className="replayIntro" onClick={copy}><Link2 size={16}/> Copy portfolio link</button><span className="shareStatus" role="status">{status}</span></div>}

