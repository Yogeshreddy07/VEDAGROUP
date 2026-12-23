'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { faqs } from '@/lib/content';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const root = useRef<HTMLDivElement>(null);
  // Scroll-linked heading fill: each word lights up as the section scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (innerHeight * 0.55)));
      el.style.setProperty('--fill', p.toFixed(3));
      // Each question slides in and draws its rule as it travels up the viewport.
      el.querySelectorAll<HTMLElement>('.faq-list>li').forEach(li => {
        const t = li.getBoundingClientRect().top;
        const ip = Math.min(1, Math.max(0, (innerHeight * 1.02 - t) / (innerHeight * 0.22)));
        li.style.setProperty('--ip', ip.toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const words = ['Questions,', 'answered.'];
  return (
    <div className="faq-grid" ref={root}>
      <div className="faq-intro">
        <p className="eyebrow">FAQS</p>
        <h2 aria-label="Questions, answered.">{words.map((w, i) => <span key={w} aria-hidden="true" className="faq-word" style={{ ['--i' as string]: i }}>{w}</span>)}</h2>
        <p>Everything you need to know before a first conversation with Veda Group.</p>
        <Link className="text-link" href="/contact">Ask us a question <span>→</span></Link>
      </div>
      <ul className="faq-list">
        {faqs.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <li key={q} className={isOpen ? 'is-open' : undefined}>
              <h3>
                <button type="button" className="faq-q" aria-expanded={isOpen} aria-controls={'faq-' + i} id={'faq-q-' + i} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{q}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-a" id={'faq-' + i} role="region" aria-labelledby={'faq-q-' + i}>
                <div><p>{a}</p></div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
