'use client';
import { useEffect, useRef, useState } from 'react';

type Conn = { saveData?: boolean; effectiveType?: string };

/**
 * Muted, looping background video for the Tower Bridge hero.
 * - The poster (also the section's CSS background) paints first, so there is never an empty frame.
 * - The source is chosen after mount: a ~0.5 MB 576p file on phones, a ~2.3 MB 1080p file on larger screens.
 * - Data-saver or 2G connections and reduced-motion users keep the still poster only.
 * - The video fades in only once frames are actually playing, and pauses while off-screen.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const slow = !!conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));
    if (slow || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setSrc(matchMedia('(max-width: 800px)').matches ? '/videos/tower-bridge-576.mp4' : '/videos/tower-bridge-1080.mp4');
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.muted = true;
    const tryPlay = () => { v.play().catch(() => {}); };
    const onPlaying = () => setPlaying(true);
    v.addEventListener('playing', onPlaying);
    tryPlay();
    // Pause while off-screen so scrolling stays smooth further down the page.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) tryPlay(); else v.pause(); }, { threshold: 0 });
    io.observe(v);
    return () => { v.removeEventListener('playing', onPlaying); io.disconnect(); };
  }, [src]);

  return (
    <video
      ref={ref}
      className={'hero-video' + (playing ? ' is-playing' : '')}
      src={src ?? undefined}
      poster="/videos/tower-bridge-poster-1080.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
