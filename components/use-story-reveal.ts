'use client';
import { useEffect, type RefObject } from 'react';

/** Marks [data-reveal] blocks as seen once they scroll into view, and reports which [data-chapter] sits mid-screen. */
export function useStoryReveal(root: RefObject<HTMLElement | null>, onChapter?: (index: number) => void) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.dataset.js = 'true';
    const reveal = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.seen = 'true'; reveal.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    el.querySelectorAll('[data-reveal]').forEach(n => reveal.observe(n));
    let pick: IntersectionObserver | undefined;
    if (onChapter) {
      pick = new IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) onChapter(Number((e.target as HTMLElement).dataset.chapter));
      }, { rootMargin: '-45% 0px -45% 0px' });
      el.querySelectorAll('[data-chapter]').forEach(n => pick!.observe(n));
    }
    return () => { reveal.disconnect(); pick?.disconnect(); };
  }, [root, onChapter]);
}
