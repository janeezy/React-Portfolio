import React,{useEffect,useState} from 'react';
import {useReducedMotion} from 'framer-motion';
import {CheckCircle,Workflow,Code2,ArrowRight,Play,RotateCcw} from 'lucide-react';
const examples=[
 {id:'pay',title:'Checkout unavailable',text:'A fictional merchant reports payment failures affecting multiple customers.',priority:'High',category:'Payments',owner:'Payments engineering',response:'Acknowledge incident, request redacted transaction references, investigate service health.'},
 {id:'hook',title:'Webhook delivery issue',text:'A fictional integration endpoint returns an error on event delivery.',priority:'Medium',category:'Integrations',owner:'Integration engineering',response:'Check endpoint responses, request a redacted delivery log and confirm retry handling.'},
 {id:'help',title:'Feature setup question',text:'A fictional customer needs help enabling a product feature.',priority:'Normal',category:'Product guidance',owner:'Customer enablement',response:'Share the appropriate guide and confirm the next step.'}
];
const stages=[['01','Intake','Validate incoming request'],['02','Classify','Apply routing rules'],['03','Guardrails','Check for duplicates'],['04','Route','Assign the appropriate owner'],['05','Review','Human approval if needed'],['06','Notify','Prepare response and audit log']];
export default function WorkflowPlayground(){
 const [choice,setChoice]=useState('pay'),[dedup,setDedup]=useState(false),[review,setReview]=useState(true),[step,setStep]=useState(-1),[approved,setApproved]=useState(false);
 const reduced=useReducedMotion();const data=examples.find(x=>x.id===choice);
 const needsReview=review&&data.priority==='High'&&!dedup;
 const waiting=step===4&&needsReview&&!approved;
 const limit=dedup?3:6;
 const busy=step>=0&&step<limit;
 const done=step===limit;
 const output=dedup?'Existing ticket retained':data.owner;
 useEffect(()=>{if(!busy||waiting)return;const t=window.setTimeout(()=>setStep(s=>s+1),reduced?30:620);return()=>window.clearTimeout(t)},[step,busy,waiting,reduced]);
 const reset=()=>{setStep(-1);setApproved(false)};
 const start=()=>{setApproved(false);setStep(0)};
 const logs=[
 'Request received · synthetic input accepted',
 'Category: '+data.category+' · Priority: '+data.priority,
 dedup?'Duplicate detected · stopped new ticket creation':'No matching request · continue',
 'Assigned to '+data.owner,
 needsReview?'High priority · '+(approved?'approved by demo operator':'awaiting approval'):'Review gate passed',
 'Response prepared · audit event recorded'
 ];
 return <article className="flowLab" id="workflow-lab">
  <div className="flowLabTitle"><div><span className="kicker"><Workflow size={16}/> Interactive automation studio</span><h3>Watch a workflow think in steps.</h3><p>Change the inputs, run the rules, approve a high-priority request and inspect the resulting audit trail.</p></div><span className="flowLive"><i/> BROWSER SIMULATION</span></div>
  <div className="flowWorkspace">
   <div className="flowSettings"><span className="flowLabel">01 / Configure</span><label htmlFor="flowScenario">Incoming request</label><select id="flowScenario" value={choice} disabled={busy} onChange={e=>{setChoice(e.target.value);reset()}}>{examples.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select><p>{data.text}</p><label className="flowToggle"><input type="checkbox" checked={dedup} disabled={busy} onChange={e=>{setDedup(e.target.checked);reset()}}/> Simulate duplicate request</label><label className="flowToggle"><input type="checkbox" checked={review} disabled={busy} onChange={e=>{setReview(e.target.checked);reset()}}/> Require high-priority approval</label><button className="flowRun" disabled={busy} onClick={start}><Play size={16}/>{busy?'Running…':done?'Run again':'Run workflow'}</button><button className="flowReset" onClick={reset}><RotateCcw size={14}/> Reset</button></div>
   <div className="flowCanvas"><span className="flowLabel">02 / Execution map</span><div className="flowNodes">{stages.map(([num,title,description],i)=>{const blocked=dedup&&step>=3&&i>=3;const state=blocked?'blocked':step>i?'done':step===i?'active':'idle';return <React.Fragment key={num}>{i>0&&<div className={'flowConnector '+(!blocked&&step>=i?'lit':'')} aria-hidden="true"><i/></div>}<div className={'flowNode '+state}><span className="flowNodeIcon">{state==='done'?<CheckCircle size={18}/>:num}</span><div><strong>{title}</strong><small>{description}</small></div><span className="flowNodeState">{state==='done'?'Done':state==='blocked'?'Skipped':state==='active'?'Running':'Ready'}</span></div></React.Fragment>})}</div>{waiting&&<div className="flowApproval" role="status">High-priority request requires review.<button onClick={()=>setApproved(true)}>Approve & continue <ArrowRight size={14}/></button></div>}</div>
   <div className="flowConsole"><span className="flowLabel"><Code2 size={15}/> 03 / Execution log</span><div className="flowLog" aria-live="polite">{step<0?<span>Awaiting run…</span>:logs.slice(0,Math.min(step+1,limit)).map((l,i)=><div key={i}><span>{String(i+1).padStart(2,'0')}</span>{l}</div>)}</div>{done&&<div className="flowOutput" role="status"><CheckCircle size={19}/><strong>{output}</strong><p>{dedup?'No additional ticket created.':data.response}</p></div>}</div>
  </div><small className="flowDisclosure">Independent, rule-based prototype using fictional requests. No live AI model, external integrations, customer data or proprietary client workflow.</small>
 </article>
}
