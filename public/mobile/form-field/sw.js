const base='jd-form-field-',name=base+'b9834bfb3ce1',assets=["index.html","install.js","manifest.webmanifest","icon-192.png","icon-512.png","chair.webp","lamp.webp","vase.webp","table.webp"];
const byFile=f=>new URL(f,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets.map(byFile))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(base)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const requested=new URL(e.request.url),dir=self.registration.scope;
  if(!requested.href.startsWith(dir))return;
  const file=requested.pathname.slice(new URL(dir).pathname.length)||'index.html';
  if(!assets.includes(file))return;
  e.respondWith(caches.open(name).then(async c=>{
    const hit=await c.match(byFile(file));
    if(file!=='index.html'&&hit)return hit;
    try{const response=await fetch(e.request);return response.ok||!hit?response:hit}
    catch{return hit||Response.error()}
  }));
});
