'use strict';
// This recreation uses fictional identifiers. It never submits a real ticket.
{
  const phases=[
   ['Request #280 · Sign-in issue','Waiting for an escalation','Waiting for a fix','Send the support request to engineering.','Escalate ticket'],
   ['Request #280 · Linked to ENG-42','ENG-42 · High priority · Identity team','Waiting for a fix','One engineering ticket has been created. Try escalating the same request again.','Escalate again'],
   ['Request #280 · Linked to ENG-42','ENG-42 · Existing ticket found','Waiting for a fix','The workflow found the link to ENG-42 and skipped the duplicate. The original owner and priority are intact.','Mark fix released'],
   ['Request #280 · Updated','ENG-42 · Fix released','“You can sign in again. Please try now.”','The release triggered an update to the customer. One support request, one engineering ticket and a clear next step.','Try again']
  ];
  let step=0;
  const draw=()=>{
    const phase=phases[step];
    $$('#storySteps li').forEach((el,i)=>{el.querySelector('span').textContent=phase[i];el.classList.toggle('done',step===3||i<Math.min(2,step+1))});
    $('#storyStatus').textContent=phase[3];
    $('#storyStep').textContent=phase[4];
    $('#storyReset').disabled=!step;
  };
  $('#storyStep').onclick=()=>{step=(step+1)%4;draw()};
  $('#storyReset').onclick=()=>{step=0;draw();$('#storyStep').focus({preventScroll:true})};
  draw();
}
const inbox='janeezyofficial@gmail.com';
const canSend=document.documentElement.hasAttribute('data-contact-delivery');
const subjects=['General message','Automation project','Payments and integrations','Product development','Video and design','Hiring and collaboration',...classes.map(c=>c[0])];
const serviceHost=['janeduru.site','www.janeduru.site'].includes(location.hostname)||location.hostname.endsWith('.vercel.app')||location.hostname==='localhost';
function contactForm(lesson=false,index=0){
  const form=document.createElement('form');
  form.className='enquiry';
  const options=lesson?subjects.slice(6):subjects;
  const action=lesson?'Request a place':'Send message';
  form.innerHTML=`
    ${lesson?'<p>Tell me what you want to learn. I’ll reply with availability and the next steps. No payment is taken here.</p>':''}
    <label>${lesson?'Choose a class or session':'What would you like to discuss?'}<select name="topic" required>${options.map((subject,i)=>'<option '+(i===index?'selected':'')+'>'+subject+'</option>').join('')}</select></label>
    <div class="pair"><label>Your name<input name="name" autocomplete="name" required minlength="2" maxlength="80"></label><label>Email address<input name="email" type="email" autocomplete="email" inputmode="email" required maxlength="200"></label></div>
    <label>${lesson?'Your goal and preferred times':'Message'}<textarea rows="4" name="message" minlength="10" maxlength="2000" required placeholder="${lesson?'What would you like to make? Include your time zone.':'What do you need help with?'}"></textarea></label>
    <label class="trap" aria-hidden="true">Leave blank<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
    <small>${canSend?'':'Send the completed draft from your email app. '}Jane will use these details to reply to your enquiry. Please leave out passwords and payment details.</small>
    <div class="actions"><button type="submit" class="btn red">${canSend?action:'Open email draft'}</button><button type="button" class="underline" data-book>Schedule a call</button></div>
    <div class="feedback" role="status" aria-live="polite" tabindex="-1"></div>`;
  const send=form.querySelector('button[type=submit]'),result=form.querySelector('.feedback');
  let sending=false;
  const started=Date.now();
  const fallback=(data,reason)=>{
    const mail=document.createElement('a');
    const subject=(lesson?'Class enquiry · ':'Portfolio · ')+data.topic;
    const body=data.message+'\n\n'+data.name+'\n'+data.email;
    mail.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    mail.textContent='Open email draft';
    result.replaceChildren(document.createTextNode(reason+' '),mail,document.createTextNode(' or email '+inbox+'.'));
    if(!canSend)mail.click();
  };
  form.addEventListener('input',e=>{e.target.setCustomValidity('');result.replaceChildren()});
  form.onsubmit=async e=>{
    e.preventDefault();
    if(sending)return;
    const data=Object.fromEntries(new FormData(form));
    for(const field of ['name','email','message']){
      data[field]=data[field].trim();
      const input=form.elements.namedItem(field);
      if(data[field].length<input.minLength||/[\r\n]/.test(data[field])&&field!=='message'){
        input.setCustomValidity('Please enter a valid '+field+' with at least '+input.minLength+' characters.');
        input.reportValidity();return
      }
    }
    if(!canSend){fallback(data,'Send the draft from your email app to complete your enquiry.');return}
    sending=true;send.disabled=true;result.textContent='Sending…';
    const signal=new AbortController(),timeout=setTimeout(()=>signal.abort(),12500);
    try{
      const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,elapsed:Date.now()-started}),signal:signal.signal});
      const answer=await res.json();
      if(!res.ok||answer.ok!==true){fallback(data,res.status===429?'Please wait before trying again.':'The form could not send your enquiry.');return}
      form.reset();
      result.textContent=lesson?'Request sent to Jane. She’ll reply by email to confirm availability.':'Message sent to Jane. Look out for her reply by email.';
      result.focus();
    }catch{fallback(data,'Delivery could not be confirmed.')}
    finally{clearTimeout(timeout);send.disabled=false;sending=false}
  };
  return form;
}
function openClass(index){
  modal('Class & session enquiries','','formDialog');
  $('#panel').append(contactForm(true,index));
}
const contact=contactForm();
$('#messageForm').innerHTML='<h3>Send me a message</h3>';
$('#messageForm').append(contact);
$$('[data-topic]').forEach(a=>a.addEventListener('click',()=>{contact.elements.namedItem('topic').value=a.dataset.topic}));
const legacyRoutes={home:'top',newsletter:'writing',classes:'learn',creative:'studio','support-my-work':'support','book-a-call':'contact'};
function oldRoute(){
  const target=legacyRoutes[location.hash.slice(1)];
  if(typeof target==='string'&&document.getElementById(target))location.replace('#'+target);
}
oldRoute();window.addEventListener('hashchange',oldRoute);
if(serviceHost)fetch('/api/youtube',{signal:AbortSignal.timeout(8500)}).then(r=>r.ok?r.json():null).then(data=>{
  if(!data)return;
  for(const show of shows){
    const records=data[show[1]];
    if(!Array.isArray(records))continue;
    const recent=records.filter(x=>x&&/^[a-zA-Z0-9_-]{11}$/.test(x.id)&&typeof x.title==='string'&&x.title.length>0&&x.title.length<=200).slice(0,3).map(x=>[x.id,x.title]);
    if(recent.length)show[4]=recent;
  }
  const active=$('#channels [aria-pressed=true]');
  if(active&&!$('#program').contains(document.activeElement))displayChannel(active.textContent);
}).catch(()=>{});
