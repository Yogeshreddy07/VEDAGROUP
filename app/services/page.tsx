import Link from 'next/link';
import Image from '@/components/resilient-image';
import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro } from '@/components/inner-page';
import { services } from '@/lib/content';
import { serviceCollectionImages } from '@/lib/imagery';
import { serviceExperience } from '@/lib/service-experience';
import s from './services.module.css';

const description='Explore Veda Group’s four core services: international market entry, market representation, strategic partnerships, and growth and corporate advisory.';
export const metadata=pageMetadata('/services','International Business Development Services',description,true);

export default function Services(){
 return <InnerPage path="/services" name="Services" description={description}>
  <PageIntro name="Services" title="A practical route to international growth.">From assessing a market to developing commercial relationships, choose the support that fits your next step.</PageIntro>
  <section className={`container ${s.collection}`} aria-label="Our services">
   {[[0,2],[1,3]].map((column,columnIndex)=><div className={s.column} key={columnIndex}>
    {column.map(index=>{
     const service=services[index];
     return <Link key={service.slug} className={s.serviceLink} href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>
      <div className={s.collectionPhoto}><Image {...serviceCollectionImages[service.slug]} alt="" fill preload={index<2} sizes="(max-width:700px) 100vw, 50vw"/></div>
      <h2>{serviceExperience[service.slug].title}</h2><p>{service.summary}</p><span className={s.viewLink}>View service</span>
     </Link>;
    })}
   </div>)}
  </section>
  <section className={`container ${s.overviewClosing}`} aria-labelledby="choosing-heading"><h2 id="choosing-heading">Not sure where to begin?</h2><div><p>Tell us about your organisation and the market you have in mind. We can discuss fit and a practical scope, for a defined project or ongoing support.</p><Link className={s.textLink} href="/contact">Talk to Veda Group</Link><p className={s.scopeNote}>Service scope and availability depend on suitability, capacity and individual agreement. Where specialist advice is required, we may coordinate with appropriately qualified professionals.</p></div></section>
 </InnerPage>;
}
