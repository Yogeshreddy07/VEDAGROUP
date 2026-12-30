'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { MobileSectionMotion } from '@/components/mobile-section-motion';
import s from './inner-pages.module.css';

const stages=[
  {id:'understand',title:'Understand',line:'Start with the right questions.',copy:'Every engagement begins by listening. We explore your ambitions, your organisation, what you have tried before and the market you have in mind. Together, we identify what matters most.',happens:['An open conversation about your goals and constraints','A look at your offer, capacity and timing'],outcome:'A shared understanding of your objectives.'},
  {id:'assess',title:'Assess',line:'Put the opportunity in context.',copy:'We explore potential routes, market conditions and practical constraints. We are candid about where our support fits, and where specialist input may help.',happens:['Research into the market and likely routes in','A view of relevant buyers, partners and stakeholders'],outcome:'A clearer view of the options and the fit.'},
  {id:'plan',title:'Plan',line:'Agree a practical way forward.',copy:'We define the work, responsibilities and next steps with you. The engagement takes shape around your priorities, your resources and the opportunity.',happens:['A defined scope and way of working','Milestones, and how progress will be reviewed'],outcome:'An agreed scope, with clear responsibilities.'},
  {id:'connect',title:'Connect',line:'Bring the right people together.',copy:'Where appropriate, we identify relevant contacts, make introductions and support commercial relationships within the agreed mandate. Every introduction is prepared.',happens:['Prepared, purposeful introductions','Support around meetings, locally where needed'],outcome:'Purposeful conversations with relevant contacts.'},
  {id:'progress',title:'Progress',line:'Keep the next step moving.',copy:'We coordinate follow up, communicate clearly and review progress together. What we learn informs your next commercial decision.',happens:['Coordinated follow up after each conversation','Regular, plain spoken progress updates'],outcome:'Coordinated action and a shared view of progress.'},
];
const models=[
  {id:'project',title:'Project work',copy:'A defined assignment with a clear scope. Suited to market research, entry planning or a specific business development objective.'},
  {id:'ongoing',title:'Ongoing support',copy:'Continuing representation and business development within an agreed mandate. Suited to maintaining a commercial presence in your target market.'},
  {id:'outcome',title:'Agreed outcomes',copy:'Commercial fees linked to agreed outcomes, where suitable and legally permissible. Terms and responsibilities are defined before the engagement begins.'},
];

const stageImages=[
 {src:'/images/editorial/approach-understand.webp',alt:'Illustrative adviser listening to a founder beside a garden window'},
 {src:'/images/editorial/approach-assess.webp',alt:'Illustrative researchers reviewing market observations on a pinboard'},
 {src:'/images/editorial/approach-plan.webp',alt:'Illustrative project milestone cards arranged on a planning table'},
 {src:'/images/editorial/approach-connect.webp',alt:'Illustrative host introducing business professionals at an industry gathering'},
 {src:'/images/editorial/collaborative-planning.webp',alt:'Colleagues reviewing a plan and coordinating their next steps'},
];

