import { preload } from 'react-dom';
import { pageMetadata, pageSchema, siteDescription } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { editorialImages } from '@/lib/imagery';
import Link from 'next/link';
import Image from '@/components/resilient-image';
import { ServiceList, EditorialImage } from '@/components/shared';
import { faqs } from '@/lib/content';
import { AudienceShowcase } from '@/components/audience-showcase';
import { FAQ } from '@/components/faq';
import { ApproachJourney } from '@/components/approach-journey';
import { ClientLogos } from '@/components/client-logos';
import { HeroVideo } from '@/components/hero-video';
export const metadata=pageMetadata('/', 'Veda Group', siteDescription);
export default function Home(){preload('/videos/tower-bridge-poster-1080.jpg',{as:'image',fetchPriority:'high'});return <><StructuredData data={pageSchema('/', 'Veda Group | International Business Development', siteDescription)}/><StructuredData data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}}/>
 <section className="hero hero-has-video"><HeroVideo/><div className="hero-overlay" aria-hidden="true"/><div className="container hero-grid"><div className="hero-copy"><h1>International<br className="m-br"/> Business<br/>Development,<br/><span>Built Around<br className="m-br"/> Opportunity.</span></h1><p className="lead">Veda Group helps businesses and institutions explore new markets, build meaningful commercial relationships and develop cross-border opportunities.</p><div className="hero-actions"><Link className="button light" href="/contact">Discuss an Opportunity <span>↗</span></Link><Link className="text-link" href="/services">Explore Our Services <span>→</span></Link></div></div></div></section>
 <section id="introduction" className="section intro"><div className="container split intro-editorial"><div><p className="eyebrow">VEDA GROUP<br/>INTERNATIONAL BUSINESS DEVELOPMENT</p><EditorialImage image={editorialImages.possibility} className="intro-image"/></div><div><h2>International growth starts<br/>with the right connections.</h2><p className="body-large">International growth takes more than identifying a market. It requires relevant relationships, local understanding and consistent follow-through.</p><p>We work with organisations to explore opportunities, develop partnerships and coordinate the next steps towards cross-border business development.</p></div></div></section>
 <ClientLogos/>
 <section className="section pale"><div className="container"><div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Support for your<br/>next chapter.</h2></div><div><p>From exploring a market to developing a partnership,<br className="desktop"/> our services centre on practical progress.</p><Link className="text-link" href="/services">View all services <span>↗</span></Link></div></div><ServiceList/></div></section>
 <AudienceShowcase/>
 <section className="approach-home"><ApproachJourney/></section>
 <section className="relationship"><div className="relationship-image"><Image src="/images/editorial/home-relationships.webp" alt="Illustrative riverside walkway through a contemporary business district" fill quality={75} sizes="(max-width:800px) 100vw, 50vw"/></div><div className="relationship-copy"><p className="eyebrow">RELATIONSHIPS MOVE BUSINESS FORWARD</p><h2>A wider perspective.<br/>A considered next step.</h2><p>Trust, clear communication and local understanding matter when business crosses borders.</p><p>We bring a relationship-led approach, with practical coordination to help move an initial discussion towards a defined next step.</p><Link className="text-link" href="/about">Get to know Veda Group <span>↗</span></Link></div></section>
 <section className="section about-strip pale"><div className="container split about-editorial"><div><p className="eyebrow">ABOUT VEDA GROUP</p><EditorialImage image={editorialImages.understanding} className="about-strip-image"/></div><div><h2>Business development.<br/>Built on understanding.</h2><p>Veda Group is an international business development firm focused on helping organisations explore markets, develop commercial relationships and pursue opportunities across borders.</p><Link className="text-link" href="/about">More about us <span>↗</span></Link></div></div></section> <section className="section faq-section" id="faqs"><div className="container"><FAQ/></div></section>
 </>}
