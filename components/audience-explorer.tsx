'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { audienceProfiles } from '@/lib/audience-experience';
import styles from '@/app/who-we-help/audiences.module.css';
import { MobileStories } from '@/components/mobile-stories';
import { MobileSectionMotion } from '@/components/mobile-section-motion';
import m from './mobile-stories.module.css';

export function AudienceExplorer() {
  const [active, setActive] = useState<number | null>(0);
  const [shownImage, setShownImage] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingScroll = useRef(false);

  useEffect(() => {
    const readHash = () => {
      if (location.hash === '#exploring-india') {
        history.replaceState(history.state, '', '#exploring-global-markets');
        dispatchEvent(new HashChangeEvent('hashchange'));
      }
      const index = audienceProfiles.findIndex(profile => `#${profile.id}` === location.hash);
      if (index >= 0) { pendingScroll.current = true; setActive(index); setShownImage(index); }
    };
    readHash();
    addEventListener('hashchange', readHash);
    addEventListener('popstate', readHash);
    const mq=matchMedia('(max-width:700px)');mq.addEventListener('change',readHash);
    return () => { removeEventListener('hashchange', readHash); removeEventListener('popstate', readHash);mq.removeEventListener('change',readHash); };
  }, []);

  useEffect(() => {
    if (!pendingScroll.current || active === null || matchMedia('(max-width:700px)').matches) return;
    pendingScroll.current = false;
    const frame = requestAnimationFrame(() => {
      const button = buttons.current[active];
      if (!button) return;
      const bounds = button.getBoundingClientRect();
      if (bounds.top < 110 || (matchMedia('(max-width:700px)').matches && bounds.top > innerHeight * .4)) {
        button.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const choose = (index: number) => {
    const next = active === index ? null : index;
    setActive(next);
    if (next !== null) { setShownImage(next); pendingScroll.current = true; }
    // Remember the selected audience without a jump or an extra browser-history entry.
    history.replaceState(history.state, '', next === null ? location.pathname + location.search : `#${audienceProfiles[index].id}`);
  };

  return <><MobileSectionMotion/><div className={m.desktopOnly}><section id="audiences" className={`container ${styles.explorer}`} aria-labelledby="audiences-title">
    <div className={styles.explorerHeading}>
      <h2 id="audiences-title">Find your starting point.</h2>
      <p>Choose the description closest to your organisation.</p>
    </div>
    <div className={styles.explorerLayout}>
      <div className={styles.visual} aria-hidden="true">
        {audienceProfiles.map((profile, index) => <div key={profile.id} className={styles.visualLayer} data-active={shownImage === index ? 'true' : undefined}>
          <Image src={profile.image} alt="" fill sizes="(max-width:700px) 1px, 48vw"/>
        </div>)}
      </div>
      <div className={styles.choices}>
        {audienceProfiles.map((profile, index) => <article key={profile.id} id={profile.id} className={styles.choice} data-active={active === index ? 'true' : undefined}>
          <h3><button ref={node => { buttons.current[index] = node; }} type="button" id={`${profile.id}-trigger`} aria-expanded={active === index} aria-controls={`${profile.id}-panel`}
            onClick={() => choose(index)} onKeyDown={event => {
              if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? audienceProfiles.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + audienceProfiles.length) % audienceProfiles.length;
              buttons.current[next]?.focus();
            }}>
            <span>{profile.title}</span><span className={styles.toggle} aria-hidden="true"/>
          </button></h3>
          <div id={`${profile.id}-panel`} role="region" aria-labelledby={`${profile.id}-trigger`} hidden={active !== index} className={styles.detail}>
            <div className={styles.mobileImage}><Image src={profile.image} alt={profile.alt} fill sizes="(max-width:700px) 100vw, 1px"/></div>
            <p className={styles.detailHook}>{profile.hook}</p>
            <p>{profile.story}</p>
            <ul>{profile.support.map(item => <li key={item}>{item}</li>)}</ul>
            <div className={styles.detailActions}>
              <Link className={styles.serviceLink} href={`/services/${profile.service}`}>{profile.serviceLabel}</Link>
              <Link className={styles.contactLink} href={`/contact?service=${profile.service}`}>Discuss your plans <span aria-hidden="true">&#8599;</span></Link>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <p className={styles.scope}>Every organisation is different. We agree the scope of each engagement after an initial conversation.</p>
    <noscript><style>{`.${styles.explorerLayout}{display:none}`}</style><div className={styles.noScript}>
      {audienceProfiles.map(profile => <article key={profile.id}><h3>{profile.title}</h3><p>{profile.description}</p><Link href={`/services/${profile.service}`}>{profile.serviceLabel}</Link></article>)}
    </div></noscript>
  </section></div>
   <section className={m.mobileOnly} aria-labelledby="mobile-audiences-title" data-mobile-reveal><div className={`${m.heading} ${styles.mobileHeading}`}><h2 id="mobile-audiences-title">Find your starting point.</h2><p>Explore the support closest to your organisation.</p></div><MobileStories label="Organisations we help" hashPrefix="" variant="audience" items={audienceProfiles.map(profile=>({id:profile.id,title:profile.title,image:profile.image,alt:profile.alt,description:profile.story,support:profile.support,service:{href:`/services/${profile.service}`,label:profile.serviceLabel},contact:{href:`/contact?service=${profile.service}`,label:'Discuss your plans'}}))}/><p className={`container ${styles.scope}`}>Every organisation is different. We agree the scope of each engagement after an initial conversation.</p></section>
  </>;
}
