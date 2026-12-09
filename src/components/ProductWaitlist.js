import React,{useState,useRef} from 'react';
export default function ProductWaitlist({product,updatesOnly=false}){
 const [email,setEmail]=useState(''),[status,setStatus]=useState('idle');
 const busy=useRef(false);
 const topic=product+(updatesOnly?' product updates':' early access');
 const join=async e=>{
  e.preventDefault();if(busy.current)return;busy.current=true;setStatus('loading');
  try{
   const r=await fetch('https://formsubmit.co/ajax/zemiolabs@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email:email.trim(),product:topic,_subject:topic,_captcha:'false'})});
   const data=await r.json();
   if(!r.ok||!(data.success===true||data.success==='true'))throw new Error('Waitlist request failed');
   setEmail('');setStatus('success');
  }catch{setStatus('error')}finally{busy.current=false}
 };
 return <div className="launchWaitlist"><strong>{updatesOnly?'Stay in the loop.':'Be first in line.'}</strong><p>{updatesOnly?'Get news about new releases, features and challenges.':`Get launch and early-access updates for ${product}.`}</p><form onSubmit={join}><input aria-label={product+' waitlist email'} required type="email" autoComplete="email" value={email} onChange={e=>{setEmail(e.target.value);if(status!=='loading')setStatus('idle')}} disabled={status==='loading'} placeholder="Your email address"/><button disabled={status==='loading'} type="submit">{status==='loading'?'Joining…':(updatesOnly?'Get updates ↗':'Join waitlist ↗')}</button></form><small>By joining, you agree to receive updates about this product. Your email is sent via FormSubmit to the product team.</small><div className="waitFeedback" role="status">{status==='success'?'Your waitlist request has been submitted!':status==='error'?'Could not submit. Please try again or email the team.':''}</div>{status==='error'&&<a href={'mailto:zemiolabs@gmail.com?subject='+encodeURIComponent(topic)}>Email us instead ↗</a>}</div>
}
