import { pageSchema } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import Image from '@/components/resilient-image';
import { serviceImages } from '@/lib/imagery';
import Link from 'next/link';
import { SiteFooter } from './site-footer';
import { CtaBand } from './cta-band';
import { SvcCarousel } from '@/components/svc-carousel';
import { services, stages } from '@/lib/content';
export function CTA(){return <CtaBand/>}
export function Footer(){return <SiteFooter/>}
export type EditorialAsset = {src:string;alt:string};
export function EditorialImage({image,className='',priority=false,sizes='(max-width: 800px) 100vw, 45vw'}:{image:EditorialAsset;className?:string;priority?:boolean;sizes?:string}){return <div className={`editorial-image ${className}`}><Image src={image.src} alt={image.alt} fill quality={75} sizes={sizes} preload={priority} fetchPriority={priority?'high':undefined}/></div>}
export function PageHero({label,title,description,image,path}:{label:string;title:string;description:string;image?:EditorialAsset;path?:string}){return <>{path&&<StructuredData data={pageSchema(path,label,description,path==='/about'?'AboutPage':path==='/contact'?'ContactPage':'WebPage')}/>}<section className={`page-hero${image?' page-hero-editorial':''}`}><div className="container"><div className={image?'page-hero-grid':undefined}><div><h1>{title}</h1><p className="lead">{description}</p></div>{image&&<EditorialImage image={image} priority className="page-hero-image"/>}</div></div></section></>}
export function ServiceGrid({images=false}:{images?:boolean}){return <div className={`service-grid${images?' service-grid-editorial':''}`}>{services.map(s=><Link href={'/services/'+s.slug} className="service-card" key={s.slug}>{images&&<EditorialImage image={serviceImages[s.slug]} className="service-card-image" sizes="(max-width:480px) 100vw, 50vw"/>}<h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">Explore service</span></Link>)}<Link href="/contact" className="service-card service-card-cta"><p className="eyebrow">NOT SURE WHERE TO START?</p><h3>Tell us about your objectives and we will suggest a practical first step.</h3><span className="card-link">Discuss an Opportunity</span></Link></div>}
export function Process({full=false}:{full?:boolean}){return <ol className={full?'process process-full':'process'}>{stages.map(([title,description],i)=><li key={title}><span className="process-number">0{i+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>}

export function ServiceList(){return <><SvcCarousel count={services.length}>{services.map(s=><Link href={'/services/'+s.slug} className="svc-panel" key={s.slug}><Image src={serviceImages[s.slug].src} alt="" fill quality={75} sizes="(max-width:800px) 100vw, (max-width:1100px) 50vw, 45vw"/><span className="svc-shade" aria-hidden="true"/><span className="svc-body"><h3>{s.title}</h3><span className="svc-more"><span className="svc-desc">{s.summary}</span><span className="svc-link">Explore service <span>→</span></span></span></span></Link>)}</SvcCarousel><Link href="/contact" className="service-cta-row"><div><p className="eyebrow">NOT SURE WHERE TO START?</p><h3>Tell us about your objectives and we will suggest a practical first step.</h3></div><span className="button light">Discuss an Opportunity <span>→</span></span></Link></>}
