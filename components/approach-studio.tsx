'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import s from './inner-pages.module.css';

const stages=[
  {id:'understand',title:'Understand',line:'Start with the right questions.',copy:'We listen to your ambitions, your organisation and the market you have in mind. Together, we identify what matters most.',outcome:'A shared understanding of your objectives.'},
  {id:'assess',title:'Assess',line:'Put the opportunity in context.',copy:'We explore potential routes, market conditions and practical constraints. We discuss where our support fits and where specialist input may help.',outcome:'A clearer view of the options and the fit.'},
  {id:'plan',title:'Plan',line:'Agree a practical way forward.',copy:'We define the work, responsibilities and next steps with you. The engagement takes shape around your priorities and the opportunity.',outcome:'An agreed scope, with clear responsibilities.'},
  {id:'connect',title:'Connect',line:'Bring the right people together.',copy:'Where appropriate, we identify relevant contacts, make introductions and support commercial relationships within the agreed mandate.',outcome:'Purposeful conversations with relevant contacts.'},
  {id:'progress',title:'Progress',line:'Keep the next step moving.',copy:'We coordinate follow up, communicate clearly and review progress together. What we learn informs your next commercial decision.',outcome:'Coordinated action and a shared view of progress.'},
];
const models=[
  {id:'project',title:'Project work',copy:'A defined assignment with a clear scope. Suited to market research, entry planning or a specific business development objective.'},
  {id:'ongoing',title:'Ongoing support',copy:'Continuing representation and business development within an agreed mandate. Suited to maintaining a commercial presence in your target market.'},
  {id:'outcome',title:'Agreed outcomes',copy:'Commercial fees linked to agreed outcomes, where suitable and legally permissible. Terms and responsibilities are defined before the engagement begins.'},
];

const stageImages=[
 {src:'/images/editorial/understanding-conversation.webp',alt:'An adviser listening closely during a conversation'},
 {src:'/images/editorial/international-market-entry.webp',alt:'A waterfront commercial district representing the context of a new market'},
 {src:'/images/editorial/considered-approach.webp',alt:'A map and notebook prepared for a market planning conversation'},
 {src:'/images/editorial/strategic-partnerships.webp',alt:'Professionals discussing a potential commercial partnership'},
 {src:'/images/editorial/collaborative-planning.webp',alt:'Colleagues reviewing a plan and coordinating their next steps'},
];

export function ApproachStudio(){
  const [active,setActive]=useState(0);
  const [model,setModel]=useState(0);
  const buttons=useRef<(HTMLButtonElement|null)[]>([]);
  const modelButtons=useRef<(HTMLButtonElement|null)[]>([]);
  useEffect(()=>{
    const sync=()=>{const index=stages.findIndex(stage=>`#${stage.id}`===location.hash);if(index>=0)setActive(index);const m=models.findIndex(item=>`#model-${item.id}`===location.hash);if(m>=0)setModel(m);};
    sync();addEventListener('hashchange',sync);addEventListener('popstate',sync);
    return()=>{removeEventListener('hashchange',sync);removeEventListener('popstate',sync);};
  },[]);
  const choose=(index:number,focus=false)=>{setActive(index);history.replaceState(history.state,'',`#${stages[index].id}`);if(focus)buttons.current[index]?.focus({preventScroll:true});};
  const chooseModel=(index:number,focus=false)=>{setModel(index);history.replaceState(history.state,'',`#model-${models[index].id}`);if(focus)modelButtons.current[index]?.focus({preventScroll:true});};
  return <>
    <section className={`${s.journey} ${s.opening}`} aria-label="Our five stage approach"><div className="container">
      <div className={s.journeyTabs} role="tablist" aria-label="Engagement stages">
        {stages.map((stage,index)=><button key={stage.id} ref={el=>{buttons.current[index]=el;}} type="button" role="tab" id={`stage-tab-${stage.id}`} aria-controls={`stage-panel-${stage.id}`} aria-selected={active===index} tabIndex={active===index?0:-1} className={s.journeyTab} onClick={()=>choose(index)} onKeyDown={e=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();choose(e.key==='Home'?0:e.key==='End'?4:(index+(e.key==='ArrowRight'?1:4))%5,true);
        }}>{stage.title}</button>)}
      </div>
      {stages.map((stage,index)=><div key={stage.id} className={s.journeyPanel} id={`stage-panel-${stage.id}`} role="tabpanel" aria-labelledby={`stage-tab-${stage.id}`} tabIndex={0} hidden={active!==index}>
        <div className={s.stagePhoto}><Image {...stageImages[index]} fill preload={index===0} sizes="(max-width:700px) 100vw, 52vw"/></div>
        <div className={s.stageStory}><div className={s.stageWord}><h2>{stage.title}</h2><p>{stage.line}</p></div><div className={s.stageCopy}><p>{stage.copy}</p><div className={s.outcome}><span>What we work towards</span><p>{stage.outcome}</p></div></div></div>
      </div>)}
      <div className={s.journeyControls}><p>The depth and pace of each stage reflect your objectives and the scope we agree.</p><div className={s.stageControls}><button type="button" disabled={active===0} onClick={()=>choose(active-1)}>Previous stage</button><button type="button" disabled={active===4} onClick={()=>choose(active+1)}>Next stage</button></div></div>
      <noscript><div className={s.fallback}>{stages.slice(1).map(stage=><article key={stage.id}><h2>{stage.title}</h2><p>{stage.copy}</p></article>)}</div></noscript>
    </div></section>
    <section className={`container ${s.engagement}`} aria-labelledby="engagement-title"><div><h2 id="engagement-title">The right shape<br/>for your engagement.</h2><p>We agree how to work together before we begin. Each model starts with clear expectations and a defined scope.</p></div><div><div className={s.modelChoices} role="tablist" aria-label="Engagement models">{models.map((item,index)=><button key={item.id} type="button" role="tab" id={`model-tab-${item.id}`} aria-controls={`model-panel-${item.id}`} aria-selected={model===index} tabIndex={model===index?0:-1} ref={el=>{modelButtons.current[index]=el;}} onClick={()=>chooseModel(index)} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();chooseModel(e.key==='Home'?0:e.key==='End'?2:(index+(e.key==='ArrowRight'?1:2))%3,true);}}>{item.title}</button>)}</div>{models.map((item,index)=><div key={item.id} className={s.modelPanel} role="tabpanel" id={`model-panel-${item.id}`} aria-labelledby={`model-tab-${item.id}`} tabIndex={0} hidden={model!==index}><p>{item.copy}</p></div>)}<Link className={s.textLink} href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link><noscript>{models.slice(1).map(item=><p key={item.id}><strong>{item.title}.</strong> {item.copy}</p>)}</noscript></div></section>
  </>;
}
