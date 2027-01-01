'use client';

import { usePathname } from 'next/navigation';
import { CtaBand } from '@/components/cta-band';

// Keep the closing invitation in one place. Contact and unknown routes
// intentionally have no banner; legal/holding pages use a plain navy backdrop.
const backgrounds: Record<string, string | null> = {
  '/': '/images/editorial/global-perspective.webp',
  '/about': '/images/editorial/cta-about.webp',
  '/our-team': '/images/editorial/cta-team.webp',
  '/who-we-help': '/images/editorial/cta-audiences.webp',
  '/services': '/images/editorial/cta-services.webp',
  '/services/international-market-entry': '/images/editorial/cta-market-entry.webp',
  '/services/international-representation': '/images/editorial/cta-representation.webp',
  '/services/strategic-partnerships': '/images/editorial/cta-partnerships.webp',
  '/services/growth-corporate-advisory': '/images/editorial/cta-advisory.webp',
  '/industries': '/images/editorial/cta-industries.webp',
  '/our-approach': '/images/editorial/cta-approach.webp',
  '/careers': '/images/editorial/cta-careers.webp',
  '/events': '/images/editorial/cta-events.webp',
  '/privacy': null,
  '/cookies': null,
  '/terms': null,
  '/insights': null,
};

export function SiteConversation() {
  const pathname = usePathname();
  if (!pathname || !Object.prototype.hasOwnProperty.call(backgrounds, pathname)) return null;
  return <CtaBand key={pathname} image={backgrounds[pathname]}/>;
}
