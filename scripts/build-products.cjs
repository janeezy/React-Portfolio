(function(){
const fs=require('node:fs');
const out=__dirname+'/../portfolio';
const read=n=>fs.readFileSync(out+'/'+n,'utf8');
const save=(n,c)=>fs.writeFileSync(out+'/'+n,c);
const catalog=[
 {id:'riddle',name:'The Riddle Playground',status:'Early access',type:'Games & books',line:'A game night that starts with one question.',desc:'I’m bringing my riddle books to life with Big Head and Side Eye. Play a round in your browser, challenge a friend or take the books to the table.',alt:'Big Head and Side Eye inspecting a locked puzzle box together.',hero:'Think you can outsmart these two?',cta:'Try a riddle',story:'From the page to the playground',reason:'The best part of a riddle is the moment everyone is absolutely certain they’re right. I wanted to take that energy off the page and put it into a game people could play together on their phones.',role:'I’m building the game around short rounds, optional hints and two hosts with very different opinions. A new player should be able to start guessing in seconds.',sample:'A warm-up round',next:'cashproof',url:'https://theriddleplaygound.com/play',go:'Play the game'},
 {id:'cashproof',name:'Cashproof',status:'In the pipeline',teaser:true,next:'versionut'},
 {id:'versionut',name:'Versionut',status:'In the pipeline',teaser:true,next:'afterfight',alt:'Versionut monogram'},
 {id:'afterfight',name:'AfterFight',status:'In development',type:'Relationships',line:'A way back to each other after an argument.',desc:'I’m building a place for couples to pause, reflect and pick up a difficult conversation when they’re both ready.',alt:'Two small figures reaching towards each other in a glowing garden.',hero:'The argument ended. What do you say next?',cta:'Try a check-in',story:'Space to come back on your own terms',reason:'Sometimes one person is ready to talk while the other is still finding the words. A request for space can feel like silence to the person waiting.',role:'My starting point is a small, voluntary check-in. Each person can take time, say what they need and decide when they want to reconnect. I’m also exploring ways for couples to remember their good days together.',sample:'A private check-in',next:'runveriq'},
 {id:'runveriq',name:'Runveriq',status:'In the pipeline',type:'AI & developer tools',line:'See what repeated AI coding attempts are costing your team.',desc:'I’m exploring how engineering teams can spot costly loops when a coding assistant keeps attempting the same task.',hero:'What did that last retry cost?',cta:'Compare retries',story:'Knowing when to intervene',reason:'The first coding attempt can look inexpensive. A series of retries on the same problem tells a different story. A monthly bill makes it hard to see which task consumed the budget.',role:'I want a team to be able to see the cost of a single task, decide when a human should take over and recognise the next expensive pattern.',sample:'Illustrative task costs',next:'translator'},
 {id:'translator',name:'Translation app',status:'In the pipeline',type:'Language · Working title',line:'Make everyday conversations easier across languages.',desc:'I’m exploring a simpler way to help two people understand each other in everyday situations, even when they don’t share a language.',hero:'A small question can stop a whole conversation.',cta:'See an example',story:'Built around everyday moments',reason:'At a station, a shop or an appointment, the hardest part can be showing the other person exactly what you mean before the moment passes.',role:'The idea I’m testing is a clear, two-sided conversation that is easy to read on one phone. The working title and scope are still open.',sample:'A sample exchange',next:'affirm'},
 {id:'affirm',name:'I Affirm It Now',status:'App in the pipeline',type:'Music & wellbeing',line:'A daily practice built around my affirmation music.',desc:'I make music for people finding their feet again. I’m exploring an app that brings those songs and short affirmations into a daily routine.',hero:'What do you need to hear today?',cta:'Pick an affirmation',story:'From a song to a daily practice',reason:'A song can give you a sentence to hold on to. I’m interested in what happens when you take that sentence into the next part of your day.',role:'The music is already on YouTube. The app is a separate idea in my pipeline, built around choosing a moment for yourself and returning to it.',sample:'Choose a mood',next:'riddle',url:'https://www.youtube.com/@iaffirmitnow',go:'Listen on YouTube'}
];
const html=read('index.html');
const brand=html.match(/<a href="#top" class="brand".*?<\/a>/)[0].replace('href="#top"','href="/"');
const pagePath=p=>`/products/${p.id}/`;
const cover=(p,lazy=true)=>`<div class="keyArt ${p.id}">${p.alt?`<img alt="${p.alt}" ${lazy?'loading="lazy"':'fetchpriority="high"'} width="1672" height="941" src="/assets/zemio/${p.id}.webp">`:vectorArt(p)}<span class="gleam"></span></div>`;
function vectorArt(p){
 if(p.id==='cashproof')return '<span class="initial" aria-hidden="true">C</span>';
 const shape=p.id==='runveriq'?`<g transform="translate(480 275)">${Array.from({length:16},(_,i)=>`<ellipse cx="0" cy="0" rx="226" ry="113" fill="none" stroke="url(#ink)" stroke-width="8" transform="rotate(${i*11.25})" opacity="${.28+i*.043}"/>`).join('')}</g>`:p.id==='translator'?`<g transform="translate(480 270)">${Array.from({length:45},(_,i)=>{const h=14+Math.pow(Math.cos(i*.17),2)*Math.sin(i*Math.PI/44)*288;return `<rect fill="url(#ink)" rx="4" x="${i*14-315}" width="9" y="${-h/2}" height="${h}"/>`}).join('')}</g>`:`<circle cx="480" cy="250" r="152" fill="url(#ink)"/><g stroke="url(#ink)">${Array.from({length:27},(_,i)=>`<path d="M${258+i*5} ${400+i*5}q100 -${20+i*3} ${370-i*7} 0" fill="none" stroke-width="2"/>`).join('')}</g>`;
 return `<svg class="conceptArt" aria-hidden="true" viewBox="0 0 960 540"><defs><linearGradient id="ink" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="var(--tone)"/><stop offset="1" stop-color="#242339"/></linearGradient></defs>${shape}</svg>`
}
const tile=p=>p.teaser?`<a href="${pagePath(p)}" class="labProduct upcoming">
 ${cover(p)}
 <div class="labMeta"><span>${p.status}</span><span>Zemio Labs</span></div>
 <h3>${p.name}</h3>
 <span class="underline">Launch updates</span>
</a>`:`<a href="${pagePath(p)}" class="labProduct">
 ${cover(p)}
 <div class="labMeta"><span>${p.status}</span><span>${p.type}</span></div>
 <h3>${p.name}</h3>
 <p>${p.line}</p>
 <span class="underline">Explore ${p.id==='riddle'?'the game':p.name}</span>
</a>`;
const listing=`<section id="products" class="section muted"><div class="wrap">
<div class="titleRow"><div><p class="kicker">Zemio Labs portfolio</p><h2>Products I’m building<span>.</span></h2></div>
<p>I’m Jane Duru, co-founder of Zemio Labs. I design and build these products. Try a demo or follow the ones still in the pipeline.</p></div>
<div class="labGallery">${catalog.slice(0,4).map(tile).join('')}</div>
<div class="shipped"><div><p class="kicker">Previously shipped</p><h3>Ohh</h3></div><p>I helped launch Ohh on iOS and Android. The relationship app attracted paying customers before it closed.</p><button class="btn outline" data-book>Discuss a product</button></div>
<div class="also"><h3>Also in the pipeline</h3>${catalog.slice(4).map(p=>`<a href="${pagePath(p)}"><b>${p.name}</b><span>${p.line}</span><span class="underline">Explore</span></a>`).join('')}</div>
</div></section>`;
const newsletter=`<section id="writing" class="section muted"><div class="wrap">
<div class="titleRow journalTitle"><div><p class="kicker">My Substack newsletter</p><h2>The Uncomfortable Question<span>.</span></h2></div>
<div class="journalInvite"><p>Who gets paid when AI saves you time? I write about what I build, what fails and what it takes to turn a skill into income. Subscribe free and I’ll send each new piece to your inbox.</p>
<a class="btn red" href="https://janeezyofficial.substack.com/subscribe">Subscribe free on Substack</a></div>
</div>
<div class="writingGrid">
<a href="https://janeezyofficial.substack.com/p/how-i-would-make-my-first-5000-with" class="feature"><img loading="lazy" width="2000" height="800" src="/assets/zemio/substack.webp" alt="Your knowledge. Their €5,000 invoice."><p class="kicker">2 Jan 2027 · Practical guide</p><h3>How I Would Make My First €5,000 With AI in 2027</h3><p class="snippet">You already know which task costs your employer hours every week. How would you turn the fix into something another business would buy?</p><span class="underline">Read the guide</span> <small>Free subscription to finish</small></a>
<div class="latest"><div class="filters" id="socialFilters" aria-label="Writing by platform"></div><div id="posts"></div><a class="underline" href="https://janeezyofficial.substack.com/archive">All articles on Substack</a></div></div></div></section>`;
const content=html
  .replace(/<section id="products"[\s\S]*?<\/section>/,()=>listing)
  .replace(/<section id="writing"[\s\S]*?<\/section>/,()=>newsletter);
save('index.html',content);
for(const p of catalog){
if(p.teaser){
 // Keep private projects on a separate template with no demo data or scripts.
 fs.mkdirSync(out+'/products/'+p.id,{recursive:true});
 save('products/'+p.id+'/index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0e0e10">
<meta name="robots" content="noindex,nosnippet,noarchive">
<title>${p.name} · Zemio Labs</title>
<meta name="description" content="${p.name} is in the pipeline at Zemio Labs.">
<meta property="og:title" content="${p.name} · Zemio Labs">
<meta property="og:description" content="In the pipeline at Zemio Labs.">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${p.name} · Zemio Labs">
<meta name="twitter:description" content="In the pipeline at Zemio Labs.">
<link rel="icon" href="/assets/jd.svg?v=20270102" type="image/svg+xml">
<link rel="stylesheet" href="/main.css?v=studio4">
<link rel="stylesheet" href="/products.css?v=5"><link rel="stylesheet" href="/launch.css?v=1"></head>
<body class="singleProduct teaserPage">
<header><div class="wrap bar">${brand}<a class="backLab" href="/#products">All products</a></div></header>
<main><section class="projectHero wrap">
 <div class="projectName"><p class="kicker">Zemio Labs &nbsp;/&nbsp; ${p.status}</p><h1>${p.name}</h1></div>
 ${cover(p,false)}
 <div class="projectIntro"><p>I’m building ${p.name} at Zemio Labs. I’ll share more in my newsletter when it’s ready.</p>
 <div class="actions"><a class="btn hire" href="https://janeezyofficial.substack.com/subscribe" target="_blank" rel="noopener noreferrer">Subscribe for updates</a><a href="/#products" class="underline">See other products</a></div></div>
</section></main>
<footer class="wrap"><a href="/">Jane Duru</a><a href="/#contact">Work with me</a><a href="/#support">Support my work</a></footer>
</body></html>`);
 continue;
}
const dest=catalog.find(c=>c.id===p.next);
const inquiry=`mailto:zemiolabs@gmail.com?subject=${encodeURIComponent(p.name+' · Product updates')}&body=${encodeURIComponent('Hi Jane,\n\nI’d like to hear when '+p.name+' is ready to try.\n\nThank you!')}`;
const action=p.url?`<a href="${p.url}" class="btn red" target="_blank" rel="noopener noreferrer">${p.go}</a>`:`<a class="btn red" href="${inquiry}">Email me about ${p.id==='translator'?'this app':p.name}</a>`;
fs.mkdirSync(out+'/products/'+p.id,{recursive:true});
save('products/'+p.id+'/index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0e0e10">
<title>${p.name} · Jane Duru at Zemio Labs</title>
<meta name="description" content="${p.desc}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:creator" content="@iamjaneezy">
<meta property="og:title" content="${p.name} · Zemio Labs"><meta property="og:description" content="${p.desc}">${p.alt?`<meta property="og:image" content="https://www.janeduru.site/assets/zemio/${p.id}.webp">`:'<meta property="og:image" content="https://www.janeduru.site/jane-duru-social-20261209-v2.png">'}
<link rel="icon" href="/assets/jd.svg?v=20270102" type="image/svg+xml">
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/main.css?v=studio4">
<link rel="stylesheet" href="/products.css?v=5"><link rel="stylesheet" href="/launch.css?v=1"><script defer src="/products.js?v=5"></script></head>
<body class="singleProduct" data-product="${p.id}">
<header><div class="wrap bar">${brand}<a class="backLab" href="/#products">All products</a></div></header>
<main><section class="projectHero wrap">
 <div class="projectName"><p class="kicker">Zemio Labs &nbsp;/&nbsp; ${p.status}</p><h1>${p.name}</h1></div>
 ${cover(p,false)}
 <div class="projectIntro"><h2>${p.hero}</h2><p>${p.desc}</p><div class="actions"><a class="btn hire" href="#preview">${p.cta}</a>${p.url?`<a class="underline" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.go}</a>`:`<a class="underline" href="${inquiry}">Ask about early access</a>`}</div></div>
</section>
<section class="muted" id="preview"><div class="wrap sampleScene"><div class="builderStory"><p class="kicker">Why I’m building ${p.id==='translator'?'it':p.name}</p><h2>${p.story}<span>.</span></h2><p>${p.reason}</p><p>${p.role}</p><div class="byline"><img src="/assets/zemio/jane-day.webp" alt="" width="45" height="45"><div>Jane Duru<small>Product builder &amp; co-founder, Zemio Labs</small></div></div></div>
<div class="previewCase"><div class="eyebrow">${p.id==='riddle'?'Play a round':'Interactive concept'}</div><h3>${p.sample}</h3><div id="example"></div>${p.id!=='riddle'?'<div class="note">Illustrative preview · Sample content only</div>':''}</div>
</div></section>
<section class="wrap productEnd"><div><p class="kicker">${p.type} &nbsp; / &nbsp; ${p.status}</p><h2>${p.id==='riddle'?'Ready for another round?':p.id==='affirm'?'Hear the music.':'Interested in '+p.name+'?'}</h2>
<div class="actions">${action}${p.id==='riddle'?'<a href="/#library" class="underline" target="_blank" rel="noopener noreferrer">Browse the books</a><a class="underline" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@theriddleplayground">YouTube</a><a class="underline" target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@theriddleplayground">TikTok</a>':`<a class="underline" href="/#contact">Work with me</a>`}</div></div>
<a class="moreProduct" href="${pagePath(dest)}"><span>Next product</span><strong>${dest.name}</strong>${cover(dest)}</a></section></main>
<footer class="wrap"><a href="/#products">Zemio Labs portfolio</a><a href="https://www.fiverr.com/janeezy1" target="_blank" rel="noopener noreferrer">Hire me on Fiverr</a><a href="/#writing">My newsletter</a><a href="/#support">Support my work</a></footer>
</body></html>`);
}
})();
