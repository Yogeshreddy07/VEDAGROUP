import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { pageMetadata } from '@/lib/seo';
import { serviceImages } from '@/lib/imagery';
import { services, serviceSeo } from '@/lib/content';
import { serviceExperience } from '@/lib/service-experience';
import { InnerPage } from '@/components/inner-page';
import s from '../services.module.css';

export function generateStaticParams(){return services.map(service=>({slug:service.slug}));}

export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const service=services.find(item=>item.slug===slug);
 if(!service)notFound();
 return pageMetadata(`/services/${service.slug}`,service.title,serviceSeo[service.slug].description);
}

export default async function Service({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const service=services.find(item=>item.slug===slug);
 if(!service)notFound();
 const experience=serviceExperience[service.slug];

 return <InnerPage path={`/services/${service.slug}`} name={service.title} description={service.intro}>
  <header className={`container ${s.hero}`}>
   <div className={s.heroCopy}><Link href="/services" className={s.backLink}>All services</Link><h1>{experience.title}</h1><p>{service.intro}</p></div>
   <div className={s.heroPhoto}><Image {...serviceImages[service.slug]} fill preload sizes="(max-width:700px) 100vw, 48vw"/></div>
  </header>

  <section className={`container ${s.scope}`} aria-label="Service scope and suitability">
   <aside className={s.situations}><h2>When this helps.</h2><ul>{service.situations.map(item=><li key={item}>{item}</li>)}</ul></aside>
   <div className={s.capabilities}><h2>What we can work on.</h2>
    {experience.groups.map((group,index)=><details className={s.capability} key={group.title} name="service-capabilities" open={index===0}>
     <summary><h3>{group.title}</h3><span className={s.disclosureLabel} aria-hidden="true"/></summary>
     <div className={s.capabilityBody}><ul>{group.items.map(item=><li key={service.support[item]}>{service.support[item]}</li>)}</ul></div>
    </details>)}
    {service.note&&<aside className={s.boundary}><h3>Specialist advice</h3><p>{service.note}</p></aside>}
   </div>
  </section>

  <div className="container">
   <section className={s.enquiry} aria-labelledby="service-enquiry-heading"><h2 id="service-enquiry-heading">{experience.question}</h2><div><p>Tell us about your organisation and what you want to achieve. We will discuss fit, relevant constraints and a practical scope before agreeing next steps.</p><Link className={s.enquiryLink} href={`/contact?service=${service.slug}`}>{experience.enquiryLabel}</Link></div></section>
   <p className={s.scopeNote}>Scope is agreed individually. Availability depends on suitability and capacity. Specialist legal, tax, financial and other regulated advice is provided by appropriately qualified professionals where required. <Link href="/our-approach">See how we work.</Link></p>
  </div>

  <section className={`container ${s.related}`} aria-labelledby="related-heading"><h2 id="related-heading">You may also need.</h2><div className={s.relatedGrid}>
   {serviceSeo[service.slug].related.map(relatedSlug=>{
    const related=services.find(item=>item.slug===relatedSlug)!;
    return <Link className={s.relatedLink} key={related.slug} href={`/services/${related.slug}`}>
     <div className={s.relatedPhoto}><Image {...serviceImages[related.slug]} alt="" fill sizes="(max-width:700px) 115px, 175px"/></div><div><h3>{serviceExperience[related.slug].title}</h3><p>{related.summary}</p></div>
    </Link>;
   })}
  </div></section>
 </InnerPage>;
}
