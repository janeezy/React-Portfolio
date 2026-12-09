import React from 'react';
// Entrance motion is progressive enhancement: content is never hidden while waiting for JS.
export function usePortfolioMotion(page,intro){
 React.useEffect(()=>{
  if(intro||typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const section=document.querySelector('main > section#'+(page.startsWith('studio')?'studio':page.startsWith('products')?'products':page));
  if(!section)return;
  const selector='[data-motion], .sectionHeading, .homeServices > a, .homeFeature, .productTile, .productGroupHeading, .galleryCard, .ventureDetail, .aboutIntro, .skills > div, .serviceCard, .serviceEnd, .channels > article, .books > article, .bookingHead, .bookingCalendar, .archive, .caseGrid';
  const seen=new WeakSet();
  const observer=new IntersectionObserver(entries=>{
   let order=0;
   for(const entry of entries){
    if(!entry.isIntersecting)continue;
    observer.unobserve(entry.target);
    if(seen.has(entry.target))continue;
    seen.add(entry.target);
    entry.target.style.setProperty('--motion-delay',Math.min(order++*45,180)+'ms');
    entry.target.classList.add('portfolioMotionIn');
   }
  },{rootMargin:'0px 0px 24px 0px',threshold:.04});
  const scan=()=>section.querySelectorAll(selector).forEach(el=>{if(!seen.has(el))observer.observe(el)});
  scan();
  const mutations=new MutationObserver(scan);mutations.observe(section,{childList:true,subtree:true});
  return()=>{observer.disconnect();mutations.disconnect();section.querySelectorAll('.portfolioMotionIn').forEach(el=>{el.classList.remove('portfolioMotionIn');el.style.removeProperty('--motion-delay')})};
 },[page,intro]);
}
