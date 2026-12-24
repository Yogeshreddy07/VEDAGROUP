import Link from 'next/link';
import Image from '@/components/resilient-image';
import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro, Arrow } from '@/components/inner-page';
import { EventFormats } from '@/components/event-formats';
import { MobileSectionMotion } from '@/components/mobile-section-motion';
import s from '@/components/inner-pages.module.css';

const description='Veda Group events bring people together around international business. Explore our planned formats and enquire about the developing programme.';
export const metadata=pageMetadata('/events','Events',description,false);

export default function Events(){
  return <InnerPage path="/events" name="Events" description={description}>
    <MobileSectionMotion/>
    <PageIntro name="Events" title="Conversations, with purpose.">Meet people with a shared interest in international business. Exchange ideas, explore a market and make a relevant connection.</PageIntro>
    <section className={`container ${s.eventFeature} ${s.opening}`} aria-labelledby="calendar-title" data-mobile-reveal>
      <div className={s.eventPhoto} data-mobile-photo><Image src="/images/editorial/events-networking.webp" alt="Business delegates exchanging ideas at a professional reception" fill preload sizes="(max-width:700px) 100vw, 60vw"/></div>
      <div className={s.eventStatus}><h2 id="calendar-title">The programme<br/>is taking shape.</h2><p>No events are scheduled yet. We will share dates and locations here as they are confirmed.</p><Link className={s.textLink} href="/contact">Enquire about events<Arrow/></Link></div>
    </section>
    <EventFormats/>
  </InnerPage>;
}
