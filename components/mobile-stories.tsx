'use client';
import { useEffect, useRef, useState } from 'react';
import Image from '@/components/resilient-image';
import Link from 'next/link';
import s from './mobile-stories.module.css';

export type MobileStory={id:string;title:string;image:string;alt:string;description:string;support?:string[];service?:{href:string;label:string};contact?:{href:string;label:string}};

export function MobileStories({items,label,hashPrefix,variant='culture'}:{items:MobileStory[];label:string;hashPrefix:string;variant?:'culture'|'formats'|'audience'}){
 const [active,setActive]=useState(0);
 const root=useRef<HTMLDivElement>(null);
 const cards=useRef<(HTMLElement|null)[]>([]);
 const interacted=useRef(false);
 const target=useRef<number|null>(null);
 const hash=(index:number)=>`#${hashPrefix}${items[index].id}`;
 const move=(index:number,user=true)=>{
  if(index<0||index>=items.length)return;
  const track=root.current;const card=cards.current[index];if(!track||!card||!track.clientWidth)return;
  if(user)interacted.current=true;
  target.current=index;setActive(index);
  track.scrollTo({left:card.offsetLeft-track.offsetLeft-20,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  if(user)history.replaceState(history.state,'',hash(index));
 };

 useEffect(()=>{
  const track=root.current;if(!track)return;
  let frame=0;
  const sync=()=>{const index=items.findIndex(item=>`#${hashPrefix}${item.id}`===location.hash);if(index>=0){frame=requestAnimationFrame(()=>move(index,false));}};
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting||entry.intersectionRatio<.65)continue;
    const index=cards.current.indexOf(entry.target as HTMLElement);
    if(index<0||(target.current!==null&&index!==target.current))continue;
    target.current=null;setActive(index);
    if(interacted.current)history.replaceState(history.state,'',`#${hashPrefix}${items[index].id}`);
   }
  },{root:track,threshold:[.65,.8]});
  cards.current.forEach(card=>{if(card)observer.observe(card);});
  sync();addEventListener('hashchange',sync);addEventListener('popstate',sync);
  const mq=matchMedia('(max-width:700px)');mq.addEventListener('change',sync);
  return()=>{observer.disconnect();cancelAnimationFrame(frame);removeEventListener('hashchange',sync);removeEventListener('popstate',sync);mq.removeEventListener('change',sync);};
 // Items are static editorial content for each mounted page.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);

 return <div className={`${s.deck} ${s[variant]}`} role="region" aria-roledescription="carousel" aria-label={label}>
  <div className={s.track} ref={root} tabIndex={0} aria-label={`${label}. Swipe or use arrow keys to explore.`} onPointerDown={()=>{interacted.current=true;target.current=null;}} onKeyDown={e=>{
   if(e.target!==e.currentTarget||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();move(e.key==='Home'?0:e.key==='End'?items.length-1:Math.max(0,Math.min(items.length-1,active+(e.key==='ArrowRight'?1:-1))));
  }}>
   {items.map((item,index)=><article className={s.story} key={item.id} ref={el=>{cards.current[index]=el;}} aria-label={item.title}>
    <div className={s.photo} data-mobile-photo><Image src={item.image} alt={item.alt} fill sizes="(max-width:700px) 100vw, 1px"/><div className={s.caption}><h3>{item.title}</h3>{!item.support&&<p>{item.description}</p>}</div></div>
    {item.support&&<div className={s.body}><p>{item.description}</p><ul>{item.support.map(text=><li key={text}>{text}</li>)}</ul>{item.service&&<Link href={item.service.href}>{item.service.label}</Link>}{item.contact&&<Link className={s.contact} href={item.contact.href}>{item.contact.label}</Link>}</div>}
   </article>)}
  </div>
  <div className={s.controls}><button type="button" onClick={()=>move(active-1)} disabled={active===0} aria-label={`Previous ${label.toLowerCase()} story`}>Previous</button><button type="button" onClick={()=>move(active+1)} disabled={active===items.length-1} aria-label={`Next ${label.toLowerCase()} story`}>Next</button></div>
  <span className={s.srOnly} role="status" aria-live="polite">{items[active].title}</span>
 </div>;
}
