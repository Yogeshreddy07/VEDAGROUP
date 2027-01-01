'use client';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import s from '@/app/our-team/team.module.css';

/**
 * Our Team motion: arrival, one-time staggered reveals, portrait drift,
 * a scroll-linked hero fade (desktop) and edge fades on the swipeable mobile rail.
 */
export function TeamMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('[data-team-page]');
    if (!page) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia('(max-width:700px)');
    const hero = page.querySelector<HTMLElement>('[data-header-overlay]');
    const railList = page.querySelector<HTMLElement>('[data-team-rail] ul');
    const reveals = [...page.querySelectorAll<HTMLElement>('[data-team-reveal]')];
    const photos = new Set<HTMLElement>();
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduced.matches) return;
      const range = narrow.matches ? 10 : 18; // images are overscanned by 8%
      for (const el of photos) {
        const r = el.getBoundingClientRect();
        const offset = Math.max(-range, Math.min(range, (innerHeight / 2 - r.top - r.height / 2) * -.04));
        el.style.setProperty('--drift', `${offset.toFixed(1)}px`);
      }
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (r.bottom > 0) hero.style.setProperty('--hero-p', Math.min(1, Math.max(0, -r.top / r.height)).toFixed(3));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    // Reveal once the top of a block passes ~85% of the viewport.
    const revealer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { (entry.target as HTMLElement).dataset.visible = 'true'; revealer.unobserve(entry.target); }
    }, { rootMargin: '0px 0px -15% 0px' });
    const tracker = new IntersectionObserver(entries => {
      for (const entry of entries) { const el = entry.target as HTMLElement; if (entry.isIntersecting) photos.add(el); else photos.delete(el); }
      schedule();
    });

    const edges = () => {
      if (!railList) return;
      const max = railList.scrollWidth - railList.clientWidth;
      railList.dataset.edge = max <= 2 ? 'none' : railList.scrollLeft <= 2 ? 'start' : railList.scrollLeft >= max - 2 ? 'end' : 'middle';
    };

    const start = () => {
      if (document.documentElement.classList.contains('booting')) return;
      boot.disconnect();
      page.dataset.ready = 'true';
      if (reduced.matches) { reveals.forEach(el => { el.dataset.visible = 'true'; }); return; }
      reveals.forEach(el => revealer.observe(el));
      page.querySelectorAll<HTMLElement>('[data-team-photo]').forEach(el => tracker.observe(el));
    };
    const boot = new MutationObserver(start);
    boot.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    start();
    edges();
    railList?.addEventListener('scroll', edges, { passive: true });
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    addEventListener('resize', edges);
    return () => {
      boot.disconnect(); revealer.disconnect(); tracker.disconnect(); cancelAnimationFrame(frame);
      railList?.removeEventListener('scroll', edges);
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule); removeEventListener('resize', edges);
    };
  }, []);
  return null;
}

/** The opening paragraph(s) stay visible; the rest of the profile opens in place. */
export function ProfileMore({ name, children }: { name: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const toggle = () => {
    // Collapsing a long profile would strand the reader below it: bring its name back into view.
    if (open) {
      const host = button.current?.closest('article, section');
      const heading = host?.querySelector('h2, h3');
      const top = heading?.getBoundingClientRect().top;
      if (top !== undefined && top < 0) {
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollTo({ top: scrollY + top - 130, behavior: smooth ? 'smooth' : 'auto' });
      }
    }
    setOpen(v => !v);
  };
  return <>
    <div id={id} className={s.more} data-open={open} inert={!open}>
      <div className={s.moreInner}>{children}</div>
    </div>
    <button ref={button} type="button" className={s.moreButton} aria-expanded={open} aria-controls={id} onClick={toggle}>
      <span key={String(open)} className={s.moreLabel}>{open ? 'Show less' : 'Read full profile'}<span className={s.srOnly}> of {name}</span></span>
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h12" stroke="currentColor" strokeWidth="1.4"/><path className={s.moreVertical} d="M7 1v12" stroke="currentColor" strokeWidth="1.4"/></svg>
    </button>
  </>;
}
