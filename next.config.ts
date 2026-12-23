import type { NextConfig } from 'next';
import { indexingEnabled } from './lib/seo';
import { serviceRedirects } from './lib/content';

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: { qualities: [75, 90], minimumCacheTTL: 2678400 },
  async redirects() {
    const retiredServices = Object.entries(serviceRedirects).map(([source, destination]) => ({ source, destination, permanent: true }));
    // Enable only after removing the host's current non-www -> www redirect.
    return process.env.SEO_CANONICAL_REDIRECT === 'true'
      ? [{ source: '/:path*', has: [{ type: 'host', value: 'www.vedagroup.uk' }], destination: 'https://vedagroup.uk/:path*', permanent: true }, ...retiredServices]
      : retiredServices;
  },
  async headers() {
    return [
      // Video files are versioned by name, so they can be cached for a year.
      { source: '/videos/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
      { source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ...(!indexingEnabled() ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
    ] }];
  },
};
export default config;
