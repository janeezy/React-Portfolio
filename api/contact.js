'use strict';
const {createHash}=require('node:crypto');
const topics=['General message','Automation project','Payments and integrations','Product development','Video and design','Hiring and collaboration','AI filmmaking masterclass','Private AI lesson','Team AI workshop','Technical & product consulting'];
const windows=new Map();
function accept(ip){
  const now=Date.now();
  if(windows.size>=5000) for(const [key,record] of windows)if(record.until<=now)windows.delete(key);
  if(windows.size>=5000&&!windows.has(ip))return false;
  const last=windows.get(ip);
  if(!last||last.until<=now){windows.set(ip,{count:1,until:now+600000});return true}
  return ++last.count<=4;
}
module.exports=async function contact(req,res){
  const finish=(status)=>{res.statusCode=status;res.end(JSON.stringify({ok:status===200}))};
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return finish(405)}
  if(!['https://www.janeduru.site','https://janeduru.site'].includes(req.headers.origin))return finish(403);
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return finish(415);
  if(Number(req.headers['content-length']||0)>14000)return finish(413);
  let body;
  try{body=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{return finish(400)}
  if(!body||typeof body!=='object'||body.website!==''||!Number.isFinite(body.elapsed)||body.elapsed<1000)return finish(400);
  const {name,email,message,topic}=body;
  if(!topics.includes(topic)||[name,email,message].some(s=>typeof s!=='string'||s.includes('\0'))||name.trim().length<2||name.length>80||/[\r\n]/.test(name)||email.length>200||!/^[^\s<>,;@"\\]+@[^\s<>,;@"\\]+\.[^\s<>,;@"\\]+$/.test(email)||message.trim().length<10||message.length>2000)return finish(400);
  const {JD_SEND_KEY,JD_SEND_FROM,JD_CONTACT_TO}=process.env;
  if(!JD_SEND_KEY||!JD_SEND_FROM||!JD_CONTACT_TO)return finish(503);
  const ip=req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||req.socket?.remoteAddress||'unknown';
  if(!accept(ip))return finish(429);
  const payload={from:'Jane Duru Portfolio <'+JD_SEND_FROM+'>',to:[JD_CONTACT_TO],reply_to:email,subject:(topics.indexOf(topic)>=6?'Class enquiry · ':'Website enquiry · ')+topic,text:[topic,'',name,email,'',message].join('\n')};
  const key=createHash('sha256').update(JSON.stringify(payload)).update(String(Math.floor(Date.now()/600000))).digest('hex');
  try{
    const reply=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+JD_SEND_KEY,'Idempotency-Key':'jd-'+key},body:JSON.stringify(payload),signal:AbortSignal.timeout(8500)});
    return finish(reply.ok&&(await reply.json()).id?200:502);
  }catch{return finish(502)}
};
