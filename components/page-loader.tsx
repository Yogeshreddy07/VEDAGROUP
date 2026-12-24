'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LOADER_READY_KEY } from '@/lib/loading-script';

export function LoaderMark() {
  return <div className="loader-mark" role="status" aria-label="Loading Veda Group"><div className="loader-wordmark">VEDA <span>GROUP</span></div><p>INTERNATIONAL BUSINESS DEVELOPMENT</p><div className="loader-dots" aria-hidden="true"><i/><i/><i/></div></div>;
}

export function PageLoader() {
  const pathname = usePathname();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const finish = () => document.documentElement.classList.remove('booting');
    document.documentElement.dataset.loaderManaged = 'true';
    // Cached pages resolve before this timer, so navigation never flashes the dots.
    // The very first visit is already covered by the inline bootstrap script.
    const show = window.setTimeout(() => {
      const imagesReady = Array.from(document.images).every(image => image.complete && image.naturalWidth > 0);
      const hero = document.querySelector<HTMLVideoElement>('.hero-video');
      const videoReady = !hero || hero.readyState >= 4 || !!hero.error || matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Decoding cached images can finish asynchronously after they are already renderable.
      if (!imagesReady || !videoReady || document.fonts.status !== 'loaded') document.documentElement.classList.add('booting');
    }, 500);
    const timeout = window.setTimeout(finish, 120000);
    const wait = (element: HTMLImageElement | HTMLVideoElement, events: string[]) => new Promise<void>(resolve => {
      const done = () => {
        events.forEach(event => element.removeEventListener(event, done));
        signal.removeEventListener('abort', done);
        resolve();
      };
      events.forEach(event => element.addEventListener(event, done, { once: true }));
      signal.addEventListener('abort', done, { once: true });
    });
    const frame = requestAnimationFrame(() => {
      const images = Array.from(document.querySelectorAll<HTMLImageElement>('img'));
      const ready = images.map(async image => {
        image.loading = 'eager';
        if (!image.complete) await wait(image, ['load', 'error']);
        if (!signal.aborted && image.naturalWidth) await image.decode().catch(() => {});
      });
      const hero = document.querySelector<HTMLVideoElement>('.hero-video');
      if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches && hero.readyState < 4 && !hero.error) {
        ready.push(wait(hero, ['canplaythrough', 'error']));
      }
      Promise.all([...ready, document.fonts.ready])
        .then(() => {
          if (signal.aborted) return;
          clearTimeout(show);
          clearTimeout(timeout);
          try { sessionStorage.setItem(LOADER_READY_KEY, 'true'); } catch { /* Storage may be disabled. */ }
          finish();
        });
    });
    return () => { controller.abort(); cancelAnimationFrame(frame); clearTimeout(show); clearTimeout(timeout); };
  }, [pathname]);
  return <div className="page-loader"><LoaderMark/></div>;
}
