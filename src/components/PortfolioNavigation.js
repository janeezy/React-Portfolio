import React from 'react';
import {ArrowLeft,ArrowRight,ArrowUp,ArrowDown,Home,ChevronRight} from 'lucide-react';
import {createPortfolioHistory,isPortfolioHash,normalizeHash,parentHash} from './PortfolioHistory';
const names={home:'Home',work:'Experience',studio:'Selected work',products:'Products',services:'Services',youtube:'YouTube',writing:'Writing',support:'Support my work',contact:'Contact',riddle:'The Riddle Playground',afterfight:'AfterFight',runveriq:'Runveriq',translator:'Translation app',affirm:'I Affirm It Now',orbit:'Orbit Commerce',commerce:'Orbit Commerce',northstar:'Northstar',workflow:'Northstar',atlas:'Atlas Living',daybreak:'Daybreak',booking:'Daybreak',pocket:'Pocket Ledger',money:'Pocket Ledger','form-field':'Form & Field',shop:'Form & Field',wellbeing:'Mobile applications'};
const label=hash=>{if(/^#offer[0-8]$/.test(hash))return ['Software development','Automation','Technical support','Sales & customer success','Technical writing','Creative production','AI masterclass','Team training','Consulting'][Number(hash.slice(-1))];return names[hash.replace(/^#(?:products-|studio-)?/,'')]||'Portfolio'};
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const currentY=()=>Math.max(0,window.scrollY||0);
function jumpTo(y){const el=document.documentElement;const old=el.style.scrollBehavior;el.style.scrollBehavior='auto';window.scrollTo(0,Math.max(0,y));el.style.scrollBehavior=old}
function scrollToOffer(hash){const el=document.getElementById(hash.slice(1));if(!el)return;const header=document.querySelector('.portfolioFinal > header');const offset=(header?.getBoundingClientRect().height||76)+12;window.scrollTo({top:Math.max(0,window.scrollY+el.getBoundingClientRect().top-offset),behavior:reduced()?'auto':'smooth'})}
export function usePortfolioNavigation(setOpen){
 const [entry,setEntry]=React.useState(()=>({hash:normalizeHash(window.location.hash),key:null,index:0,canBack:false,canForward:false,restore:false}));
 const [edges,setEdges]=React.useState({top:true,bottom:false});
 const active=React.useRef(null),controller=React.useRef(null),suspended=React.useRef(false),scrollFrame=React.useRef(0);
 const measure=React.useCallback(()=>{const top=currentY()<=8,bottom=currentY()+window.innerHeight>=document.documentElement.scrollHeight-8;setEdges(old=>old.top===top&&old.bottom===bottom?old:{top,bottom})},[]);
 const save=React.useCallback(()=>{if(!suspended.current&&active.current)controller.current?.remember(active.current,currentY())},[]);
 const apply=React.useCallback(next=>{if(!next)return;suspended.current=true;active.current=next;setOpen(false);setEntry(next)},[setOpen]);
 const navigate=React.useCallback((hash,returning=false)=>{
  const old=active.current;
  if(!old||!controller.current||!isPortfolioHash(hash))return;
  save();
  if(returning&&old.canBack&&old.previousHash===hash){window.history.back();return}
  if(old.hash===hash){setOpen(false);if(/^#offer[0-8]$/.test(hash))scrollToOffer(hash);else window.scrollTo({top:0,behavior:reduced()?'auto':'smooth'});return}
  apply(controller.current.push(old,hash));
 },[apply,save,setOpen]);
 React.useLayoutEffect(()=>{
  const prior=window.history.scrollRestoration;
  if('scrollRestoration' in window.history)window.history.scrollRestoration='manual';
  controller.current=createPortfolioHistory(window);
  apply(controller.current.initialize());
  const locationChanged=()=>{const next=controller.current.locationChanged(active.current);if(next)apply(next)};
  const onClick=e=>{
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const a=e.target.closest?.('a[href]');if(!a||!a.closest('.portfolioFinal')||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
   const href=a.getAttribute('href');
   if(isPortfolioHash(href)){e.preventDefault();navigate(href,a.hasAttribute('data-history-return'))}
   else if(href?.startsWith('/apps/')||href?.startsWith('/'))save();
  };
  const onScroll=()=>{if(scrollFrame.current)return;scrollFrame.current=requestAnimationFrame(()=>{scrollFrame.current=0;save();measure()})};
  const onPageShow=e=>{if(e.persisted){const next=controller.current.initialize();apply(next)}};
  document.addEventListener('click',onClick);
  window.addEventListener('popstate',locationChanged);window.addEventListener('hashchange',locationChanged);
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',measure);
  window.addEventListener('pagehide',save);window.addEventListener('pageshow',onPageShow);
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);observer?.observe(document.body);
  return()=>{document.removeEventListener('click',onClick);window.removeEventListener('popstate',locationChanged);window.removeEventListener('hashchange',locationChanged);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',measure);window.removeEventListener('pagehide',save);window.removeEventListener('pageshow',onPageShow);observer?.disconnect();if(scrollFrame.current)cancelAnimationFrame(scrollFrame.current);scrollFrame.current=0;if(prior)window.history.scrollRestoration=prior};
 },[apply,measure,navigate,save]);
 React.useLayoutEffect(()=>{
  if(!entry.key)return;
  suspended.current=true;
  const target=entry.restore?controller.current.position(entry):0;
  // Restore after the new route renders, before users see the wrong scroll position.
  jumpTo(target);
  let frame2=0;
  const frame=requestAnimationFrame(()=>{frame2=requestAnimationFrame(()=>{
    jumpTo(target);
    if(!entry.restore&&/^#offer[0-8]$/.test(entry.hash))scrollToOffer(entry.hash);
    suspended.current=false;measure();save();
  })});
  return()=>{cancelAnimationFrame(frame);if(frame2)cancelAnimationFrame(frame2)};
 },[entry,measure,save]);
 const back=()=>{save();if(entry.canBack)window.history.back();else if(entry.hash!=='#home')navigate(parentHash(entry.hash))};
 const forward=()=>{if(entry.canForward){save();window.history.forward()}};
 const scroll=direction=>{window.scrollBy({top:direction*Math.max(160,Math.round(window.innerHeight*.76)),behavior:reduced()?'auto':'smooth'})};
 return {...entry,edges,back,forward,scroll,navigate};
}
export function PortfolioTrail({hash}){if(hash==='#home')return null;const parent=parentHash(hash);return <nav className="portfolioTrail" aria-label="Breadcrumb"><a href="#home">Home</a><ChevronRight aria-hidden="true"/>{parent!=='#home'&&<><a href={parent} data-history-return>{label(parent)}</a><ChevronRight aria-hidden="true"/></>}<span aria-current="page">{label(hash)}</span></nav>}
export function PortfolioControls({nav}){return <div className="portfolioControls" role="group" aria-label="Portfolio navigation and scrolling"><button type="button" className="navBack" disabled={!nav.canBack&&nav.hash==='#home'} onClick={nav.back} aria-label="Go back" title="Go back"><ArrowLeft/><span>Back</span></button><button type="button" disabled={!nav.canForward} onClick={nav.forward} aria-label="Go forward" title="Go forward"><ArrowRight/></button><button type="button" onClick={()=>nav.navigate('#home')} aria-label="Go to homepage" title="Home"><Home/></button><span className="controlSeparator" aria-hidden="true"/><button type="button" disabled={nav.edges.top} onClick={()=>nav.scroll(-1)} aria-label="Scroll up" title="Scroll up"><ArrowUp/></button><button type="button" disabled={nav.edges.bottom} onClick={()=>nav.scroll(1)} aria-label="Scroll down" title="Scroll down"><ArrowDown/></button></div>}
