const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/components/PortfolioHistory.js'),'utf8');
const moduleURL='data:text/javascript;base64,'+Buffer.from(src).toString('base64');
function browser(url='https://www.janeduru.site/'){
 let entries=[{url,state:null}],i=0;
 const store=new Map();
 const win={get location(){return new URL(entries[i].url)},sessionStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v))},history:{get state(){return entries[i].state},replaceState(state,_,u){entries[i]={state,url:new URL(u,entries[i].url).href}},pushState(state,_,u){entries=entries.slice(0,i+1);entries.push({state,url:new URL(u,entries[i].url).href});i++},back(){if(i>0)i--},forward(){if(i<entries.length-1)i++}},get length(){return entries.length}};
 return win;
}
(async()=>{
 const {createPortfolioHistory,parentHash,isPortfolioHash}=await import(moduleURL);
 let n=0,key=()=>String(++n);const win=browser();
 const nav=createPortfolioHistory(win,key);
 let home=nav.initialize();assert.equal(home.hash,'#home');assert.equal(home.canBack,false);assert.equal(home.canForward,false);
 nav.remember(home,1260);
 let products=nav.push(home,'#products');assert.equal(products.canBack,true);assert.equal(products.canForward,false);assert.equal(nav.position(home),1260);
 nav.remember(products,940);
 let detail=nav.push(products,'#products-afterfight');assert.equal(detail.previousHash,'#products');assert.equal(nav.position(detail),0);
 nav.remember(detail,235);
 win.history.back();let returned=nav.locationChanged(detail);
 assert.equal(returned.hash,'#products');assert.equal(returned.canForward,true);assert.equal(returned.restore,true);assert.equal(nav.position(returned),940);
 assert.equal(nav.locationChanged(returned),null,'Duplicate popstate/hashchange must not re-route');
 win.history.back();let returnedHome=nav.locationChanged(returned);assert.equal(returnedHome.hash,'#home');assert.equal(nav.position(returnedHome),1260);assert.equal(returnedHome.canBack,false);assert.equal(returnedHome.canForward,true);
 win.history.forward();let forward=nav.locationChanged(returnedHome);assert.equal(forward.key,products.key);assert.equal(nav.position(forward),940);
 win.history.forward();let forwardDetail=nav.locationChanged(forward);assert.equal(forwardDetail.key,detail.key);assert.equal(nav.position(forwardDetail),235);
 win.history.back();let branch=nav.locationChanged(forwardDetail);let writing=nav.push(branch,'#writing');assert.equal(writing.canForward,false);assert.equal(win.length,3);
 let reload=createPortfolioHistory(win,key);reload.remember(writing,777);let reloaded=reload.initialize();assert.equal(reloaded.key,writing.key);assert.equal(reload.position(reloaded),777);
 const direct=browser('https://www.janeduru.site/#products-riddle');const directNav=createPortfolioHistory(direct,key);assert.equal(directNav.initialize().canBack,false);assert.equal(parentHash('#products-riddle'),'#products');assert.equal(parentHash('#offer6'),'#services');assert.equal(parentHash('#studio-form-field'),'#studio');assert.equal(isPortfolioHash('#not-a-page'),false);assert.equal(isPortfolioHash('#studio-form-field'),true);
 console.log('PASS portfolio navigation: back, forward, unique entry positions, duplicate events, new branch, reload and direct-link fallback');
})().catch(err=>{console.error(err);process.exitCode=1});
