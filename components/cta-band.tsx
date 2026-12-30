'use client';
import { useEffect, useRef } from 'react';
import Image from '@/components/resilient-image';
import Link from 'next/link';

// Cinematic call to action: the image panel opens from an inset frame to full width as it scrolls into view.
export function CtaBand({image='/images/editorial/global-perspective.webp'}:{image?:string|null}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--cp', '1'); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
      el.style.setProperty('--cp', p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="cta2" ref={ref} aria-labelledby="cta2-heading">
      <div className="cta2-panel">
        <div className="cta2-media" aria-hidden="true">
          {image && <Image src={image} alt="" fill quality={75} sizes="100vw" />}
        </div>
        <span className="cta2-veil" aria-hidden="true" />
        <div className="container cta2-inner">
          <p className="eyebrow">LET’S START A CONVERSATION</p>
          <h2 id="cta2-heading">Have an opportunity <span>in mind?</span></h2>
          <p className="cta2-lead">Tell us about your organisation and the market you are exploring. We will suggest a practical first step.</p>
          <div className="cta2-actions">
            <Link href="/contact" className="button light">Discuss an Opportunity <span>→</span></Link>
            <Link href="/services" className="text-link cta2-link">Explore our services <span>→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
