import React from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, Copy, Headphones, Film, Mail, Play } from 'lucide-react';

export const channel = 'https://www.youtube.com/@iamjaneezy';
const email = 'janeezyofficial@gmail.com';
const external = { target: '_blank', rel: 'noopener noreferrer' };

export function YouTubeMark() {
  return <svg className="channelMark" aria-hidden="true" viewBox="0 0 28 20">
    <rect width="28" height="20" rx="6" fill="#ed101b" />
    <path d="M11 5.5V14.5L19 10Z" fill="white" />
  </svg>;
}

export function HeaderChannel() {
  return <a className="directChannel" href={channel} {...external} aria-label="Janeezy on YouTube">
    <YouTubeMark/> YouTube
  </a>;
}

export function Introduction() {
  return <div className="homeIntro">
    <small className="homeOverline"><span aria-hidden="true"/> Lisbon, Portugal · Working worldwide</small>
    <h1 className="clientTitle">
      <span className="headlineLine">I build apps and </span>
      <span className="headlineLine">automate the work </span>
      <span className="headlineLine"><em>behind them.</em></span>
    </h1>
    <p className="heroDescription">I’m <strong>Jane Duru</strong>, co-founder of <a href="https://x.com/zemiolabs" {...external}>Zemio Labs</a>. I help teams launch web and mobile products, fix payment issues and give customers better support.</p>
    <div className="studioHeroLinks">
      <a className="btn" href="#contact">Start a project <ArrowUpRight aria-hidden="true"/></a>
      <a className="outlineBtn" href="#services">Explore services <ArrowRight aria-hidden="true"/></a>
    </div>
    <ul className="clientFacts" aria-label="Selected experience">
      <li><b>40+</b>Live automations</li>
      <li><b>8+ years</b>Sales &amp; service</li>
      <li><b>iOS &amp; Android</b>Launched Ohh</li>
    </ul>
  </div>;
}

export function PortraitLink({cover}) {
  return <a href="https://youtu.be/H_MQxokbUhA" {...external} className="portraitChannel">
    <img alt="" src={cover} width="104" height="59"/>
    <span><strong><YouTubeMark/> Janeezy on YouTube</strong><span>Watch “Did You Mean It?”</span></span>
    <span className="playDisc"><Play aria-hidden="true" fill="currentColor"/></span>
  </a>;
}

// Offer numbers are stable links to the existing service pages, including their samples and CVs.
const groups = [
  { title: 'Software & automation', icon: Code2,
    proof: 'I helped launch Ohh on iOS and Android. We reached paying customers and used their feedback to improve the app.',
    links: [[0,'Web & mobile development'],[1,'AI & workflow automation'],[8,'Product & technical consulting']],
    sample: ['Try six app demos','#studio'] },
  { title: 'Sales & support', icon: Headphones,
    proof: 'I’ve worked in sales and retention, automated payment escalations and written over 15 technical resources.',
    links: [[2,'Technical support & onboarding'],[3,'Sales & customer retention'],[4,'Technical writing & content']],
    sample: ['See my experience','#work'] },
  { title: 'Film & AI training', icon: Film,
    proof: 'I write and direct AI films, host Janeezy Unfiltered and teach people how to make their own short films.',
    links: [[5,'AI films & video editing'],[6,'Private classes & filmmaking'],[7,'Team AI workshops']],
    sample: ['Watch my work','#youtube'] },
];

export function HireMenu() {
  return <div className="hireMenu">
    <div className="sectionHeading">
      <div><span className="kicker">01 / Services</span><h2>How can I help?</h2></div>
      <a className="textBtn" href="#services">All services <ArrowUpRight aria-hidden="true"/></a>
    </div>
    <div className="hireGroups">
      {groups.map(({title,icon:Icon,links,proof,sample}) =>
        <div className="hireGroup" key={title} data-motion>
          <Icon className="hireIcon" aria-hidden="true"/>
          <h3>{title}</h3>
          <p>{proof}</p>
          <div className="hireLinks">
            {links.map(([id,label])=><a key={id} href={'#offer'+id}>{label}<ArrowUpRight aria-hidden="true"/></a>)}
          </div>
          <a className="textBtn" href={sample[1]}>{sample[0]} <ArrowRight aria-hidden="true"/></a>
        </div>)}
    </div>
  </div>;
}

