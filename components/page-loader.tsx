'use client';
import { useEffect } from 'react';

export function LoaderMark() {
  return <div className="loader-mark" role="status" aria-label="Loading Veda Group"><div className="loader-wordmark">VEDA <span>GROUP</span></div><p>INTERNATIONAL BUSINESS DEVELOPMENT</p><div className="loader-dots" aria-hidden="true"><i/><i/><i/></div></div>;
}

export function PageLoader() {
  useEffect(() => {
    let cancelled = false;
    const finish = () => document.documentElement.classList.remove('booting');
    const timeout = window.setTimeout(finish, 4500);
    const hero = document.querySelector<HTMLVideoElement>('.hero-video');
    const poster = new Image();
    const imageReady = hero ? new Promise<void>(resolve => {
      poster.onload = () => { poster.decode().catch(() => {}).then(resolve); };
      poster.onerror = () => resolve();
      poster.src = hero.poster;
    }) : Promise.resolve();
    // Only gate the first screen. Below-fold media must never hold the site hostage.
    Promise.all([imageReady, document.fonts.ready]).then(() => { if (!cancelled) finish(); });
    return () => { cancelled = true; clearTimeout(timeout); finish(); };
  }, []);
  return <div className="page-loader"><LoaderMark/></div>;
}
