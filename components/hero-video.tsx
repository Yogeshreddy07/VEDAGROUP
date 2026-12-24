'use client';
import { useEffect, useRef, useState } from 'react';

// Keep the existing HD file unchanged on every connection.
const LARGE = '/videos/tower-bridge-1080.mp4';

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>(LARGE);
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setSrc(undefined);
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
      setManual(true);
    };
    const armDeadline = () => { clearTimeout(deadline); deadline = setTimeout(() => setManual(true), 45000); };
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
    const onWaiting = () => { armDeadline(); };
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
    if (!src) { setSrc(LARGE); return; }
    if (!video.getAttribute('src') || video.error) { video.src = src; video.load(); }
    video.play().catch(() => setManual(true));
  };
  return <><video ref={ref} className={'hero-video' + (playing ? ' is-playing' : '')}
    src={src} poster="/videos/tower-bridge-poster-1080.jpg" muted loop playsInline preload="auto"
    aria-hidden="true" tabIndex={-1} disablePictureInPicture/>
    {manual && <button type="button" className="hero-play" onClick={resume}>Play background video <span aria-hidden="true">↗</span></button>}</>;
}
