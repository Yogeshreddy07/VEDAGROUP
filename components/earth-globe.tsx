'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { aboutLandPath, aboutMarketPaths } from '@/lib/about-land';
import { createEarthRenderer, projectMarket } from '@/lib/earth-renderer';
import styles from '@/app/about/about.module.css';

type Market = { name: string; lat: number; lon: number };
type Props = { markets: Market[]; active: number; onSelect: (index: number) => void; descriptionId: string };

export function EarthGlobe({ markets, active, onSelect, descriptionId }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const dots = useRef<(SVGGElement | null)[]>([]);
  const targets = useRef<(HTMLButtonElement | null)[]>([]);
  const routes = useRef<(SVGPathElement | null)[]>([]);
  const controls = useRef({ active, paused: false, interacting: false });
  const redraw = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [dismissedLabel, setDismissedLabel] = useState<number | null>(null);
  const points = markets.map(market => projectMarket(market.lat, market.lon));

  useEffect(() => {
    controls.current = { active, paused, interacting: hovered || focused };
    redraw.current?.();
  }, [active, paused, hovered, focused]);

  useEffect(() => {
    const host = root.current, element = canvas.current, photograph = image.current;
    if (!host || !element || !photograph) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: ReturnType<typeof createEarthRenderer> = null;
    let frame = 0, previous = 0, phase = 0, angle = 35, visible = false, lost = false;
    const positionOverlay = () => {
      const projected = markets.map(market => projectMarket(market.lat, market.lon, angle));
      projected.forEach((point, index) => {
        dots.current[index]?.setAttribute('transform', `translate(${point.x} ${point.y})`);
        const target = targets.current[index];
        if (target) { target.style.left = `${point.x / 560 * 100}%`; target.style.top = `${point.y / 560 * 100}%`; }
        if (index > 0) routes.current[index]?.setAttribute('d', routePath(projected[0], point));
      });
    };
    const animate = (now: number) => {
      frame = 0;
      if (!renderer || lost) return;
      const elapsed = previous ? Math.min(now - previous, 100) : 0;
      if (elapsed && elapsed < 32) { frame = requestAnimationFrame(animate); return; }
      previous = now;
      const moving = visible && !document.hidden && !reduced.matches && !controls.current.paused && !controls.current.interacting;
      if (moving) phase += elapsed * .00011;
      // Keep all three market markers visible while the sphere turns through real longitudes.
      const centre = markets[controls.current.active].lon * .45 + 35 * .55;
      const destination = centre + (reduced.matches ? 0 : Math.sin(phase) * 14);
      angle = reduced.matches ? destination : angle + (destination - angle) * (1 - Math.exp(-elapsed / 360));
      renderer.draw(angle); positionOverlay();
      if (visible && !document.hidden && (moving || Math.abs(destination - angle) > .005)) frame = requestAnimationFrame(animate);
    };
    const wake = () => {
      previous = 0;
      if (!frame && renderer && !lost) frame = requestAnimationFrame(animate);
    };
    redraw.current = wake;
    const resize = new ResizeObserver(entries => {
      const size = Math.min(1200, Math.round(entries[0].contentRect.width * Math.min(devicePixelRatio || 1, 2)));
      element.width = element.height = Math.max(1, size);
      wake();
    });
    resize.observe(host);
    const intersection = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) wake(); else { cancelAnimationFrame(frame); frame = 0; previous = 0; }
    }, { threshold: .05 });
    intersection.observe(host);
    const start = () => {
      if (!photograph.naturalWidth || renderer) return;
      renderer = createEarthRenderer(element, photograph);
      if (renderer) { renderer.draw(angle); setReady(true); wake(); }
    };
    const contextLost = (event: Event) => {
      event.preventDefault(); lost = true; cancelAnimationFrame(frame); frame = 0;
      angle = 35; positionOverlay(); setReady(false);
    };
    const restored = () => setGeneration(value => value + 1);
    photograph.addEventListener('load', start);
    element.addEventListener('webglcontextlost', contextLost);
    element.addEventListener('webglcontextrestored', restored);
    reduced.addEventListener('change', wake);
    document.addEventListener('visibilitychange', wake);
    if (photograph.complete) start();
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect(); if (!lost) renderer?.dispose(); redraw.current = null;
      photograph.removeEventListener('load', start);
      element.removeEventListener('webglcontextlost', contextLost);
      element.removeEventListener('webglcontextrestored', restored);
      reduced.removeEventListener('change', wake); document.removeEventListener('visibilitychange', wake);
    };
  }, [markets, generation]);

  return <div className={styles.earthExperience}>
    <div ref={root} className={styles.globe} data-earth-ready={ready ? 'true' : undefined} role="group" aria-label="Explore markets on the globe"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      {/* Eager local image participates in the site's existing media-readiness loader. */}
      <img ref={image} src="/images/earth/blue-marble-2048.jpg" width="2048" height="1024" alt="" aria-hidden="true" loading="eager" decoding="async" className={styles.earthTexture}/>
      <canvas ref={canvas} className={styles.earthCanvas} width="560" height="560" aria-hidden="true"/>
      <svg viewBox="0 0 560 560" fill="none" aria-hidden="true" className={styles.earthOverlay}>
        <defs><radialGradient id={`${id}-sea`} cx="30%" cy="25%" r="80%"><stop stopColor="#254b62"/><stop offset="1" stopColor="#0a2135"/></radialGradient></defs>
        <g className={styles.earthFallback}>
          <circle cx="280" cy="280" r="225" fill={`url(#${id}-sea)`} stroke="#a7d3cd" strokeOpacity=".35"/>
          <path d={aboutLandPath} fill="#709aa8" fillOpacity=".7"/>
          <path d={aboutMarketPaths[active]} fill="#bce7dc" fillOpacity=".75"/>
        </g>
        <g key={`routes-${active}`} className={styles.routes} stroke="#c7f6e8" strokeWidth="1.3">{points.map((point, index) => index > 0 && <path ref={node => { routes.current[index] = node; }} key={index} d={routePath(points[0], point)} opacity={active === index || active === 0 ? .9 : .2}/>)}</g>
        {points.map((point, index) => <g ref={node => { dots.current[index] = node; }} key={index} transform={`translate(${point.x} ${point.y})`}>
          <circle r={active === index ? 16 : 8} fill="#b5e4d9" opacity={active === index ? .23 : .1}/>
          <circle r={active === index ? 5 : 3.5} fill={active === index ? '#fff' : '#bce7dc'} stroke="#163c4b" strokeWidth="1"/>
          {active === index && <g key={`ring-${active}`} className={styles.pointRing}><circle r="10" stroke="#d2fff1"/></g>}
        </g>)}
      </svg>
      {markets.map((market, index) => <button
        ref={node => { targets.current[index] = node; }} key={market.name} type="button" className={styles.mapPoint}
        style={{ left: `${points[index].x / 560 * 100}%`, top: `${points[index].y / 560 * 100}%` }}
        aria-label={`Explore ${market.name}`} aria-pressed={active === index} aria-controls={descriptionId}
        data-label-dismissed={dismissedLabel === index ? 'true' : undefined}
        onPointerEnter={() => setDismissedLabel(null)} onFocus={() => setDismissedLabel(null)}
        onKeyDown={event => { if (event.key === 'Escape') setDismissedLabel(index); }} onClick={() => onSelect(index)}>
        <span className={styles.mapLabel} aria-hidden="true">{market.name}</span>
      </button>)}
    </div>
    <div className={styles.globeTools}>{ready && <button type="button" className={styles.rotationControl} onClick={() => setPaused(value => !value)} aria-pressed={paused}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{paused ? <path d="m4 2 9 6-9 6Z"/> : <path d="M3 2h3v12H3zm7 0h3v12h-3z"/>}</svg>
      {paused ? 'Resume rotation' : 'Pause rotation'}
    </button>}</div>
  </div>;
}

function routePath(from: {x: number; y: number}, to: {x: number; y: number}) {
  return `M${from.x} ${from.y} Q${((from.x + to.x) / 2).toFixed(3)} ${(Math.min(from.y, to.y) - 60).toFixed(3)} ${to.x} ${to.y}`;
}
