'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Wraps the service panels. Desktop: untouched (hover-expand panels).
 * Mobile: the section pins while the page scrolls down, and each step of
 * vertical scroll advances to the next card. Visitors can still swipe by hand.
 */
export function SvcCarousel({children,count}:{children:ReactNode;count:number}){
 const pin=useRef<HTMLDivElement>(null);
 const sticky=useRef<HTMLDivElement>(null);
 const rail=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 useEffect(()=>{
  const p=pin.current,s=sticky.current,el=rail.current; if(!p||!s||!el)return;
  const mq=window.matchMedia('(max-width:800px)');
  let last=-1,frame=0;
  const cardLeft=(i:number)=>{const c=el.children[i] as HTMLElement|undefined;return c?c.offsetLeft-el.offsetLeft-parseFloat(getComputedStyle(el).paddingLeft):0;};
  const fromSwipe=()=>{const max=el.scrollWidth-el.clientWidth;setActive(max>0?Math.round((el.scrollLeft/max)*(count-1)):0);};
  const fromPage=()=>{
   frame=0; if(!mq.matches)return;
   const top=parseFloat(getComputedStyle(s).top)||0;
   const travel=p.offsetHeight-s.offsetHeight; if(travel<=0)return;
   const progress=Math.min(1,Math.max(0,(top-p.getBoundingClientRect().top)/travel));
   const i=Math.min(count-1,Math.floor(progress*count*0.999));
   if(i!==last){last=i;el.scrollTo({left:cardLeft(i),behavior:'smooth'});}
  };
  const onPage=()=>{if(!frame)frame=requestAnimationFrame(fromPage);};
  el.addEventListener('scroll',fromSwipe,{passive:true});
  window.addEventListener('scroll',onPage,{passive:true});
  window.addEventListener('resize',onPage);
  fromSwipe(); fromPage();
  return()=>{el.removeEventListener('scroll',fromSwipe);window.removeEventListener('scroll',onPage);window.removeEventListener('resize',onPage);if(frame)cancelAnimationFrame(frame);};
 },[count]);
 return <div className="svc-pin" ref={pin} style={{'--n':count} as CSSProperties}><div className="svc-sticky" ref={sticky}>
  <div className="svc-panels" ref={rail}>{children}</div>
  <div className="svc-progress" aria-hidden="true"><span className="svc-track"><span className="svc-fill" style={{width:`${((active+1)/count)*100}%`}}/></span></div>
 </div></div>;
}
