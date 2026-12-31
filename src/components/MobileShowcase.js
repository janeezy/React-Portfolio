import React from 'react';
import ProjectSource from './ProjectSource';
import { Download, Smartphone, ChevronLeft, ChevronRight } from 'lucide-react';
import './MobileShowcase.css';

const collection=[
 {id:'pocket',name:'Pocket Ledger',type:'Personal finance',lead:'See where your money goes.',copy:'I built a budgeting flow that shows how each expense affects the money left for the month. Add a purchase or set a savings goal.',note:'This sample uses example transactions. No bank account is connected.',tone:'#dce3ff',palette:['#213ee5','#f9fbff','#dfff77'],screens:['Overview','Budget','Goals'],prompts:['Know where your money goes.','Make your budget work for you.','See your next goal get closer.']},
 {id:'daybreak',name:'Daybreak',type:'Wellness booking',lead:'Make time for yourself.',copy:'I designed the booking experience from choosing a treatment to changing an appointment. Pick a time, then reschedule it.',note:'Bookings are simulated. No appointment is sent to a studio.',tone:'#f5d2bf',palette:['#f5cbb0','#57271f','#b8553d'],screens:['Discover','Choose a time','My visits'],prompts:['A little time for yourself.','Find your favourite time.','Your week, on your terms.']},
 {id:'form-field',name:'Form & Field',type:'Homeware shop',lead:'Find a piece for your space.',copy:'I built a mobile shopping flow from product discovery to checkout. Save a favourite, adjust the quantity and choose a delivery option.',note:'The checkout uses sample data. No payment or order is placed.',tone:'#dcded1',palette:['#204735','#fff5dc','#f9b771'],screens:['Collection','Product','Shopping bag'],prompts:['Come home to good design.','A closer look at the details.','Bring it all together.']}
];
const url=a=>'/mobile/'+a.id+'/index.html';
const icon=a=>'/mobile/'+a.id+'/icon-192.png';
const snap=(a,i)=>'/mobile/screens/'+a.id+'-'+(i+1)+'.jpg';
const fiverr='https://www.fiverr.com/janeezy1';

export function MobileBanner({small=false}){
 return <div className={'jmBanner'+(small?' jmSmall':'')}>
  <div className="jmMessage"><span className="jdType">Mobile UI/UX &amp; development</span>
   <h3>Mobile work samples.</h3>
   <p>I designed and built these interactive samples to show how people manage a budget, book a session and shop on their phones.</p>
   <div className="jmActions"><a className="jmPrimary" href="#studio-mobile">Try the samples</a><a href="#studio-design">Screenshots &amp; templates</a></div>
  </div>
  <div className="jmFan">{[collection[1],collection[0],collection[2]].map(a=><a key={a.id} href={'#studio-'+a.id} aria-label={'Try the '+a.name+' sample'}><img src={snap(a,0)} width="390" height="810" alt={a.name+' home screen'} loading={small?'lazy':'eager'}/></a>)}</div>
 </div>;
}

function AppSelector({app,onPick}){
 return <div className="jmSelect" role="group" aria-label="Choose a mobile work sample">{collection.map(a=>
  <button type="button" key={a.id} onClick={()=>onPick(a)} aria-pressed={a.id===app.id}><img src={icon(a)} width="34" height="34" alt=""/><span>{a.name}</span></button>)}</div>;
}

function LargeScreen({a,which,onClose}){
 const ref=React.useRef(null);
 const [n,setN]=React.useState(which);
 React.useEffect(()=>{const popup=ref.current;popup.showModal();return ()=>popup.close()},[]);
 const step=i=>setN(v=>(v+i+3)%3);
 return <dialog ref={ref} aria-label={a.name+' screenshot viewer'} className="jmDialog" onCancel={onClose} onClick={e=>{if(e.target===ref.current)onClose()}} onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
  <div><div className="jmDialogHeading"><strong>{a.name}</strong><button type="button" onClick={onClose}>Close</button></div>
  <img src={snap(a,n)} alt={a.name+' · '+a.screens[n]}/>
  <div className="jmDialogFoot"><button type="button" onClick={()=>step(-1)} aria-label="Previous screenshot"><ChevronLeft/></button><span aria-live="polite">{n+1} / 3 · {a.screens[n]}</span><button type="button" onClick={()=>step(1)} aria-label="Next screenshot"><ChevronRight/></button></div></div>
 </dialog>;
}

