import React from 'react';
import { ArrowUpRight, CheckCircle, Film, GraduationCap, Clock } from 'lucide-react';

const modules=[
 ['Getting started with AI','Understand AI tools, how AI movies are made, and create your first short clip.'],
 ['Writing your movie','Develop an idea into a story, write dialogue and plan scenes.'],
 ['Creating characters','Create consistent characters and locations across scenes.'],
 ['Making cinematic scenes','Explore camera angles, movement, lighting and video generation.'],
 ['Voices, music and sound','Add dialogue, narration, lip-sync, sound effects and music.'],
 ['Editing your film','Assemble scenes, refine timing, add captions and export.'],
 ['Advanced movie making','Create action and multi-character scenes, troubleshoot AI mistakes and save credits.'],
 ['Finish and share your movie','Complete your short film, create a trailer and publish online.']
];
const included=['Two private 90-minute live classes each week','Practical assignments after lessons','Personal feedback and help troubleshooting','Class recordings and learning materials','Guidance on your final film project'];
export default function FilmmakingMasterclass(){
 const [curriculum,setCurriculum]=React.useState(false);
 return <div className="masterclass">
  <div className="masterHero"><div><span className="masterKicker"><Film size={15}/> ZEMIO LABS · CREATIVE EDUCATION</span><h3>AI Filmmaking Masterclass</h3><p>Learn to create your own AI movies, from your first idea to a finished film. No filmmaking experience required.</p><span className="masterInstructor"><GraduationCap size={17}/> Created &amp; taught by Jane Duru</span></div><div className="masterPrice"><span>STANDARD COURSE FEE</span><strong>€500</strong><small>Private live training</small><a className="btn" href="#contact">Discuss enrolment <ArrowUpRight size={15}/></a></div></div>
  <div className="masterStats" aria-label="Course at a glance">{[['8 weeks','Duration'],['16','Private live classes'],['24 hours','Live teaching'],['3–5 min','Final short film']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>
  <div className="masterDetails"><div><h4>What’s included</h4><ul className="deliverables">{included.map(x=><li key={x}><CheckCircle size={16} aria-hidden="true"/>{x}</li>)}</ul></div><div className="masterTools"><h4>Tools we may use</h4><div className="serviceTools">{['ChatGPT','OpenArt','Higgsfield','CapCut','DaVinci Resolve','Voice & audio tools'].map(t=><span key={t}>{t}</span>)}</div><p>We start with free or affordable options when possible. Paid subscriptions, AI credits, internet and equipment are not included.</p><p><strong>Certificate of Completion:</strong> awarded after attendance, required assignments and final film submission. Private training, not an accredited academic qualification.</p></div></div>
  <button className="masterCurriculumToggle" type="button" onClick={()=>setCurriculum(v=>!v)} aria-expanded={curriculum} aria-controls="masterCurriculum"><span><Clock size={17}/> Explore the 8-week curriculum</span><span aria-hidden="true">{curriculum?'−':'+'}</span></button>
  {curriculum&&<ol id="masterCurriculum" className="masterCurriculum">{modules.map(([title,desc],i)=><li key={title}><span className="masterWeek">WEEK {String(i+1).padStart(2,'0')}</span><div><h4>{title}</h4><p>{desc}</p></div></li>)}</ol>}
  <div className="masterOutcome"><div><strong>See what AI filmmaking can look like.</strong><p>Explore my original film, Did You Mean It?, or discover my creative channels.</p></div><a href="https://youtu.be/H_MQxokbUhA" target="_blank" rel="noopener noreferrer">Watch my film <ArrowUpRight size={15}/></a></div>
  <div className="masterPrivate"><span className="masterKicker">ALSO AVAILABLE · FOCUSED PRIVATE LESSONS</span><h4>One-to-one AI class</h4><p>Bring a specific task and we’ll build an example together, whether it’s AI prompting, workflow planning, AI-assisted development or creative production.</p><div className="masterPrivateBottom"><span>60 minutes · €120 / session</span><a className="secondaryLink" href="#contact">Discuss a private lesson <ArrowUpRight size={15}/></a></div></div>
 </div>
}
