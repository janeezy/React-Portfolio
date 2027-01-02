(() => {
  'use strict';
  if(!serviceHost)return;const tabs=document.querySelector('#socialFilters');
  const posts=document.querySelector('#posts');
  if (!tabs||!posts) return;
  const featured=document.querySelector('.writingGrid .feature');
  const selected=()=>tabs.querySelector('[aria-pressed=true]')?.textContent.trim().toLowerCase();
  const patterns={
    substack:/^https:\/\/janeezyofficial\.substack\.com\/p\/[a-zA-Z0-9_-]+\/?$/,
    x:/^https:\/\/x\.com\/iamjaneezy\/status\/\d+$/,
    threads:/^https:\/\/(?:www\.)?threads\.(?:com|net)\/@iam_janeezy\/post\/[\w-]+\/?$/i
  };
  const labels={substack:'Substack',x:'X',threads:'Threads'};
  const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/Lisbon'});
  const memo=new Map();
  const queued=new Map();
  async function getItems(platform) {
    const saved=memo.get(platform);
    if(saved?.until>Date.now()) return saved.items;
    if(queued.has(platform)) return queued.get(platform);
    const task=(async()=>{
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),8500);
      try {
        const response=await fetch('/api/feed?platform='+platform,{signal:controller.signal,headers:{Accept:'application/json'},credentials:'same-origin'});
        if(!response.ok||!response.headers.get('content-type')?.includes('application/json')) throw Error();
        const data=await response.json();
        if(data.platform!==platform||!Array.isArray(data.items))throw Error();
        const items=data.items.filter(i=>typeof i?.title==='string' && typeof i.url==='string' && patterns[platform].test(i.url) && Number.isFinite(Date.parse(i.date))).slice(0,6);
        if(items.length){
          memo.set(platform,{items,until:Date.now()+300000});
          return items;
        }
      } catch { /* The curated selections are already accessible without a feed. */ }
      finally { clearTimeout(timer); }
      memo.set(platform,{items:[],until:Date.now()+60000});
      return [];
    })();
    queued.set(platform,task);
    try {return await task;} finally {queued.delete(platform);}
  }
  function link(item,platform) {
    const a=document.createElement('a');
    a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';
    const meta=document.createElement('span');
    meta.className='kicker';
    meta.textContent=date.format(new Date(item.date))+' · '+labels[platform];
    a.append(meta,document.createTextNode(item.title));
    return a;
  }
  // X supplies its own public profile widget. Keep the hand-picked links when
  // a visitor blocks embeds, declines third-party cookies or isn't signed in.
  let widget;
  function showX(visible) {
    if(widget) { widget.hidden=!visible; return; }
    if(!visible) return;
    widget=document.createElement('div');
    widget.setAttribute('aria-label','More posts from Jane on X');
    widget.style.minWidth='0';
    widget.style.maxWidth='100%';
    widget.style.overflow='hidden';
    const anchor=document.createElement('a');
    anchor.className='twitter-timeline';
    anchor.href='https://twitter.com/iamjaneezy';
    anchor.setAttribute('aria-label','View Jane’s X timeline');
    Object.assign(anchor.dataset,{theme:'dark',height:'420',dnt:'true',chrome:'noheader nofooter noborders transparent'});
    widget.append(anchor);
    posts.after(widget);
    const script=document.createElement('script');
    script.src='https://platform.twitter.com/widgets.js';
    script.async=true;
    script.referrerPolicy='no-referrer';
    document.head.append(script);
  }
  let revision=0;
  async function sync() {
    const platform=selected(), run=++revision;
    if(!Object.hasOwn(patterns,platform)) return;
    if(platform!=='x') showX(false);
    const items=await getItems(platform);
    if(run!==revision||selected()!==platform) return;
    const visible=items.filter(item=>item.url!==featured?.href).slice(0,4);
    if(visible.length) {
      // The cover and caption belong to the hand-picked feature. Fresh posts
      // occupy the list beside it so they never inherit another article's art.
      posts.replaceChildren(...visible.map(item=>link(item,platform)));
    }
    showX(platform==='x'&&!visible.length);
  }
  tabs.addEventListener('click',()=>queueMicrotask(sync));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
  setInterval(()=>{if(!document.hidden)sync()},300000);
  sync();
})();
