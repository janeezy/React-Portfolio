import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Circle, AlertTriangle, Play, RotateCcw, Activity, Bell, BarChart3, Workflow } from 'lucide-react';
import WorkflowPlayground from './WorkflowPlayground';

const labs = [
  { id: 'intake', icon: Workflow, title: 'Intake & routing', description: 'Classification, ownership, duplicate prevention' },
  { id: 'incident', icon: Bell, title: 'Incident communications', description: 'Event handling, review, safe notifications' },
  { id: 'delivery', icon: Activity, title: 'Release & resolution', description: 'Verification, ticket updates, reopening' },
  { id: 'reporting', icon: BarChart3, title: 'Operational reporting', description: 'Aggregation, quality checks, exception summaries' }
];

// All inputs, identifiers, thresholds, and outputs below are invented for this public demo.
// These are independent examples, not implementations or reproductions of client systems.
const configurations = {
  incident: {
    title: 'Turn events into clear communications.',
    description: 'Choose a fictional event. The workflow checks the evidence and prepares a reviewed message instead of broadcasting unverified information.',
    label: 'Incoming event',
    options: [
      { id:'confirmed', label:'Confirmed service degradation' },
      { id:'unverified', label:'Unverified alert' },
      { id:'duplicate', label:'Repeated alert already recorded' }
    ],
    initial:'confirmed'
  },
  delivery: {
    title: 'Close the loop, not just the ticket.',
    description: 'Simulate a delivery event or customer follow-up. Watch how a workflow verifies evidence before updating a fictional request.',
    label:'Delivery event',
    options: [
      {id:'verified', label:'Verified fix and successful check'},
      {id:'unverified', label:'Release not yet verified'},
      {id:'reopened', label:'Customer reports problem persists'}
    ],
    initial:'verified'
  },
  reporting:{
    title:'From raw activity to actionable reporting.',
    description:'Build an illustrative operational digest from a small synthetic dataset, with explicit handling of unavailable inputs.',
    label:'Report input',
    options:[
      {id:'complete',label:'Complete sample dataset'},
      {id:'missing',label:'One source unavailable'},
      {id:'duplicates',label:'Dataset contains duplicate events'}
    ],
    initial:'complete'
  }
};

const synthetic=[
 {id:'LAB-A',state:'Open',category:'API',age:2},
 {id:'LAB-B',state:'Resolved',category:'Product',age:1},
 {id:'LAB-C',state:'Blocked',category:'Integration',age:4},
 {id:'LAB-D',state:'Resolved',category:'API',age:1},
 {id:'LAB-E',state:'Open',category:'Product',age:3}
];

function buildPlan(mode, choice){
 const make=(title,desc,log)=>({title,desc,log});
 if(mode==='incident'){
   const duplicate=choice==='duplicate',verified=choice==='confirmed';
   const steps=[
    make('Receive event','Accept a fictional monitoring event','Event accepted: LAB-EVENT'),
    make('Validate evidence','Check sample event and context',verified?'Evidence available for review':duplicate?'Existing event found':'Evidence incomplete'),
    make('Evaluate notification','Avoid duplicate or premature updates',duplicate?'Repeated alert suppressed':verified?'Draft notification created':'Held for verification')
   ];
   if(verified)steps.push(make('Review message','Check clarity and accuracy','Sample notification reviewed'),make('Prepare update','Record a draft, not an external send','Draft prepared; no notification sent'));
   return {steps, status:verified?'Draft ready':duplicate?'Duplicate suppressed':'Verification required',tone:verified?'ok':'warn',message:verified?'We are investigating a confirmed service disruption in this fictional environment. A further update will follow when findings are available.':duplicate?'The existing incident record remains the source of truth. No duplicate alert is created.':'No customer-facing update is prepared until evidence is verified.'};
 }
 if(mode==='delivery'){
   const reopened=choice==='reopened',verified=choice==='verified';
   const steps=[
    make('Receive lifecycle event','Read a fictional release or reply','Lifecycle event received'),
    make('Validate current state','Review synthetic ticket and evidence',reopened?'New customer feedback received':verified?'Verification check passed':'Verification evidence missing'),
    make('Evaluate transition','Select the appropriate next state',reopened?'Reopen for investigation':verified?'Eligible for resolution':'Keep request open'),
    make('Prepare customer update','Generate sample status text','Update drafted for review'),
    make('Record decision','Write a local demonstration log','Decision recorded in browser')
   ];
   return {steps,status:reopened?'Reopened':verified?'Resolution ready':'Open · awaiting verification',tone:verified?'ok':'warn',message:reopened?'Thanks for letting us know the issue persists. We have reopened this fictional request for further investigation.':verified?'The sample fix has passed its verification check. The request is ready for a resolution update.':'The request stays open because a release event alone does not demonstrate that the issue is resolved.'};
 }
 const records=choice==='missing'?synthetic.slice(0,3):choice==='duplicates'?[...synthetic,synthetic[0]]:synthetic;
 const unique=[...new Map(records.map(row=>[row.id,row])).values()];
 const counts={open:unique.filter(r=>r.state==='Open').length,resolved:unique.filter(r=>r.state==='Resolved').length,blocked:unique.filter(r=>r.state==='Blocked').length};
 const steps=[
  make('Collect sample activity','Load synthetic operational events',records.length+' sample rows received'),
  make('Check data quality','Validate sources and unique records',choice==='missing'?'Partial dataset flagged':choice==='duplicates'?'One duplicate removed':'Input checks passed'),
  make('Aggregate activity','Calculate status totals',unique.length+' distinct records counted'),
  make('Surface exceptions','Highlight blocked or incomplete items',counts.blocked+' blocked items identified'),
  make('Prepare digest','Produce a local report preview','Synthetic report generated')
 ];
 return {steps,status:choice==='missing'?'Partial report': 'Digest ready',tone:choice==='missing'?'warn':'ok',message:choice==='missing'?'One simulated source was unavailable. The report is explicitly incomplete and should not be treated as a full operational view.':'Summary generated from distinct sample records. Blocked requests are highlighted for review.',counts,total:unique.length};
}

