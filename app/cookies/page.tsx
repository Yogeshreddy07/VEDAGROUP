import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/shared';

export const metadata=pageMetadata('/cookies', 'Cookie Notice', 'Cookies and similar technologies on the Veda Group website.');
export default function Cookies(){return <>
  <PageHero label="Cookies" title="Cookie notice" description="Information about cookies and similar technologies on this website."/>
  <section className="section"><div className="container legal">
    <p><strong>Last updated: 30 December 2026</strong></p>
    <h2>Website technologies</h2>
    <p>The website application does not set analytics, advertising or preference cookies. It does not include third-party analytics scripts or embedded media players. Fonts, photographs and background video are served locally.</p>
    <h2>Enquiry protection</h2>
    <p>Our enquiry service limits repeated submissions using a temporary server-side counter linked to a hashed network identifier. This is not stored as a cookie on your device. The counter expires after ten minutes. See our <Link href="/privacy">privacy policy</Link> for more information about enquiry processing.</p>
    <h2>Your browser settings</h2>
    <p>There are no optional cookies to enable or disable in the application. You can also use your browser settings to review, block or delete cookies. Hosting and security infrastructure may process technical request information to deliver and protect the website.</p>
    <h2>Changes and questions</h2>
    <p>If optional tracking or third-party embeds are introduced, this notice and any required preference controls must be updated before those technologies are enabled. For questions, use our <Link href="/contact">contact form</Link> and mark your message “Privacy request”.</p>
  </div></section>
</>}
