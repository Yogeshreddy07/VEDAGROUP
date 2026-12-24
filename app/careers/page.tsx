import Link from 'next/link';
import Image from '@/components/resilient-image';
import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro, Arrow } from '@/components/inner-page';
import s from '@/components/inner-pages.module.css';

const description='Explore working with Veda Group. We value curiosity, thoughtful relationships and dependable action. View the current career opportunity status.';
export const metadata=pageMetadata('/careers','Careers',description,false);

export default function Careers(){
  return <InnerPage path="/careers" name="Careers" description={description}>
    <PageIntro name="Careers" title="Bring a different perspective.">Curious about people, business and the world? We are building a team that values thoughtful relationships and practical action.</PageIntro>
    <section className={`container ${s.people} ${s.opening}`} aria-labelledby="people-title">
      <div className={s.peoplePhoto}><Image src="/images/editorial/careers-team.webp" alt="Colleagues sharing ideas around a table in a bright meeting space" fill preload sizes="(max-width:700px) 100vw, 60vw"/></div>
      <div className={s.peopleWords}><h2 id="people-title">How we work together.</h2>
        <div className={s.principle}><h3>Stay curious.</h3><p>Listen closely. Make room for a different perspective.</p></div>
        <div className={s.principle}><h3>Earn trust.</h3><p>Be clear, considerate and dependable in every relationship.</p></div>
        <div className={s.principle}><h3>See it through.</h3><p>Take responsibility for the next step and keep people informed.</p></div>
      </div>
    </section>
    <section className={`container ${s.opportunities}`} aria-labelledby="opportunities-title">
      <div><p className={s.pageName}>Opportunities</p><h2 id="opportunities-title">A place for your ambition.</h2><p>As we grow, we expect to share roles in business development, client relationships and coordination.</p><Link className={s.textLink} href="/our-approach">Get to know our approach<Arrow/></Link></div>
      <div><p>There are no open positions at the moment. Future roles will be published here.</p><p>You can still introduce yourself. Tell us about your experience and the contribution you would like to make.</p><Link className={s.solidLink} href="/contact">Introduce yourself<Arrow/></Link><small>Mention your career interest in the contact form.</small></div>
    </section>
  </InnerPage>;
}
