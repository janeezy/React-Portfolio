// Generate branded raster files at build time, using the original portrait.
// The social preview is static; social crawlers do not need to execute JavaScript.
const fs=require('fs');
const path=require('path');
const {Resvg}=require('@resvg/resvg-js');
const publicDir=path.resolve(__dirname,'../public');
const icon=fs.readFileSync(path.join(publicDir,'jd-brand-20261208.svg'),'utf8');
const render=(svg,width)=>Buffer.from(new Resvg(svg,{fitTo:{mode:'width',value:width},font:{loadSystemFonts:true,defaultFontFamily:'DejaVu Sans'}}).render().asPng());
for(const n of [32,48,180,192,512]){
  const png=render(icon,n);
  fs.writeFileSync(path.join(publicDir,'jd-brand-20261208-'+n+'.png'),png);
  if(n===48){const header=Buffer.alloc(22);header.writeUInt16LE(1,2);header.writeUInt16LE(1,4);header[6]=48;header[7]=48;header.writeUInt16LE(1,10);header.writeUInt16LE(32,12);header.writeUInt32LE(png.length,14);header.writeUInt32LE(22,18);fs.writeFileSync(path.join(publicDir,'favicon.ico'),Buffer.concat([header,png]));}
}
const photo=fs.readFileSync(path.join(publicDir,'IMG.png')).toString('base64');
const logo=icon.replace(/<svg[^>]*>/,'<svg x="54" y="46" width="69" height="69" viewBox="0 0 64 64">');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630"><defs><clipPath id="portrait"><rect x="810" y="35" width="354" height="560" rx="22"/></clipPath><linearGradient id="shade" x2="0" y2="1"><stop offset=".66" stop-color="#20222b" stop-opacity="0"/><stop offset="1" stop-color="#20222b" stop-opacity=".85"/></linearGradient></defs><rect width="1200" height="630" fill="#f8f6f1"/><path d="M0 0H1200V11H0Z" fill="#a93629"/><rect x="793" y="25" width="381" height="580" rx="30" fill="#edc1b1"/><g clip-path="url(#portrait)"><image x="810" y="35" width="354" height="560" preserveAspectRatio="xMidYMin slice" xlink:href="data:image/png;base64,${photo}"/><rect x="810" y="35" width="354" height="560" fill="url(#shade)"/></g>${logo}<g font-family="DejaVu Sans, Arial, sans-serif"><text x="143" y="77" font-size="31" font-weight="700" fill="#191a20">Jane Duru</text><text x="144" y="105" font-size="15" font-weight="700" fill="#a93629">SOFTWARE · AUTOMATION · PRODUCT · CX</text><path d="M54 144H748" stroke="#dedbd4"/><text x="53" y="225" font-size="64" font-weight="700" letter-spacing="-2.7" fill="#191a20">Software that</text><text x="53" y="299" font-size="64" font-weight="700" letter-spacing="-2.7" fill="#a93629">moves businesses</text><text x="53" y="372" font-size="64" font-weight="700" letter-spacing="-2.7" fill="#a93629">forward.</text><text x="57" y="428" font-size="25" fill="#53565e">Build software. Automate operations.</text><text x="57" y="463" font-size="25" fill="#53565e">Solve technical problems. Improve CX.</text><path d="M54 500H748" stroke="#dedbd4"/><text x="57" y="539" font-size="19" font-weight="700" fill="#191a20">AI · SaaS · Product · Engineering</text><text x="57" y="569" font-size="17" fill="#53565e">Co-founder, Zemio Labs</text><rect x="550" y="531" width="198" height="47" rx="8" fill="#a93629"/><text x="649" y="560" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">JANEDURU.SITE</text><text x="831" y="554" fill="#fff" font-size="24" font-weight="700">Jane Duru</text><text x="831" y="578" fill="#f5ded5" font-size="14">Engineer · Founder · Consultant</text></g></svg>`;
const cover=render(svg,1200);
if(cover.readUInt32BE(16)!==1200||cover.readUInt32BE(20)!==630)throw Error('Social cover dimensions incorrect');
if(cover.length>5*1024*1024)throw Error('Social cover exceeds 5MB');
for(const filename of ['jane-duru-social-20261209-v2.png','jane-duru-social-20261208.png'])fs.writeFileSync(path.join(publicDir,filename),cover);
console.log('JD brand assets generated: versioned 1200x630 social cover ('+cover.length+' bytes), browser and app icons.');
