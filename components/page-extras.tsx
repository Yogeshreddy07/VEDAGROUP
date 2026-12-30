'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { useStoryReveal } from '@/components/use-story-reveal';
import s from './page-extras.module.css';

function Arrow(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5"/></svg>}

const principles = [
  { title:'Clarity before activity', copy:'We agree the right next step before starting work, so every piece of activity has a reason.' },
  { title:'Relationships, not lists', copy:'An introduction is only useful when it is relevant and well prepared. We brief both sides, then follow up.' },
  { title:'Honest about fit', copy:'If our support is not the right fit, or specialist advice is needed, we say so early.' },
  { title:'Discretion throughout', copy:'Commercial plans are sensitive. We treat your information and your relationships with care.' },
];

/** Our Approach: the commitments behind each engagement, and what a first conversation involves. */
export function ApproachExtras() {
  const root = useRef<HTMLDivElement>(null);
  useStoryReveal(root);
  return <div ref={root} className={s.root}>
    <section className={`container ${s.split}`} aria-labelledby="principles-heading">
      <div className={s.photo} data-reveal><div><Image src="/images/editorial/understanding-conversation.webp" alt="Illustrative adviser and client in a focused working conversation" fill sizes="(max-width:900px) 100vw, 45vw" /></div></div>
      <div>
        <div data-reveal>
          <h2 id="principles-heading">What stays constant.</h2>
          <p className={s.lead}>Whatever the market, sector or scope, these commitments sit behind every engagement.</p>
        </div>
        <div className={s.grid}>
          {principles.map(p => <div key={p.title} data-reveal><h3>{p.title}</h3><p>{p.copy}</p></div>)}
        </div>
      </div>
    </section>

    <section className={`container ${s.split} ${s.reverse}`} aria-labelledby="first-heading">
      <div data-reveal>
        <h2 id="first-heading">What the first conversation looks like.</h2>
        <p className={s.lead}>An unhurried conversation about your organisation, the market you have in mind and what success would look like. We ask what you have tried, what has worked and where things have stalled.</p>
        <p className={s.lead}>You leave with an honest view of whether and how we can help, and a suggested first step.</p>
        <Link className={s.link} href="/contact">Arrange a first conversation<Arrow /></Link>
      </div>
      <div className={s.photo} data-reveal><div><Image src="/images/editorial/contact-conversation.webp" alt="Illustrative meeting space prepared for a first conversation" fill sizes="(max-width:900px) 100vw, 45vw" /></div></div>
    </section>
  </div>;
}

const moments = [
  { moment:'Interest from abroad, but no one on the ground.', answer:'We provide local representation and coordinate the follow up.' },
  { moment:'A market that looked promising, then stalled.', answer:'We revisit the route in and the relationships behind it.' },
  { moment:'The right offer, without the right introductions.', answer:'We identify relevant buyers and partners, and prepare each conversation.' },
  { moment:'A partnership that needs someone to keep it moving.', answer:'We coordinate next steps so momentum is not lost.' },
];
const path = ['Understand','Assess','Plan','Connect','Progress'];

/** Who We Help: the situations organisations usually bring, and the path every engagement follows. */
export function AudienceExtras() {
  const root = useRef<HTMLDivElement>(null);
  useStoryReveal(root);
  return <div ref={root} className={s.root}>
    <section className={`container ${s.split} ${s.reverse}`} aria-labelledby="moments-heading">
      <div>
        <div data-reveal>
          <h2 id="moments-heading">Where conversations usually begin.</h2>
          <p className={s.lead}>Organisations rarely come to us with a blank page. They come with momentum that needs direction, or an opportunity that needs the right people.</p>
        </div>
        <ul className={s.moments}>
          {moments.map(m => <li key={m.moment} data-reveal><strong>{m.moment}</strong><span>{m.answer}</span></li>)}
        </ul>
      </div>
      <div className={s.photo} data-reveal><div><Image src="/images/editorial/possibility-conversation.webp" alt="Illustrative business leaders discussing a new opportunity" fill sizes="(max-width:900px) 100vw, 45vw" /></div></div>
    </section>

    <section className={`container ${s.path}`} aria-labelledby="path-heading" data-reveal>
      <h2 id="path-heading">One considered path, whoever you are.</h2>
      <p className={s.pathSteps} aria-label="Engagement stages">{path.map((p, i) => <span key={p}>{p}{i < path.length - 1 && <span className={s.arrow} aria-hidden="true">→</span>}</span>)}</p>
      <Link className={s.link} href="/our-approach">See how we work<Arrow /></Link>
    </section>
  </div>;
}
