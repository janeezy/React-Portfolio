'use strict';
// Vercel Node function. This endpoint reads fixed sources and returns only
// headline, canonical public URL and date. It never proxies client-provided URLs.
const sources = new Map([
  ['substack', substack],
  ['threads', threads],
  ['x', xTimeline]
]);
const cache = new Map();
const inflight = new Map();
const freshness = 300;
const maxAge = 24 * 60 * 60 * 1000;

async function read(url, signal, bearer) {
  const headers = { Accept: bearer ? 'application/json' : 'application/rss+xml, application/xml, text/xml' };
  if (bearer) headers.Authorization = 'Bearer ' + bearer;
  const response = await fetch(url, { signal, headers, redirect: 'error' });
  if (!response.ok || !response.body) throw new Error('Unavailable');
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 8 * 1024 * 1024) throw new Error('Oversize feed');
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf8');
  return bearer ? JSON.parse(text) : text;
}
function decode(s) {
  return s.replace(/&(amp|quot|apos|gt|lt|nbsp|#x[0-9a-f]{1,6}|#\d{1,7});/gi, (orig, entity) => {
    const k=entity.toLowerCase();
    if (k[0] !== '#') return {amp:'&',quot:'"',apos:"'",gt:'>',lt:'<',nbsp:' '}[k] || orig;
    const c=k[1]==='x' ? parseInt(k.slice(2),16) : Number(k.slice(1));
    return c>0 && c<=0x10ffff && !(c>=0xd800 && c<=0xdfff) ? String.fromCodePoint(c) : '';
  });
}
function entry(platform, rawTitle, link, stamp) {
  if (typeof link!=='string' || typeof rawTitle!=='string' || typeof stamp!=='string') return;
  let url;
  try { url = new URL(link); } catch { return; }
  if (url.protocol!=='https:' || url.username || url.password || url.port) return;
  const target = url.origin+url.pathname;
  const policy = {
    substack:/^https:\/\/janeezyofficial\.substack\.com\/p\/[a-zA-Z0-9_-]+\/?$/,
    x:/^https:\/\/x\.com\/iamjaneezy\/status\/\d+$/,
    threads:/^https:\/\/(?:www\.)?threads\.(?:com|net)\/@iam_janeezy\/post\/[\w-]+\/?$/i
  };
  if (!policy[platform].test(target)) return;
  const ts=Date.parse(stamp);
  if (!Number.isFinite(ts)) return;
  let title = rawTitle.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/gu,' ').trim();
  if (!title) return;
  const chars=Array.from(title);
  if (chars.length>160) title=chars.slice(0,157).join('').replace(/\s+\S*$/,'')+'…';
  return { title, url:target, date:new Date(ts).toISOString() };
}
async function substack(signal) {
  const xml=await read('https://janeezyofficial.substack.com/feed',signal);
  const items=[];
  for(const [,body] of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)){
    const value=(key)=>{
      const m = body.match(new RegExp('<'+key+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+key+'>','i'));
      if (!m) return '';
      return decode(m[1].trim().replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/,'$1').trim());
    };
    items.push(entry('substack',value('title'),value('link'),value('pubDate')));
    if (items.length>=40) break;
  }
  return items;
}
async function threads(signal) {
  const token=process.env.THREADS_ACCESS_TOKEN;
  if (!token) return [];
  const data=await read('https://graph.threads.net/v1.0/me/threads?fields=username,text,permalink,timestamp&limit=12',signal,token);
  return data.data.filter(p=>p.username?.toLowerCase()==='iam_janeezy')
    .map(p=>entry('threads',p.text||'View a new post on Threads',p.permalink,p.timestamp));
}
let xId;
// The optional API has usage charges. X's public widget is the default.
async function xTimeline(signal) {
  const token=process.env.X_BEARER_TOKEN;
  if (process.env.PORTFOLIO_X_API!=='on' || !token) return [];
  if (!xId) {
    const user=await read('https://api.x.com/2/users/by/username/iamjaneezy?user.fields=protected',signal,token);
    if (user.data?.username?.toLowerCase()!=='iamjaneezy'||user.data.protected!==false||!/^\d+$/.test(user.data.id)) return [];
    xId=user.data.id;
  }
  const data=await read('https://api.x.com/2/users/'+xId+'/tweets?max_results=5&exclude=retweets,replies&tweet.fields=created_at',signal,token);
  return data.data.map(p=>entry('x',decode(p.text||''),'https://x.com/iamjaneezy/status/'+p.id,p.created_at));
}
async function refresh(platform, prev) {
  const now=Date.now();
  try {
    const items=(await sources.get(platform)(AbortSignal.timeout(6200))).filter(Boolean)
      .sort((a,b)=>b.date.localeCompare(a.date)).filter((item,i,all)=>all.findIndex(v=>v.url===item.url)===i).slice(0,6);
    if(items.length) return { platform, status:'live', items, loaded:now, until:now+freshness*1000 };
  } catch { /* Missing upstream data must never remove the published portfolio selections. */ }
  const stale=prev?.items.length && now-prev.loaded<maxAge;
  return {platform,status:stale?'stale':'unavailable',items:stale?prev.items:[],loaded:prev?.loaded||0,until:now+60000};
}
async function latest(platform) {
  const old=cache.get(platform);
  if(old?.until>Date.now()) return old;
  if(!inflight.has(platform)) inflight.set(platform,refresh(platform,old).then(v=>{cache.set(platform,v);return v;}).finally(()=>inflight.delete(platform)));
  return inflight.get(platform);
}
module.exports=async function handler(req,res) {
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options','nosniff');
  if (req.method!=='GET') {res.setHeader('Allow','GET');res.statusCode=405;return res.end('{}');}
  const platform=new URL(req.url,'https://www.janeduru.site').searchParams.get('platform');
  if(!sources.has(platform)) {res.statusCode=400;return res.end('{}');}
  const {status,items}=await latest(platform);
  res.setHeader('Cache-Control','public, max-age=30');
  res.setHeader('Vercel-CDN-Cache-Control','public, max-age='+(status==='live'?freshness:60)+', stale-while-revalidate=60');
  res.end(JSON.stringify({platform,status,items}));
};
