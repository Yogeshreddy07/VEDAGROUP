'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import styles from '@/app/about/about.module.css';
import { EarthGlobe } from '@/components/earth-globe';

export function AboutMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-about-page]');
    if (!page) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const stage = page.querySelector<HTMLElement>('[data-market-stage]');
    let stageVisible = false;
    const enterStage = () => {
      if (stage && stageVisible && !document.documentElement.classList.contains('booting')) stage.dataset.entered = 'true';
    };
    const intersection = new IntersectionObserver(entries => {
      stageVisible = entries[0].isIntersecting;
      enterStage();
    }, { threshold: .22 });
    if (stage) intersection.observe(stage);
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = page.querySelector<HTMLElement>('[data-about-hero]');
      if (!hero || media.matches) return;
      const bounds = hero.getBoundingClientRect();
      // The 14% photo overscan leaves at least 18px at the smallest crop.
      const offset = Math.max(-16, Math.min(16, -bounds.top * .05));
      if (bounds.bottom > 0) hero.style.setProperty('--photo-shift', `${offset}px`);
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const ready = () => {
      if (document.documentElement.classList.contains('booting')) { delete page.dataset.intro; return; }
      page.dataset.intro = 'ready';
      enterStage();
    };
    const observer = new MutationObserver(ready);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    ready();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { observer.disconnect(); intersection.disconnect(); window.removeEventListener('scroll', scroll); cancelAnimationFrame(frame); };
  }, []);
  return null;
}

const intentions = [
  { title: 'Our purpose', text: 'To make international business development more accessible through informed guidance, relevant relationships and practical support.' },
  { title: 'Our vision', text: 'A business landscape where organisations can collaborate across borders with confidence and a shared understanding.' },
];

export function PurposePanel() {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return <div className={styles.purpose}>
    <div className={styles.purposeTabs} role="tablist" aria-label="Our purpose and vision">
      {intentions.map((item, index) => <button key={item.title} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1}
        ref={element => { buttons.current[index] = element; }}
        onClick={() => setActive(index)}
        onKeyDown={event => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - active;
          setActive(next); buttons.current[next]?.focus();
        }}>{item.title}</button>)}
    </div>
    {intentions.map((item, index) => <div key={item.title} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0} className={styles.purposeText}><p>{item.text}</p></div>)}
    <noscript><div className={styles.purposeText}><h3>Our vision</h3><p>{intentions[1].text}</p></div></noscript>
  </div>;
}

const markets = [
  { name: 'United Kingdom', short: 'UK', lat: 51.5, lon: -.1, copy: 'Explore potential customers, institutional relationships and local commercial pathways in the United Kingdom.' },
  { name: 'United Arab Emirates', short: 'UAE', lat: 25.2, lon: 55.3, copy: 'Assess regional opportunities and identify relevant commercial conversations in the United Arab Emirates.' },
  { name: 'India', short: 'India', lat: 13, lon: 77.6, copy: 'Understand market-entry priorities, potential partners and the practical considerations for entering India.' },
];

export function MarketExplorer() {
  const [active, setActive] = useState(0);
  const id = useId();
  return <section id="perspective" className={styles.markets} aria-labelledby="markets-title">
    <div className={`container ${styles.marketHeading}`}>
        <h2 id="markets-title">An international perspective.</h2>
        <p>International ambition calls for local understanding. Explore our focus across three markets.</p>
    </div>
    <div className={styles.marketStage} data-market-stage>
      <div className="container">
        <div className={styles.marketChoices} role="group" aria-label="Choose a market">
          {markets.map((market, index) => <button type="button" key={market.name} aria-pressed={active === index} aria-controls={`${id}-description`} aria-label={market.name} onClick={() => setActive(index)}><span className={styles.marketFull}>{market.name}</span><span className={styles.marketShort} aria-hidden="true">{market.short}</span></button>)}
        </div>
        <div className={styles.marketLayout}>
          <EarthGlobe markets={markets} active={active} onSelect={setActive} descriptionId={`${id}-description`}/>
      <div className={styles.marketCopy}>
        <div id={`${id}-description`} aria-live="polite" aria-atomic="true" className={styles.marketDescription}>
          <div key={active} className={styles.marketDetail}><h3>{markets[active].name}</h3><p>{markets[active].copy}</p></div>
        </div>
        <Link className={styles.marketLink} href="/industries">Explore our sectors <span aria-hidden="true">&#8599;</span></Link>
      </div>
        </div>
      </div>
    </div>
  </section>;
}
