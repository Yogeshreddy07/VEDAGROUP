'use client';
import { useEffect } from 'react';

/** Finite section entrances and scroll-responsive photography, only on mobile. */
export function MobileSectionMotion(){
 useEffect(()=>{
  const mobile=matchMedia('(max-width:700px)');const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let cleanup=()=>{};
  const setup=()=>{
   cleanup();if(!mobile.matches||reduced.matches)return;
   const animations=new Set<Animation>();const photos=new Set<HTMLElement>();let raf=0;let started=false;
   const update=()=>{
    raf=0;
    const measures=[...photos].map(el=>({el,bounds:el.getBoundingClientRect()}));
    for(const {el,bounds} of measures){const offset=Math.max(-11,Math.min(11,(innerHeight/2-bounds.top-bounds.height/2)*.035));const img=el.querySelector<HTMLElement>('img');if(img)img.style.transform=`translate3d(0,${offset}px,0) scale(1.07)`;}
   };
   const scroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
   const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){const el=entry.target as HTMLElement;
     if(el.hasAttribute('data-mobile-photo')){if(entry.isIntersecting)photos.add(el);else photos.delete(el);scroll();}
     if(el.hasAttribute('data-mobile-reveal')&&entry.isIntersecting){const animation=el.animate([{opacity:.35,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.7,.2,1)'});animations.add(animation);observer.unobserve(el);}
    }
   },{threshold:.15});
   const begin=()=>{if(started||document.documentElement.classList.contains('booting'))return;started=true;document.querySelectorAll<HTMLElement>('[data-mobile-reveal],[data-mobile-photo]').forEach(el=>observer.observe(el));};
   const ready=new MutationObserver(begin);ready.observe(document.documentElement,{attributes:true,attributeFilter:['class']});begin();
   addEventListener('scroll',scroll,{passive:true});
   cleanup=()=>{ready.disconnect();observer.disconnect();animations.forEach(a=>a.cancel());cancelAnimationFrame(raf);removeEventListener('scroll',scroll);document.querySelectorAll<HTMLElement>('[data-mobile-photo] img').forEach(img=>{img.style.transform='';});};
  };
  setup();mobile.addEventListener('change',setup);reduced.addEventListener('change',setup);
  return()=>{cleanup();mobile.removeEventListener('change',setup);reduced.removeEventListener('change',setup);};
 },[]);
 return null;
}
