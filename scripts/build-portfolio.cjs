'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'), site=path.join(root,'portfolio'),out=path.join(root,'build');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
// Keep existing demo pages, documents and externally linked resources.
fs.mkdirSync(out,{recursive:true});
fs.cpSync(path.join(root,'public'),out,{recursive:true});
fs.cpSync(site,out,{recursive:true});
for(const entry of ['portfolio.js','launch.js','social.js','products.js','../api/feed.js','../api/contact.js']){
 const r=spawnSync(process.execPath,['--check',entry],{cwd:site,stdio:'inherit'});
 assert.equal(r.status,0,entry);
}
const home=path.join(out,'index.html');
const markup=fs.readFileSync(home,'utf8');
if(process.env.JD_SEND_KEY && process.env.JD_SEND_FROM && process.env.JD_CONTACT_TO) {
 fs.writeFileSync(home,markup.replace('<html lang="en"','<html data-contact-delivery lang="en"'));
}
for(const name of ['assets/jd-mark.svg','studio/showreel.mp4','studio/showreel-mobile.mp4','assets/zemio/jane.webp','books/series-1.webp','books/series-2.webp','books/series-3.webp']){
 assert.ok(fs.statSync(path.join(out,name)).size>0,name);
}
for (const section of ['contact','library','learn','automation','support','writing'])assert.ok(markup.includes('id="'+section+'"'),section);
const paths=['/'];
for(const name of fs.readdirSync(path.join(site,'products'))){
 const url='/products/'+name+'/';
 assert.ok(markup.includes('href="'+url+'"'));
 assert.ok(fs.existsSync(path.join(out,url,'index.html')));
 if(!/name="robots" content="noindex/.test(fs.readFileSync(path.join(out,url,'index.html'),'utf8')))paths.push(url);
}
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(p=>'<url><loc>https://www.janeduru.site'+p+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log('Portfolio checked and built. Pages:',paths.length);
