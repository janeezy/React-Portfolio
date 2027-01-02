(function(){
'use strict';
const id=document.body.dataset.product;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!id){
  const legacy=location.hash.match(/^#products-(riddle|afterfight|versionut|cashproof|runveriq|translator|affirm)$/);
  if(legacy){location.replace('/products/'+legacy[1]+'/');return}
  if(!motion.matches&&'IntersectionObserver'in window){
    const show=new IntersectionObserver(entries=>{
      for(const row of entries) if(row.isIntersecting){row.target.classList.add('rise');show.unobserve(row.target)}
    },{threshold:.08});
    document.querySelectorAll('.labProduct,.also,.shipped').forEach(el=>show.observe(el));
    const pause=document.querySelector('#pauseMotion');
    const sync=()=>document.documentElement.classList.toggle('still',document.querySelector('.hero').classList.contains('paused'));
    pause.addEventListener('click',sync);sync();
  }
  return
}
const root=document.querySelector('#example');
const choice=(state,label,active)=>`<button data-choice="${state}" ${typeof active==='boolean'?`aria-pressed="${active}"`:''}>${label}</button>`;
const output=(message)=>`<div class="response" role="status">${message}</div>`;
const opts=items=>`<div class="options">${items.join('')}</div>`;
const round=[
 ['You take two apples from a bowl of five. How many apples do you have?',['Two','Three','Five'],0,'You have the two you took. The other three are still in the bowl.'],
 ['Which word gets shorter when you add two letters?',['Tiny','Short','Little'],1,'Add “er” to “short” and you get “shorter”.'],
 ['I have six faces, twenty-one dots and no eyes. What am I?',['A clock','A domino','A die'],2,'Add the dots on all six sides of a standard die and you get 21.']
];
let n=0;
function game(){
 const [question,answers,right,why]=round[n];
 root.innerHTML=`<p class="question">${question}</p>${opts(answers.map((answer,i)=>choice(i,answer)))}<div class="response" aria-live="polite">Big Head has an answer. Side Eye has doubts.</div>`;
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.choice==='next'){n=(n+1)%round.length;game();root.querySelector('button').focus({preventScroll:true});return}
  for(const [i,el] of [...root.querySelectorAll('.options button')].entries()){
   el.disabled=true;if(i===right)el.classList.add('rightAnswer');
  }
  root.querySelector('.response').textContent=(Number(b.dataset.choice)===right?'You got it. ':'The answer is '+answers[right].toLowerCase()+'. ')+why;
  const more=document.createElement('button');more.className='underline';more.dataset.choice='next';more.textContent=n===round.length-1?'Play again':'Next riddle';root.append(more);more.focus({preventScroll:true})
 }
}
function select(title,options,render,selected=null){
 root.innerHTML=`<p class="question">${title}</p>${opts(options.map((s,i)=>choice(i,s,selected===i)))}<div class="response" aria-live="polite"></div>`;
 const set=i=>{
  root.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  const out=root.querySelector('.response');out.innerHTML=render(i);
  if(!motion.matches)out.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
 };
 root.onclick=e=>{const b=e.target.closest('button');if(b)set(Number(b.dataset.choice))};
 if(selected!==null)set(selected)
}
function settlement(){
 const entries=[['Card sales',125000],['Refunds',-8000],['Processing fees',-2450]],deposit=109550;
 const currency=n=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(n/100);
 let explained=false;
 const row=(k,v,cls='')=>`<div class="lineItem ${cls}"><span>${k}</span><b>${currency(v)}</b></div>`;
 root.innerHTML='<div id="amounts"></div>'+output('')+'<button class="btn hire" id="proof"></button>';
 const update=()=>{
  const rows=explained?[...entries,['Dispute withheld',-5000]]:entries;
  const expected=rows.reduce((t,e)=>t+e[1],0);
  root.querySelector('#amounts').innerHTML=rows.map(([k,v])=>row(k,v)).join('')+row('Expected payout',expected,'net')+row('Bank deposit',deposit)+row('Unexplained',expected-deposit,'delta');
  root.querySelector('.response').textContent=explained?'The processor held €50 for a disputed order. The deposit now matches the settlement. The dispute itself is still open.':'There’s €50 missing from the deposit. Which entry is missing from this breakdown?';
  root.querySelector('#proof').textContent=explained?'Reset example':'Check the dispute record';
 };root.querySelector('#proof').onclick=()=>{explained=!explained;update()};update()
}
switch(id){
case 'riddle':game();break;
case 'cashproof':settlement();break;
case 'afterfight':select('What feels possible right now?',['I need space','I want to listen','I’m ready to talk'],i=>[
 '“I care about this. I need a little time before I can give you my full attention. Can we check in later?”',
 '“I’d like to hear your side. Do you want to tell me what hurt, or would you prefer to wait?”',
 '“I’m ready to talk when you are. Can we start with what each of us needed in that moment?”'
][i],0);break;
case 'versionut':select('A payments API is retiring an older version. What should the customer receive?',['Original notice','Actionable notice'],i=>i?'<b>Still using v1 for refunds?</b><p>Move refund requests to v2 by 30 June. From 1 July, v1 will reject them. Run one test refund in your sandbox to confirm the change. If you already use v2, you’re all set.</p>':'<b>API release update</b><p>We’re rolling out improvements to our payments platform. Please review the latest release notes for changes that may affect your account.</p>',0);break;
case 'runveriq':select('One coding task. An assumed €0.80 per attempt. How much does repeating the task cost?',['1 attempt','5 attempts','12 attempts'],i=>{const count=[1,5,12][i];return `<strong class="cost">€${(count*.80).toFixed(2)}</strong><div class="costBar"><span style="width:${count/12*100}%"></span></div>${count>1?`€${((count-1)*.8).toFixed(2)} more than the first attempt.`:'The cost of one attempt, before any retries.'}`},1);break;
case 'translator':select('At the station in Lisbon. Choose the next thing you need to ask.',['Platform','Departure','Ticket'],i=>`<b>${['Which platform is it?','When does the next train leave?','Can I buy a ticket here?'][i]}</b><p lang="pt-PT">${['Qual é a plataforma?','A que horas parte o próximo comboio?','Posso comprar um bilhete aqui?'][i]}</p>`,0);break;
case 'affirm':select('What would help you start the day?',['Courage','Calm','Focus'],i=>['“I can take the first step before I feel ready.”','“I can take my time. I do not have to answer everything today.”','“I will finish one thing that matters to me today.”'][i],0);break;
}
})();