const features = [
  {id:'8JHkNUFcQb0', label:'Short film', title:'The Better Me',
    copy:'My AI double can do my job. What happens when my girlfriend starts asking for her instead of me?'},
  {id:'FuhiG20k8Qc', label:'Podcast', title:'Janeezy Unfiltered',
    copy:'Could you cheat on your partner with their AI clone? I talk about what happens when we outsource the time we owe each other.'}
];

function Feature({video}) {
  const [unavailable, setUnavailable] = React.useState(false);
  return <a className="watchFeature" href={'https://www.youtube.com/watch?v='+video.id} {...external}>
    <span className="watchPoster">
      {unavailable ? <span className="watchFallback">{video.title}</span> :
        <img alt="" loading="lazy" decoding="async" width="640" height="360"
          src={'https://i.ytimg.com/vi/'+video.id+'/hqdefault.jpg'}
          onLoad={e=>{if(e.currentTarget.naturalWidth<300)setUnavailable(true)}}
          onError={()=>setUnavailable(true)}/>}
    </span>
    <span className="watchTitle">{video.title}<ArrowUpRight aria-hidden="true"/></span>
    <span className="watchDescription">{video.copy}</span>
    <span className="videoPlay"><Play fill="currentColor" aria-hidden="true"/> Watch {video.label.toLowerCase()} on YouTube</span>
  </a>;
}

export function YouTubeFeature({home=false}) {
  return <div className="watchJane" data-motion>
    <div className="watchIntro">
      <div>
        <span className="kicker"><YouTubeMark/> {home?'02 / ':''}@iamjaneezy</span>
        <h2>Janeezy on YouTube</h2>
      </div>
      <a className="visitChannel" href={channel} {...external}>Visit my channel <ArrowUpRight aria-hidden="true"/></a>
    </div>
    <div className="watchFeatures">{features.map(video=><Feature key={video.id} video={video}/>)}</div>
    <div className="watchActions">
      <a href={channel+'?sub_confirmation=1'} {...external}><YouTubeMark/> Subscribe to Janeezy</a>
      <a href={briefLink('Paid collaboration on Janeezy','I’d like to discuss a paid collaboration.\n\nBrand and audience: \nCreative brief: \nDeliverables and usage: \nTimeline and budget: ')}>Discuss a paid collaboration <ArrowUpRight aria-hidden="true"/></a>
      {home && <a className="otherChannels" href="#youtube">All three channels <ArrowRight aria-hidden="true"/></a>}
    </div>
  </div>;
}

function briefLink(subject,body) {
  return 'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(('Hi Jane,\n\n'+body).replace(/\n/g,'\r\n'));
}

export function ServiceEmail({title}) {
  return <a className="secondaryLink" href={briefLink(title,'I’d like to talk about a project with you.\n\nWhat I need: \nTiming: \nBudget or rate: ')}>
    <Mail aria-hidden="true"/> Email a brief
  </a>;
}

export function BookingOptions() {
  const [feedback, setFeedback] = React.useState('');
  React.useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [feedback]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Copied');
    } catch { setFeedback('Select the address above to copy it.'); }
  }
  return <div className="bookingHead">
    <div>
      <small>Projects, contracts &amp; paid collaborations</small>
      <h2>What do you need help with?</h2>
      <p>Send me a few lines about your project, who it’s for, your timeline and budget. If it’s easier to talk it through, book a 30-minute introductory call.</p>
      <div className="briefActions">
        <a className="btn" href={briefLink('Project enquiry','Here’s what I have in mind.\n\nProject or role: \nWho it’s for: \nWhat I need: \nTiming: \nBudget or rate: ')}>Email a brief <Mail aria-hidden="true"/></a>
        <a className="outlineBtn" href="https://calendly.com/janeezyofficial/30min" {...external}>Open booking calendar <ArrowUpRight aria-hidden="true"/></a>
      </div>
      <div className="copyContact">
        <a href={'mailto:'+email}>{email}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address">
          {feedback==='Copied'?<Check aria-hidden="true"/>:<Copy aria-hidden="true"/>}
          <span role="status">{feedback||'Copy'}</span>
        </button>
      </div>
    </div>
    <img className="bookingPortrait" loading="lazy" src="/Img2.png" alt="Jane Duru"/>
  </div>;
}
