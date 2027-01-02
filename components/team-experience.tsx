'use client';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import s from '@/app/our-team/team.module.css';

/**
 * Our Team motion: arrival, one-time staggered reveals, portrait drift,
 * a scroll-linked hero fade (desktop), edge fades on the static mobile rail and the stepping portrait rail.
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
    const stopRail = reduced.matches ? undefined : rollRail(page);
    const boot = new MutationObserver(start);
    boot.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    start();
    edges();
    railList?.addEventListener('scroll', edges, { passive: true });
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    addEventListener('resize', edges);
    return () => {
      boot.disconnect(); revealer.disconnect(); tracker.disconnect(); cancelAnimationFrame(frame); stopRail?.();
      railList?.removeEventListener('scroll', edges);
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule); removeEventListener('resize', edges);
    };
  }, []);
  return null;
}

/**
 * Stepping portrait rail: shows whole portraits only and glides one along every few seconds.
 * The track holds the list twice, so the row loops by swapping to the identical copy unseen.
 * No on-screen controls: it holds under the cursor or keyboard focus and off-screen, and drag or swipe step it.
 */
function rollRail(page: HTMLElement) {
  const rail = page.querySelector<HTMLElement>('[data-team-rail]');
  const viewport = rail?.querySelector<HTMLElement>('[data-rail-viewport]');
  const track = rail?.querySelector<HTMLElement>('[data-rail-track]');
  const lists = track ? [...track.children] as HTMLElement[] : [];
  if (!rail || !viewport || !track || lists.length < 2) return;
  const items = [...track.querySelectorAll<HTMLElement>('li')];
  const count = lists[0].children.length;
  rail.dataset.marquee = 'on';

  const DWELL = 4200; // ms each arrangement holds before the next step
  let index = 0, per = 6, step = 1, elapsed = 0, last = 0, raf = 0;
  let hovering = false, focused = false, visible = true, resumeTimer = 0;
  let drag: { id: number; x: number; dx: number; moved: boolean } | null = null;
  let suppressClick = false;

  const measure = () => {
    const a = items[0].getBoundingClientRect(), b = items[1].getBoundingClientRect();
    step = b.left - a.left || 1;
    per = Math.max(1, Math.round((viewport.clientWidth + (step - a.width)) / step));
  };
  const mark = () => items.forEach((li, i) => li.toggleAttribute('data-in', i >= index && i < index + per));
  const place = (offset = 0) => { track.style.transform = `translate3d(${(-index * step + offset).toFixed(2)}px,0,0)`; };
  // Jump to the matching position in the other copy with transitions off, so the loop has no seam.
  const swap = (to: number) => {
    rail.dataset.instant = '';
    index = to; place(); mark();
    void track.offsetWidth;
    delete rail.dataset.instant;
  };
  const go = (dir: 1 | -1) => {
    if (dir > 0 && index >= count) swap(index - count);
    if (dir < 0 && index <= 0) swap(index + count);
    index += dir; place(); mark();
    elapsed = 0;
  };

  const tick = (t: number) => {
    const dt = last ? Math.min(64, t - last) : 0;
    last = t;
    if (!hovering && !focused && !drag) { elapsed += dt; if (elapsed >= DWELL) go(1); }
    raf = requestAnimationFrame(tick);
  };
  const run = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };

  const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hovering = true; };
  const onLeave = (e: PointerEvent) => { if (e.pointerType === 'mouse') hovering = false; };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    clearTimeout(resumeTimer);
    drag = { id: e.pointerId, x: e.clientX, dx: 0, moved: false };
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(drag.dx) > 6) {
      drag.moved = true;
      viewport.setPointerCapture(e.pointerId);
      if (index <= 0) swap(count); // keep portraits available on both sides while dragging
      rail.dataset.dragging = '';
    }
    if (drag.moved) place(drag.dx);
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { moved, dx } = drag;
    drag = null;
    suppressClick = moved;
    if (moved) {
      delete rail.dataset.dragging;
      if (Math.abs(dx) > step * 0.18) go(dx < 0 ? 1 : -1); else place();
    }
    if (e.pointerType !== 'mouse') { hovering = true; resumeTimer = window.setTimeout(() => { hovering = false; }, 2200); }
  };
  const onClick = (e: MouseEvent) => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; } };
  const onFocusIn = (e: FocusEvent) => {
    focused = true;
    viewport.scrollLeft = 0;
    const li = (e.target as HTMLElement).closest('li');
    const i = li ? items.indexOf(li) : -1;
    if (i < 0 || (i >= index && i < index + per)) return;
    const copy = i + count; // the same person in the second copy may already be in view
    if (copy >= index && copy < index + per) return;
    index = i < index ? i : Math.max(0, i - per + 1);
    place(); mark(); elapsed = 0;
  };
  const onFocusOut = (e: FocusEvent) => { if (!viewport.contains(e.relatedTarget as Node)) focused = false; };
  const keepScroll = () => { if (viewport.scrollLeft) viewport.scrollLeft = 0; };
  const onVisibility = () => { if (document.hidden) halt(); else run(); };

  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) run(); else halt(); });
  const resized = new ResizeObserver(() => { measure(); swap(index % count); });

  measure(); swap(0);
  seen.observe(viewport); resized.observe(viewport);
  viewport.addEventListener('pointerenter', onEnter);
  viewport.addEventListener('pointerleave', onLeave);
  viewport.addEventListener('pointerdown', onDown);
  viewport.addEventListener('pointermove', onMove);
  viewport.addEventListener('pointerup', onUp);
  viewport.addEventListener('pointercancel', onUp);
  viewport.addEventListener('click', onClick, true);
  viewport.addEventListener('focusin', onFocusIn);
  viewport.addEventListener('focusout', onFocusOut);
  viewport.addEventListener('scroll', keepScroll);
  document.addEventListener('visibilitychange', onVisibility);
  run();

  return () => {
    halt(); clearTimeout(resumeTimer); seen.disconnect(); resized.disconnect();
    viewport.removeEventListener('pointerenter', onEnter);
    viewport.removeEventListener('pointerleave', onLeave);
    viewport.removeEventListener('pointerdown', onDown);
    viewport.removeEventListener('pointermove', onMove);
    viewport.removeEventListener('pointerup', onUp);
    viewport.removeEventListener('pointercancel', onUp);
    viewport.removeEventListener('click', onClick, true);
    viewport.removeEventListener('focusin', onFocusIn);
    viewport.removeEventListener('focusout', onFocusOut);
    viewport.removeEventListener('scroll', keepScroll);
    document.removeEventListener('visibilitychange', onVisibility);
    delete rail.dataset.marquee; delete rail.dataset.instant; delete rail.dataset.dragging;
    track.style.transform = '';
    items.forEach(li => li.removeAttribute('data-in'));
  };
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
