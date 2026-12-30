'use client';
import { useEffect, useRef, useState } from 'react';
import s from './inner-pages.module.css';
import { MobileStories } from '@/components/mobile-stories';
import m from './mobile-stories.module.css';

const formats=[
  {id:'briefings',title:'Market briefings',copy:'Focused discussions on a market, its commercial landscape and the practical questions behind international expansion.'},
  {id:'roundtables',title:'Roundtables',copy:'Smaller conversations where organisations and specialists exchange experience and work through shared questions.'},
  {id:'networking',title:'Business networking',copy:'Professional gatherings that create space to meet potential partners and build relevant commercial relationships.'},
];

export function EventFormats(){
  const [active,setActive]=useState(0);
  const buttons=useRef<(HTMLButtonElement|null)[]>([]);
  useEffect(()=>{const sync=()=>{const index=formats.findIndex(item=>`#format-${item.id}`===location.hash);if(index>=0)setActive(index);};sync();addEventListener('hashchange',sync);addEventListener('popstate',sync);return()=>{removeEventListener('hashchange',sync);removeEventListener('popstate',sync);};},[]);
  const choose=(index:number,focus=false)=>{setActive(index);history.replaceState(history.state,'',`#format-${formats[index].id}`);if(focus)buttons.current[index]?.focus({preventScroll:true});};
  return <>
   <div className={m.desktopOnly}><section className={`container ${s.formats}`} aria-labelledby="format-heading"><div><h2 id="format-heading">A reason to meet.</h2><p>Our planned formats make room for fresh perspectives and useful connections.</p></div><div><div className={s.formatChoices} role="tablist" aria-label="Planned event formats" aria-orientation="vertical">{formats.map((item,index)=><button key={item.id} ref={el=>{buttons.current[index]=el;}} type="button" role="tab" id={`format-tab-${item.id}`} aria-controls={`format-panel-${item.id}`} aria-selected={active===index} tabIndex={active===index?0:-1} onClick={()=>choose(index)} onKeyDown={e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();choose(e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowDown'?1:2))%3,true);}}>{item.title}</button>)}</div>{formats.map((item,index)=><div key={item.id} role="tabpanel" id={`format-panel-${item.id}`} aria-labelledby={`format-tab-${item.id}`} hidden={active!==index} tabIndex={0} className={s.formatPanel}><p>{item.copy}</p><small>Dates, locations and participation details will follow when confirmed.</small></div>)}<noscript>{formats.slice(1).map(item=><div key={item.id} className={s.formatPanel}><h3>{item.title}</h3><p>{item.copy}</p></div>)}</noscript></div></section></div>
   <section className={`${m.mobileOnly} ${m.formatSection}`} aria-labelledby="mobile-format-title" data-mobile-reveal><div className={m.heading}><h2 id="mobile-format-title">A reason to meet.</h2><p>Our planned formats make room for fresh perspectives and useful connections.</p></div><MobileStories label="Event formats" hashPrefix="format-" variant="formats" items={formats.map((item,index)=>({id:item.id,title:item.title,description:item.copy,image:['/images/editorial/event-briefing.webp','/images/editorial/event-roundtable.webp','/images/editorial/event-networking.webp'][index],alt:['Illustrative audience attending a market briefing','Illustrative professionals sharing ideas around a circular table','Illustrative professionals networking over coffee in an atrium'][index]}))}/></section>
  </>;
}
