import { preload } from 'react-dom';
import Link from 'next/link';
import { HeroVideo } from '@/components/hero-video';
import { RedirectToast } from '@/components/redirect-toast';

const routes: [string, string, string][] = [
  ['Services', 'How we support international growth', '/services'],
  ['Who We Help', 'Find your starting point', '/who-we-help'],
  ['Our Approach', 'From conversation to a clear way forward', '/our-approach'],
  ['Contact Us', 'Discuss an opportunity', '/contact'],
];

export default function NotFound() {
  preload('/videos/tower-bridge-poster-1080.jpg', { as: 'image', fetchPriority: 'high' });
  return (
    <section className="nf" data-header-overlay>
      <HeroVideo/>
      <div className="nf-veil" aria-hidden="true" />
      <span className="nf-code" aria-hidden="true">404</span>
      <div className="container nf-inner">
        <div className="nf-copy">
          <p className="eyebrow">PAGE NOT FOUND</p>
          <h1>This route doesn’t lead anywhere.<br /><span>Let’s find your next step.</span></h1>
          <p className="nf-lead">The page you are looking for may have moved or no longer exists. Here are a few good places to continue.</p>
          <div className="nf-actions">
            <Link className="button light" href="/">Return to home <span>→</span></Link>
            <Link className="text-link nf-link" href="/contact">Talk to our team <span>→</span></Link>
          </div>
        </div>
        <nav className="nf-routes" aria-label="Popular pages">
          {routes.map(([title, text, href]) => (
            <Link key={href} href={href} className="nf-route">
              <span className="nf-route-title">{title}</span>
              <span className="nf-route-text">{text}</span>
              <span className="nf-route-arrow" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
      <RedirectToast seconds={10} />
    </section>
  );
}
