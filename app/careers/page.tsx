import Link from 'next/link';
import { CareerCulture } from '@/components/career-culture';
import { MobileSectionMotion } from '@/components/mobile-section-motion';
import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro, Arrow } from '@/components/inner-page';
import s from '@/components/inner-pages.module.css';

const description='Explore working with Veda Group. We value curiosity, thoughtful relationships and dependable action. View the current career opportunity status.';
export const metadata=pageMetadata('/careers','Careers',description,false);

export default function Careers(){
  return <InnerPage path="/careers" name="Careers" description={description}>
    <MobileSectionMotion/>
    <PageIntro name="Careers" title="Bring a different perspective.">Curious about people, business and the world? We are building a team that values thoughtful relationships and practical action.</PageIntro>
    <CareerCulture/>
    <section className={`container ${s.opportunities}`} aria-labelledby="opportunities-title" data-mobile-reveal>
      <div><p className={s.pageName}>Opportunities</p><h2 id="opportunities-title">A place for your ambition.</h2><p>As we grow, we expect to share roles in business development, client relationships and coordination.</p><Link className={s.textLink} href="/our-approach">Get to know our approach<Arrow/></Link></div>
      <div><p>There are no open positions at the moment. Future roles will be published here.</p><p>You can still introduce yourself. Tell us about your experience and the contribution you would like to make.</p><Link className={s.solidLink} href="/contact">Introduce yourself<Arrow/></Link><small>Mention your career interest in the contact form.</small></div>
    </section>
  </InnerPage>;
}
