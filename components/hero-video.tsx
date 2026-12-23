'use client';
import { useEffect, useRef, useState } from 'react';

type Conn = { saveData?: boolean; effectiveType?: string; downlink?: number };
const SMALL = '/videos/tower-bridge-576.mp4';
const LARGE = '/videos/tower-bridge-1080.mp4';

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '')) { setManual(true); return; }
    // High-density phones deserve HD too; bandwidth, rather than screen width, sets quality.
    setSrc(conn?.effectiveType === '3g' || (conn?.downlink !== undefined && conn.downlink < 2) ? SMALL : LARGE);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    let visible = true, disposed = false;
    let deadline: ReturnType<typeof setTimeout>;
    video.muted = true;
    const fallback = () => {
      setPlaying(false);
      video.pause();
      if (src === LARGE) setSrc(SMALL);
      else { video.removeAttribute('src'); video.load(); setManual(true); }
    };
    const armDeadline = () => { clearTimeout(deadline); deadline = setTimeout(fallback, 12000); };
    const play = () => {
      if (!visible || document.hidden || !video.getAttribute('src')) return;
      // Build a small reserve before starting/resuming instead of showing partial frames.
      let buffered = 0;
      for (let i = 0; i < video.buffered.length; i++) {
        if (video.buffered.start(i) <= video.currentTime && video.buffered.end(i) > video.currentTime)
          buffered = video.buffered.end(i) - video.currentTime;
      }
      if (buffered < Math.min(3, (video.duration || 3) - video.currentTime) && video.readyState < 4) return;
      video.play().catch(() => { if (!disposed) { setPlaying(false); setManual(true); clearTimeout(deadline); } });
    };
    const onPlaying = () => { clearTimeout(deadline); setPlaying(true); setManual(false); };
    const onWaiting = () => { video.pause(); setPlaying(false); armDeadline(); };
    const onVisibility = () => { if (document.hidden) { video.pause(); clearTimeout(deadline); } else if (visible) { armDeadline(); play(); } };
    video.addEventListener('playing', onPlaying);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('error', fallback);
    video.addEventListener('canplay', play);
    video.addEventListener('progress', play);
    video.addEventListener('canplaythrough', play);
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { armDeadline(); play(); } else { video.pause(); clearTimeout(deadline); }
    });
    observer.observe(video);
    armDeadline();
    play();
    return () => {
      disposed = true;
      clearTimeout(deadline);
      observer.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('error', fallback);
      video.removeEventListener('canplay', play);
      video.removeEventListener('progress', play);
      video.removeEventListener('canplaythrough', play);
      document.removeEventListener('visibilitychange', onVisibility);
      video.pause();
    };
  }, [src]);

  const resume = () => {
    const video = ref.current;
    if (!video) return;
    if (!src) { setSrc(SMALL); return; }
    if (!video.getAttribute('src')) { video.src = src; video.load(); }
    video.play().catch(() => setManual(true));
  };
  return <><video ref={ref} className={'hero-video' + (playing ? ' is-playing' : '')}
    src={src} poster="/videos/tower-bridge-poster-1080.jpg" muted loop playsInline preload="auto"
    aria-hidden="true" tabIndex={-1} disablePictureInPicture/>
    {manual && <button type="button" className="hero-play" onClick={resume}>Play background video <span aria-hidden="true">?</span></button>}</>;
}
