// Internal hash routes are real history entries with independent scroll positions.
const META='jdPortfolioNavigation';
const PREFIX='jd-nav-v1:';
export const isPortfolioHash=hash=>/^#(?:home|work|studio(?:-(?:orbit|northstar|atlas|daybreak|pocket|form-field|commerce|workflow|booking|money|shop|wellbeing))?|products(?:-(?:runveriq|riddle|afterfight|translator|affirm))?|services|offer[0-8]|youtube|writing|support|contact)$/.test(hash);
export const normalizeHash=hash=>isPortfolioHash(hash)?hash:'#home';
export const parentHash=hash=>hash.startsWith('#products-')?'#products':hash.startsWith('#studio-')?'#studio':/^#offer[0-8]$/.test(hash)?'#services':'#home';
export function createPortfolioHistory(win,makeKey=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)){
 const memory=new Map();
 const get=key=>{try{return win.sessionStorage.getItem(PREFIX+key)??memory.get(key)}catch{return memory.get(key)}};
 const put=(key,value)=>{memory.set(key,String(value));try{win.sessionStorage.setItem(PREFIX+key,String(value))}catch{}};
 const getMeta=()=>{const m=win.history.state?.[META];return m&&typeof m.key==='string'&&typeof m.chain==='string'&&Number.isInteger(m.index)&&m.index>=0&&isPortfolioHash(m.hash)?m:null};
 const write=(meta,method,hash)=>{const existing=win.history.state;win.history[method]({...((existing&&typeof existing==='object')?existing:{}),[META]:meta},'',hash)};
 const readHash=()=>normalizeHash(win.location.hash);
 const position=entry=>{const value=Number(get('position:'+entry.key));return Number.isFinite(value)&&value>=0?value:0};
 const remember=(entry,y)=>{if(entry&&Number.isFinite(y))put('position:'+entry.key,Math.max(0,y))};
 const getMax=entry=>Math.max(entry.index,Number(get('max:'+entry.chain))||0);
 const snapshot=(entry,restore=false)=>({...entry,restore,canBack:entry.index>0,canForward:entry.index<getMax(entry)});
 function initialize(){
  const hash=readHash(),old=getMeta();
  if(old&&old.hash===hash)return snapshot(old,true);
  const entry={key:makeKey(),chain:makeKey(),index:0,hash,previousHash:null};
  write(entry,'replaceState',win.location.hash||win.location.pathname+win.location.search);
  put('max:'+entry.chain,0);return snapshot(entry,false);
 }
 function push(current,hash){
  hash=normalizeHash(hash);
  const entry={key:makeKey(),chain:current.chain,index:current.index+1,hash,previousHash:current.hash};
  write(entry,'pushState',hash);put('max:'+entry.chain,entry.index);return snapshot(entry,false);
 }
 function locationChanged(current){
  const hash=readHash(),old=getMeta();
  if(old&&old.hash===hash){if(old.key===current?.key)return null;return snapshot(old,true)}
  // Direct fragment edits or non-managed history entries are safe new roots.
  return initialize();
 }
 return {initialize,push,locationChanged,remember,position};
}