function EventLab({mode}){
 const config=configurations[mode];
 const [choice,setChoice]=useState(config.initial);
 const [step,setStep]=useState(-1);
 const reduced=useReducedMotion();
 const plan=buildPlan(mode,choice);
 const running=step>=0&&step<plan.steps.length;
 const finished=step===plan.steps.length;
 useEffect(()=>{
  if(!running)return;
  const timer=window.setTimeout(()=>setStep(n=>n+1),reduced?30:560);
  return()=>window.clearTimeout(timer);
 },[running,step,reduced]);
 const logs=plan.steps.slice(0,Math.max(0,Math.min(step,plan.steps.length)));
 return <article className="flowLab automationEventLab">
   <div className="flowLabTitle"><div><span className="kicker">Independent automation prototype</span><h3>{config.title}</h3><p>{config.description}</p></div><span className="flowLive"><i/> BROWSER SIMULATION</span></div>
   <div className="flowWorkspace">
     <div className="flowSettings"><span className="flowLabel">01 / Configure</span><label htmlFor="eventChoice">{config.label}</label><select id="eventChoice" value={choice} disabled={running} onChange={e=>{setChoice(e.target.value);setStep(-1)}}>{config.options.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select><p>Choose an input and run the local rule engine. Every event is synthetic; nothing is sent to external systems.</p><button className="flowRun" disabled={running} onClick={()=>setStep(0)}><Play size={16}/>{running?'Running…':finished?'Run again':'Run workflow'}</button><button className="flowReset" onClick={()=>setStep(-1)}><RotateCcw size={14}/> Reset</button></div>
     <div className="flowCanvas"><span className="flowLabel">02 / Execution map</span><div className="flowNodes">{plan.steps.map((node,i)=>{
       const state=step>i?'done':step===i?'active':'idle';
       return <React.Fragment key={node.title}>{i>0&&<div className={'flowConnector '+(step>=i?'lit':'')} aria-hidden="true"><i/></div>}<div className={'flowNode '+state}><span className="flowNodeIcon">{state==='done'?<CheckCircle size={18}/>:String(i+1).padStart(2,'0')}</span><div><strong>{node.title}</strong><small>{node.desc}</small></div><span className="flowNodeState">{state==='done'?'Done':state==='active'?'Running':'Ready'}</span></div></React.Fragment>
     })}</div></div>
     <div className="flowConsole"><span className="flowLabel">03 / Execution log</span><div className="flowLog" aria-live="polite">{logs.length?logs.map((n,i)=><div key={n.title}><span>{String(i+1).padStart(2,'0')}</span>{n.log}</div>):<span>{running?'Processing event…':'Awaiting run…'}</span>}</div>
     {finished&&<div className={'flowOutput autoOutput '+plan.tone} role="status">{plan.tone==='ok'?<CheckCircle size={19}/>:<AlertTriangle size={19}/>}<strong>{plan.status}</strong><p>{plan.message}</p>{plan.counts&&<div className="autoReport"><span>Sample records: {plan.total}</span>{[['Open',plan.counts.open],['Resolved',plan.counts.resolved],['Blocked',plan.counts.blocked]].map(([label,count])=><div key={label} className="autoReportRow"><span>{label}</span><div><i style={{width:(count/plan.total*100)+'%'}}/></div><b>{count}</b></div>)}</div>}</div>}</div>
   </div><small className="flowDisclosure">Fictional data, independently designed demonstration logic. No live AI calls, client records, internal rule configurations or external actions.</small>
 </article>
}

export default function AutomationShowcase(){
 const [active,setActive]=useState('intake');
 return <div className="automationShowcase" id="automation-showcase">
   <div className="autoIntro"><div><span className="kicker">AUTOMATION ENGINEERING / INTERACTIVE LAB</span><h3>Systems that work together.</h3><p>Explore four interactive examples of the automation capabilities I bring to technical and business operations.</p></div><a className="pill dark" href="/automation.html">Automation profile <ArrowUpRight size={15}/></a></div>
   <div className="autoModes" aria-label="Choose an automation demo">{labs.map(({id,icon:Icon,title,description})=><button type="button" className={'autoMode '+(active===id?'selected':'')} key={id} aria-pressed={active===id} onClick={()=>setActive(id)}><Icon size={20} aria-hidden="true"/><div><strong>{title}</strong><small>{description}</small></div>{active===id?<CheckCircle size={16} aria-hidden="true"/>:<Circle size={16} aria-hidden="true"/>}</button>)}</div>
   {active==='intake'?<WorkflowPlayground/>:<EventLab key={active} mode={active}/>}
   <div className="autoFoot"><div><strong>What these examples demonstrate</strong><p>Event-driven logic, conditional branching, data validation, safe state changes, reporting, exception handling and auditability.</p></div><a className="pill" href="#engagements">Discuss your workflow <ArrowUpRight size={15}/></a></div>
 </div>;
}
