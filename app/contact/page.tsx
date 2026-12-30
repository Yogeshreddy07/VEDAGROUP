import Image from '@/components/resilient-image';
import { pageMetadata } from '@/lib/seo';
import { getEnquiryMode } from '@/lib/enquiry-config';
import { InnerPage, PageIntro } from '@/components/inner-page';
import { EnquiryForm } from '@/components/enquiry-form';
import s from './contact.module.css';

export const dynamic='force-dynamic';
const description='Contact Veda Group to discuss international market entry, commercial partnerships and your next business opportunity.';
export const metadata=pageMetadata('/contact','Contact Us',description,true);

export default async function Contact({searchParams}:{searchParams:Promise<{service?:string}>}){
  const {service}=await searchParams;
  return <InnerPage path="/contact" name="Contact Us" description={description}>
    <PageIntro name="Contact us" title="Let’s talk about your next market.">Tell us what you have in mind. We will explore where our experience and relationships could help.</PageIntro>
    <div className={`container ${s.layout}`}>
      <div className={s.formShell}><EnquiryForm local={getEnquiryMode()==='local'} selected={service||''}/></div>
      <aside className={s.context} aria-labelledby="conversation-title">
        <div className={s.photo}><Image src="/images/editorial/contact-conversation.webp" alt="Illustrative meeting area with armchairs and a notebook beside a window" fill preload sizes="(max-width:520px) 100vw, (max-width:850px) 50vw, 35vw"/></div>
        <div className={s.contextCopy}><h2 id="conversation-title">A useful first conversation.</h2><p>We review your enquiry, discuss whether there is a suitable fit and agree a practical next step.</p><ul className={s.markets} aria-label="Our focus markets"><li>United Kingdom</li><li>United Arab Emirates</li><li>India</li></ul></div>
      </aside>
    </div>
  </InnerPage>;
}