function Screens({a,choose}){
 const [large,open]=React.useState(null);
 return <div className="jmScreens">
  {a.screens.map((name,i)=><button type="button" key={name} onClick={()=>choose?choose(i):open(i)} aria-label={(choose?'Select ':'Enlarge ')+name}><img src={snap(a,i)} width="390" height="810" loading="lazy" alt={a.name+' '+name}/><span>{name}</span></button>)}
  {large!==null&&<LargeScreen a={a} which={large} onClose={()=>open(null)}/>}
 </div>;
}

export function MobileDesk({initial}){
 const app=collection.find(a=>a.id===initial)||collection[0];
 return <div className="jmStudio">
  <div className="jmTop"><div><a href="#studio">All work</a><span> / </span> Mobile samples</div><a href="#studio-design">Screenshots &amp; templates</a></div>
  <AppSelector app={app} onPick={a=>{if(a.id!==app.id)window.location.hash='studio-'+a.id}}/>
  <div className="jmCase" style={{'--wash':app.tone}}>
   <div className="jmInfo">
    <span className="jdType">Work sample · {app.type}</span>
    <h2>{app.name}</h2><p>{app.copy}</p>
    <div className="jmActions"><a className="jmPrimary" href={url(app)}><Smartphone size={19} aria-hidden="true"/> Open full sample</a><a href={fiverr} target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a></div>
    <small>{app.note}</small>
   </div>
   <div className="jmStage"><div className="jmDevice"><iframe src={url(app)+'?embed=1'} key={app.id} title={app.name+' interactive work sample'} loading="eager"/></div></div>
   <div className="jmGallery"><div className="jdScreenHeading"><h3>Sample screens</h3><ProjectSource id={app.id} name={app.name}>View code</ProjectSource></div><Screens a={app}/></div>
  </div>
  <div className="jmEnd"><div><h3>Need a mobile app for your business?</h3><p>I can take your idea from a clickable prototype to an iOS, Android or web app.</p></div><a className="jmPrimary" href="#contact">Discuss an app</a></div>
 </div>
}

