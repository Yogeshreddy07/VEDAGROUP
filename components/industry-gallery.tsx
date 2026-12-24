'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { industryProfiles } from '@/lib/industry-profiles';
import s from './inner-pages.module.css';

function Arrow(){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5"/></svg>}

export function IndustryGallery() {
  const [active,setActive] = useState<number|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement|null)[]>([]);
  const returnTo = useRef<number|null>(null);
  const closing = useRef(false);

  useEffect(() => {
    const sync = () => {
      const index = industryProfiles.findIndex(item=>`#sector-${item.id}`===location.hash);
      setActive(index<0?null:index);
    };
    sync();
    addEventListener('hashchange',sync);
    addEventListener('popstate',sync);
    return ()=>{removeEventListener('hashchange',sync);removeEventListener('popstate',sync);};
  },[]);

  useEffect(() => {
    const el=dialog.current;
    if(!el)return;
    if(active!==null) {
      closing.current=false;
      if(!el.open)el.showModal();
      const previous=document.body.style.overflow;
      document.body.style.overflow='hidden';
      return ()=>{document.body.style.overflow=previous;};
    }
    if(el.open){closing.current=true;el.close();}
  },[active]);

  const open=(index:number)=>{
    returnTo.current=index;
    setActive(index);
    history.replaceState(history.state,'',`#sector-${industryProfiles[index].id}`);
  };
  const close=()=>{
    if(closing.current)return;
    closing.current=true;
    setActive(null);
    history.replaceState(history.state,'',location.pathname+location.search);
    requestAnimationFrame(()=>{if(returnTo.current!==null)triggers.current[returnTo.current]?.focus({preventScroll:true});});
  };
  const profile=active===null?null:industryProfiles[active];

  return <>
    <div className={`container ${s.gallery} ${s.opening}`} aria-label="Industry sectors">
      {industryProfiles.map((item,index)=><button className={s.sectorTile} key={item.id} type="button" ref={el=>{triggers.current[index]=el;}} onClick={()=>open(index)} aria-haspopup="dialog" aria-label={`View ${item.title}`}>
        <Image src={item.image} alt="" fill preload={index<2} sizes={index===0?'(max-width:700px) 100vw, 65vw':'(max-width:700px) 50vw, 33vw'}/>
        <span className={s.tileShade}/><span className={s.tileContent}><strong>{item.title}</strong><span className={s.tileArrow}><Arrow/></span></span>
      </button>)}
    </div>
    <dialog ref={dialog} className={s.dialog} aria-labelledby="sector-dialog-title" onCancel={e=>{e.preventDefault();close();}} onClose={()=>{if(!closing.current)close();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}}}>
      <button className={s.close} type="button" aria-label="Close sector details" onClick={close} autoFocus><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.6"/></svg></button>
      {profile&&<div className={s.dialogGrid}><div className={s.dialogPhoto}><Image src={profile.image} alt={profile.alt} fill sizes="(max-width:700px) 100vw, 50vw"/></div><div className={s.dialogCopy}><h2 id="sector-dialog-title">{profile.title}</h2><p>{profile.description}</p><ul>{profile.support.map(item=><li key={item}>{item}</li>)}</ul><Link className={s.textLink} href={`/services/${profile.service}`}>{profile.serviceLabel}<Arrow/></Link></div></div>}
    </dialog>
    <noscript><style>{`.${s.gallery}{display:none}`}</style><div className={`container ${s.fallback}`}>{industryProfiles.map(item=><article key={item.id}><h2>{item.title}</h2><p>{item.description}</p><Link className={s.textLink} href={`/services/${item.service}`}>{item.serviceLabel}</Link></article>)}</div></noscript>
  </>;
}
