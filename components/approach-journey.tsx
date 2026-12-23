'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { stages } from '@/lib/content';

// Pinned, scroll-driven stage: the section holds while each stage of the approach takes the spotlight in turn.
export function ApproachJourney() {
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [inView, setInView] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = stages.length;
  const CYCLE = 3600;

  useEffect(() => {
    const mq = matchMedia('(max-width:800px)');
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Mobile: no pinning. Stages turn on their own while visible; swipe or tap to choose.
  useEffect(() => {
    const el = pin.current;
    if (!el || !mobile) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [mobile]);
  useEffect(() => {
    if (!mobile || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive(a => (a + 1) % n), CYCLE);
    return () => clearTimeout(t);
  }, [mobile, inView, active, n]);

  // Desktop: pinned, scroll-driven.
  useEffect(() => {
    const el = pin.current;
    if (!el || mobile) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const sticky = el.firstElementChild as HTMLElement;
      const travel = r.height - sticky.offsetHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      for (let i = 0; i < n; i++) el.style.setProperty('--s' + i, Math.min(1, Math.max(0, p * n - i)).toFixed(3));
      setActive(Math.min(n - 1, Math.floor(p * n * 0.9999)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [n, mobile]);

  const jump = (i: number) => {
    if (mobile) { setActive(i); return; }
    const el = pin.current;
    if (!el) return;
    const sticky = el.firstElementChild as HTMLElement;
    const travel = el.offsetHeight - sticky.offsetHeight;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + travel * ((i + 0.5) / n), behavior: 'smooth' });
  };

  const state = (i: number) => (i === active ? ' is-active' : i < active ? ' is-past' : '');

  return (
    <div
      className={'aj-pin' + (mobile ? ' is-mobile' : '') + (mobile && inView ? ' is-running' : '')}
      ref={pin}
      style={{ ['--n' as string]: n, ['--cycle' as string]: CYCLE + 'ms' }}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (!mobile || touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) setActive(a => (a + (dx < 0 ? 1 : n - 1)) % n);
      }}
    >
      <div className="aj-sticky">
        <div className="container aj-frame">
          <div className="aj-head">
            <div>
              <p className="eyebrow">OUR APPROACH</p>
              <h2>From conversation<br />to a clear way forward.</h2>
            </div>
            <Link className="text-link" href="/our-approach">Explore our approach <span>→</span></Link>
          </div>

          <div className="aj-stage" aria-live="polite">
            <div className="aj-words" aria-hidden="true">
              {stages.map(([title], i) => <span key={title} className={'aj-word' + state(i)}>{title}</span>)}
            </div>
            <div className="aj-descs">
              {stages.map(([title, text], i) => (
                <div key={title} className={'aj-desc' + state(i)} aria-hidden={i !== active}>
                  <h3 className="sr-only">{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <ol className="aj-steps">
            {stages.map(([title], i) => (
              <li key={title} className={state(i).trim() || undefined}>
                <button type="button" onClick={() => jump(i)} aria-current={i === active ? 'step' : undefined}>
                  <span className="aj-step-name">{title}</span>
                  <span className="aj-step-track" aria-hidden="true"><span key={mobile && i === active ? 'm' + active : 'd'} style={{ transform: `scaleX(var(--s${i},0))` }} /></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
