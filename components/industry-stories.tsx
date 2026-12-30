'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { industryProfiles } from '@/lib/industry-profiles';
import s from './industry-stories.module.css';

function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5"/></svg>}

const markets = [
  { name:'United Kingdom', line:'A mature market of established buyers, institutions and professional networks, where credibility and introductions carry real weight.' },
  { name:'United Arab Emirates', line:'A regional hub where trade, investment and partnerships meet, and a gateway to the wider Gulf.' },
  { name:'India', line:'A large and fast-moving market with deep manufacturing, agricultural, education and technology sectors.' },
];

// Scroll-told sector chapters: a pinned photograph changes as each chapter reaches the middle of the screen.
export function IndustryStories() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.dataset.js = 'true';
    const chapters = [...el.querySelectorAll<HTMLElement>('[data-chapter]')];
    const pick = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.chapter));
    }, { rootMargin:'-45% 0px -45% 0px' });
    const reveal = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.seen = 'true'; reveal.unobserve(e.target); }
    }, { rootMargin:'0px 0px -12% 0px' });
    chapters.forEach(c => pick.observe(c));
    el.querySelectorAll('[data-reveal]').forEach(n => reveal.observe(n));
    return () => { pick.disconnect(); reveal.disconnect(); };
  }, []);

  return <div ref={root} className={s.root}>
    <section className={`container ${s.stories}`} aria-labelledby="stories-heading">
      <div className={s.head} data-reveal>
        <h2 id="stories-heading">Every sector crosses borders in its own way.</h2>
        <p>A manufacturer needs distributors it can trust. An institution needs partners who share its standards. A technology firm needs a presence that feels local. We start with how your industry actually buys, sells and decides, then build the relationships around it.</p>
      </div>

      <div className={s.layout}>
        <div className={s.stage} aria-hidden="true">
          {industryProfiles.map((item, i) => <div key={item.id} className={s.frame} data-state={i <= active ? 'shown' : undefined}>
            <Image src={item.image} alt="" fill sizes="50vw" />
          </div>)}
          <span className={s.stageShade} />
          <p className={s.stageCaption} key={active}>{industryProfiles[active].title}</p>
        </div>

        <div className={s.chapters}>
          {industryProfiles.map((item, i) => <article key={item.id} id={`story-${item.id}`} className={s.chapter} data-chapter={i} data-reveal aria-labelledby={`story-${item.id}-title`}>
            <div className={s.chapterPhoto}><Image src={item.image} alt={item.alt} fill sizes="100vw" /></div>
            <p className={s.label}>{item.title}</p>
            <h3 id={`story-${item.id}-title`}>{item.hook}</h3>
            <p className={s.story}>{item.story}</p>
            <div className={s.help}>
              <span>What we do together</span>
              <ul>{item.support.map(line => <li key={line}>{line}</li>)}</ul>
            </div>
            <Link className={s.link} href={`/services/${item.service}`}>{item.serviceLabel}<Arrow /></Link>
          </article>)}
        </div>
      </div>
    </section>

    <section className={s.markets} aria-labelledby="markets-heading">
      <div className="container">
        <div className={s.marketsHead} data-reveal>
          <h2 id="markets-heading">Three markets. One way of working.</h2>
          <p>Whatever your sector, the approach stays the same: understand the market, find the right people and stay with the relationship until it delivers.</p>
        </div>
        <div className={s.marketList}>
          {markets.map(m => <div key={m.name} className={s.market} data-reveal>
            <strong>{m.name}</strong>
            <p>{m.line}</p>
          </div>)}
        </div>
        <p className={s.scope} data-reveal>Support shaped around your organisation, with a scope agreed together.</p>
      </div>
    </section>
  </div>;
}