export function ApproachStudio(){
  const [active,setActive]=useState(0);
  const [model,setModel]=useState(0);
  const [direction,setDirection]=useState(1);
  const buttons=useRef<(HTMLButtonElement|null)[]>([]);
  const modelButtons=useRef<(HTMLButtonElement|null)[]>([]);
  const mobileModelButtons=useRef<(HTMLButtonElement|null)[]>([]);
  const tabs=useRef<HTMLDivElement>(null);
  const touch=useRef<{x:number;y:number}|null>(null);
  useEffect(()=>{
    const sync=()=>{const index=stages.findIndex(stage=>`#${stage.id}`===location.hash);if(index>=0)setActive(index);const m=models.findIndex(item=>`#model-${item.id}`===location.hash);if(m>=0)setModel(m);};
    sync();addEventListener('hashchange',sync);addEventListener('popstate',sync);
    return()=>{removeEventListener('hashchange',sync);removeEventListener('popstate',sync);};
  },[]);
  useEffect(()=>{const list=tabs.current;const button=buttons.current[active];if(!list||!button||!matchMedia('(max-width:700px)').matches)return;list.scrollTo({left:button.offsetLeft-list.offsetLeft-(list.clientWidth-button.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});},[active]);
  const choose=(index:number,focus=false)=>{if(index<0||index>=stages.length)return;setDirection(index>=active?1:-1);setActive(index);history.replaceState(history.state,'',`#${stages[index].id}`);if(focus)buttons.current[index]?.focus({preventScroll:true});};
  const chooseModel=(index:number,focus=false)=>{setModel(index);history.replaceState(history.state,'',`#model-${models[index].id}`);if(focus)modelButtons.current[index]?.focus({preventScroll:true});};
  return <>
    <MobileSectionMotion/>
    <section className={`${s.journey} ${s.opening}`} aria-label="Our five stage approach" data-mobile-reveal><div className="container">
      <div className={s.journeyTabs} ref={tabs} role="tablist" aria-label="Engagement stages">
        {stages.map((stage,index)=><button key={stage.id} ref={el=>{buttons.current[index]=el;}} type="button" role="tab" id={`stage-tab-${stage.id}`} aria-controls={`stage-panel-${stage.id}`} aria-selected={active===index} tabIndex={active===index?0:-1} className={s.journeyTab} onClick={()=>choose(index)} onKeyDown={e=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();choose(e.key==='Home'?0:e.key==='End'?4:(index+(e.key==='ArrowRight'?1:4))%5,true);
        }}>{stage.title}</button>)}
      </div>
      {stages.map((stage,index)=><div key={stage.id} className={s.journeyPanel} id={`stage-panel-${stage.id}`} role="tabpanel" aria-labelledby={`stage-tab-${stage.id}`} tabIndex={0} hidden={active!==index} style={{['--slide-entry' as string]:`${direction*25}px`}} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}} onTouchEnd={e=>{
        const start=touch.current;touch.current=null;if(!start||!matchMedia('(max-width:700px)').matches)return;const dx=e.changedTouches[0].clientX-start.x;const dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)choose(active+(dx<0?1:-1));
      }}>
        <div className={s.stagePhoto} data-mobile-photo><Image {...stageImages[index]} fill preload={index===0} sizes="(max-width:700px) 100vw, 52vw"/></div>
        <div className={s.stageWord}><h2>{stage.title}</h2><p>{stage.line}</p></div><div className={s.stageCopy}><p>{stage.copy}</p><ul className={s.happens}>{stage.happens.map(item=><li key={item}>{item}</li>)}</ul><div className={s.outcome}><span>What we work towards</span><p>{stage.outcome}</p></div></div>
      </div>)}
      <div className={s.journeyControls}><p>The depth and pace of each stage reflect your objectives and the scope we agree.</p><div className={s.stageControls}><button type="button" aria-label="Previous stage" disabled={active===0} onClick={()=>choose(active-1)}>Previous</button><button type="button" aria-label="Next stage" disabled={active===4} onClick={()=>choose(active+1)}>{active<4?`Next: ${stages[active+1].title}`:'Next stage'}</button></div></div>
      <noscript><div className={s.fallback}>{stages.slice(1).map(stage=><article key={stage.id}><h2>{stage.title}</h2><p>{stage.copy}</p></article>)}</div></noscript>
    </div></section>
    <section className={`container ${s.engagement}`} aria-labelledby="engagement-title" data-mobile-reveal><div><h2 id="engagement-title">The right shape<br/>for your engagement.</h2><p>We agree how to work together before we begin. Each model starts with clear expectations and a defined scope.</p></div><div><div className={s.desktopModels}><div className={s.modelChoices} role="tablist" aria-label="Engagement models">{models.map((item,index)=><button key={item.id} type="button" role="tab" id={`model-tab-${item.id}`} aria-controls={`model-panel-${item.id}`} aria-selected={model===index} tabIndex={model===index?0:-1} ref={el=>{modelButtons.current[index]=el;}} onClick={()=>chooseModel(index)} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();chooseModel(e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowRight'?1:2))%3,true);}}>{item.title}</button>)}</div>{models.map((item,index)=><div key={item.id} className={s.modelPanel} role="tabpanel" id={`model-panel-${item.id}`} aria-labelledby={`model-tab-${item.id}`} tabIndex={0} hidden={model!==index}><p>{item.copy}</p></div>)}</div><div className={s.mobileModels}>{models.map((item,index)=><article key={item.id} data-selected={model===index}><h3><button type="button" ref={el=>{mobileModelButtons.current[index]=el;}} aria-expanded={model===index} aria-controls={`mobile-model-${item.id}`} id={`mobile-model-trigger-${item.id}`} onClick={()=>chooseModel(index)} onKeyDown={e=>{if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowDown'?1:2))%3;chooseModel(next);mobileModelButtons.current[next]?.focus();}}>{item.title}</button></h3><div id={`mobile-model-${item.id}`} role="region" aria-labelledby={`mobile-model-trigger-${item.id}`} hidden={model!==index}><p>{item.copy}</p></div></article>)}</div><Link className={s.textLink} href="/contact">Start a conversation</Link><noscript>{models.slice(1).map(item=><p key={item.id}><strong>{item.title}.</strong> {item.copy}</p>)}</noscript></div></section>
  </>;
}
