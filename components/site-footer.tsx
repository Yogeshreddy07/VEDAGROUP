'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { markets } from '@/lib/content';

const nav: [string, string][] = [
  ['About Us', '/about'], ['Our Team', '/our-team'], ['Services', '/services'], ['Who We Help', '/who-we-help'], ['Industries', '/industries'],
  ['Our Approach', '/our-approach'], ['Careers', '/careers'], ['Events', '/events'],
];
const giant = 'VEDA GROUP'.split('');

export function SiteFooter() {
  const ref = useRef<HTMLDivElement>(null);
  // Scroll-linked: the giant wordmark letters rise into place as the footer comes into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--fp', '1'); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.15)));
      el.style.setProperty('--fp', p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Fit the giant wordmark exactly to the content width, like a scaled-up logo.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '100px';
      const kids = el.children;
      const natural = kids[kids.length - 1].getBoundingClientRect().right - kids[0].getBoundingClientRect().left;
      const cs = getComputedStyle(el);
      const target = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (natural > 0) el.style.fontSize = (100 * target / natural).toFixed(2) + 'px';
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <footer className="ft">
      <div className="container ft-top">
        <div className="ft-brand">
          <Link href="/" className="wordmark">VEDA<span>GROUP</span><small>INTERNATIONAL BUSINESS DEVELOPMENT</small></Link>
          <p>International business development.<br />Built around opportunity.</p>
        </div>
        <nav className="ft-nav" aria-label="Footer">
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="ft-cta">
          <span>Discuss an opportunity</span>
          <span className="ft-cta-icon" aria-hidden="true" />
        </Link>
      </div>

      <div className="container ft-giant" ref={ref} aria-hidden="true">
        {giant.map((c, i) => <span key={i} style={{ ['--i' as string]: i }}>{c === ' ' ? '\u00a0' : c}</span>)}
      </div>

      <div className="container ft-bottom">
        <p className="ft-markets">{markets.map(market=><span key={market}>{market}</span>)}</p>
        <div className="ft-legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/terms">Disclaimer</Link>
          <span>© {new Date().getFullYear()} Veda Group</span>
        </div>
      </div>
    </footer>
  );
}