const styles=['Launch poster','App listing','Social post'];
const themes=[null,['#1d2027','#fff8eb','#fdbc92'],['#ede8da','#2a2826','#b2573b'],['#532777','#fff6fa','#f4beff']];
function paint(canvas,im,app,title,layout,theme){
 const W=1080,H=layout===2?1350:1920;
 canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');
 const [bg,ink,accent]=themes[theme]||app.palette;
 const serif=app.id==='daybreak';
 const font=(size,bold=true)=> (bold&&!serif?'bold ':'')+size+'px '+(serif?'Georgia,serif':'Arial,sans-serif');
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
 ctx.fillStyle=accent;ctx.globalAlpha=layout===1 ? .18 : .92;
 if(layout===0)circle(940,1440,810);
 if(layout===1){for(let i=0;i<6;i++)circle(i*215,1880,180)}
 if(layout===2)circle(990,760,500);
 ctx.globalAlpha=1;
 ctx.fillStyle=ink;
 ctx.textAlign=layout===1?'center':'left';
 const left=layout===1?540:70;
 ctx.font='bold 34px Arial,sans-serif';
 ctx.fillText(app.name.toUpperCase(),left,105);
 const max=layout===2?466:935;
 let size=layout===1?96:layout===2?78:110,lines;
 do{
   ctx.font=font(size);
   lines=[''];
   for(const word of title.trim().split(/\s+/)){
     let i=lines.length-1,trial=(lines[i]+' '+word).trim();
     if(lines[i]&&ctx.measureText(trial).width>max)lines.push(word);else lines[i]=trial;
   }
   if((lines.length<= (layout===2?6:3)&&lines.every(l=>ctx.measureText(l).width<=max)&&lines.length*size<=(layout===2?670:320))||size<=32)break;
   size-=2;
 }while(size>0);
 lines.forEach((v,i)=>ctx.fillText(v,left,(layout===2?330:135)+size*(1+i*1.03),max));
 function phone(x,y,w,rot){
   const h=w*im.naturalHeight/im.naturalWidth;
   ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rot);
   const rr=(d,r)=>{ctx.beginPath();ctx.roundRect(-w/2-d,-h/2-d,w+d*2,h+d*2,r)};
   ctx.fillStyle='#17171b';ctx.shadowColor='#080a1750';ctx.shadowBlur=50;ctx.shadowOffsetY=35;rr(16,w*.105);ctx.fill();ctx.shadowColor='transparent';rr(0,w*.09);ctx.clip();ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();
 }
 if(layout===0)phone(133,532,790,-.09);
 if(layout===1)phone(216,498,648,0);
 if(layout===2)phone(565,200,500,.07);
}
function TemplateEditor(){
 const [a,pick]=React.useState(collection[0]),[i,choose]=React.useState(0),[theme,setTheme]=React.useState(0),[layout,setLayout]=React.useState(0);
 const [headline,change]=React.useState(''),[file,setFile]=React.useState(''),[error,setError]=React.useState(false);
 const ref=React.useRef(null);
 React.useEffect(()=>{
  let alive=true,localFile='';
  const source=new Image();setFile('');setError(false);
  source.onload=()=>{if(alive){paint(ref.current,source,a,headline.trim()||a.prompts[i],layout,theme);ref.current.toBlob(blob=>{if(!alive)return;if(!blob){setError(true);return}localFile=URL.createObjectURL(blob);setFile(localFile)},'image/png')}};
  source.onerror=()=>{if(alive)setError(true)};
  source.src=snap(a,i);return ()=>{alive=false;if(localFile)URL.revokeObjectURL(localFile)};
 },[a,i,headline,layout,theme]);
 const reset=()=>{change('');setTheme(0);setLayout(0);choose(0)};
 const filename=a.id+'-'+(i+1)+'-'+styles[layout].toLowerCase().replace(' ','-')+'.png';
 return <div className="jmStudio">
  <div className="jmTop"><div><a href="#studio">All work</a><span> / </span> Design</div><a href="#studio-mobile">Try mobile samples</a></div>
  <div className="jmHeading"><h2>App screenshots &amp; templates.</h2><p>I design mobile interfaces, app store screenshots and launch graphics. Customise a layout using screens from my mobile work samples.</p></div>
  <AppSelector app={a} onPick={app=>{pick(app);choose(0);change('')}}/>
  <div className="jmEditor">
   <div className="jmFields">
    <label>App screen<select value={i} onChange={e=>{choose(Number(e.target.value));change('')}}>{a.screens.map((v,j)=><option value={j} key={v}>{v}</option>)}</select></label>
    <label>Template<select value={layout} onChange={e=>setLayout(Number(e.target.value))}>{styles.map((v,j)=><option value={j} key={v}>{v}</option>)}</select></label>
    <label>Headline<input maxLength="52" placeholder={a.prompts[i]} value={headline} onChange={e=>change(e.target.value)}/></label>
    <div><strong>Colour palette</strong><div className="jmSwatches">{themes.map((b,j)=><button key={j} type="button" aria-label={['App colours','Charcoal','Ivory','Plum'][j]} aria-pressed={theme===j} style={{'--swatch':(b||a.palette)[0],'--edge':(b||a.palette)[2]}} onClick={()=>setTheme(j)}/>)}</div></div>
    <div className="jmActions"><a className="jmPrimary" aria-disabled={!file} href={file||undefined} download={filename}><Download aria-hidden="true" size={18}/> Download PNG</a><button type="button" className="jmReset" onClick={reset}>Reset</button></div>
    <small>{error?'Screen unavailable. Select another sample.':layout===2?'1080 × 1350 px · Portrait post':'1080 × 1920 px · Vertical graphic'}{file&&<> · <a target="_blank" rel="noopener noreferrer" href={file}>Open image</a></>}</small>
   </div>
   <div className="jmOutput"><canvas ref={ref} width="1080" height="1920" role="img" aria-label={a.name+' '+styles[layout]+'. '+(headline||a.prompts[i])}/></div>
  </div>
  <div className="jdCodeLinks"><ProjectSource id="design" name="screenshot editor">View editor code on GitHub</ProjectSource></div>
  <div className="jmEnd"><div><h3>Bring your own brand.</h3><p>I can design a set of app screenshots, a reusable social kit or a website template for your product.</p></div><div className="jmActions"><a className="jmPrimary" href="#offer9">Design services</a><a href={fiverr} target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a></div></div>
 </div>
}
export {TemplateEditor};
