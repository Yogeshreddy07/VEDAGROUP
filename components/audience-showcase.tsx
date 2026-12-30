'use client';
import { useEffect, useRef, useState } from 'react';
import Image from '@/components/resilient-image';
import Link from 'next/link';
import { audiences } from '@/lib/content';

const images = [
  '/images/editorial/considered-approach.webp',
  '/images/editorial/export-business-development.webp',
  '/images/editorial/professional-adviser-conversation.webp',
  '/images/editorial/shared-ambition.webp',
  '/images/editorial/business-development.webp',
  '/images/editorial/investor-connections.webp',
];
const CYCLE = 5200;

export function AudienceShowcase() {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [requested, setRequested] = useState(images.map((_, i) => i));
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState<boolean[]>(() => images.map(() => false));
  const [paused, setPaused] = useState(false);
  const [canAuto, setCanAuto] = useState(false);
  const root = useRef<HTMLElement>(null);
  const auto = canAuto && inView && !paused;

  // Auto-advance on desktop while the section is in view; hovering the list only pauses it.
  useEffect(() => {
    const mq = matchMedia('(min-width:981px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setCanAuto(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    const el = root.current;
    if (!el) return () => mq.removeEventListener('change', sync);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); mq.removeEventListener('change', sync); };
  }, []);
  useEffect(() => {
    if (!auto) return;
    // Only move on once the next photo has arrived, so a slow network never shows an empty frame.
    const next = (active + 1) % audiences.length;
    if (!loaded[next]) return;
    const t = setTimeout(() => setActive(next), CYCLE);
    return () => clearTimeout(t);
  }, [auto, active, loaded]);

  // Photos load independently of the page. Keep the previous photo visible
  // until the selected asset has decoded, including when a request is retried.
  useEffect(() => {
    setRequested(previous => {
      const wanted = [active, ...(canAuto && inView ? [(active + 1) % images.length] : [])];
      return wanted.every(i => previous.includes(i)) ? previous : [...new Set([...previous, ...wanted])];
    });
    if (loaded[active]) setDisplayed(active);
  }, [active, canAuto, inView, loaded]);

  // Gentle parallax drift on the background photo.
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height);
      el.style.setProperty('--py', (p * -90).toFixed(1) + 'px');
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);


  return (
    <section ref={root} className={'aud' + (auto ? ' is-auto' : '')} aria-labelledby="aud-heading" style={{ ['--cycle' as string]: CYCLE + 'ms' }}>
      <div className="aud-bg" aria-hidden="true">
        {images.map((src, i) => (
          <div key={src} className={'aud-frame' + (i === displayed ? ' is-active' : '')}>
            {requested.includes(i) && <Image src={src} alt="" fill quality={75} sizes="100vw" onLoad={() => setLoaded(l => (l[i] ? l : l.map((v, j) => (j === i ? true : v))))} />}
          </div>
        ))}
        <span className="aud-veil" />
      </div>
      <div className="container aud-inner">
        <div className="aud-intro">
          <p className="eyebrow">WHO WE HELP</p>
          <h2 id="aud-heading">Different ambitions.<br />Shared possibilities.</h2>
          <p>We welcome conversations with businesses and institutions exploring opportunities across markets.</p>
          <Link href="/who-we-help" className="button light">Find your starting point <span>→</span></Link>
        </div>
        <ul className="aud-list" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          {audiences.map(([title, text], i) => {
            const on = i === active;
            return (
              <li key={title} className={on ? 'is-active' : undefined}>
                <button type="button" className="aud-row" aria-expanded={on} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                  <span className="aud-title">{title}</span>
                </button>
                <div className="aud-panel"><div><p>{text}</p><Link href="/who-we-help" className="aud-link" tabIndex={on ? 0 : -1}>Explore how we help <span>→</span></Link></div></div>
                <span className="aud-bar" aria-hidden="true"><span key={on && auto ? 'run' + active : 'idle'} /></span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
