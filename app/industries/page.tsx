import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro } from '@/components/inner-page';
import { IndustryGallery } from '@/components/industry-gallery';
import s from '@/components/inner-pages.module.css';

const description='International business development for agriculture, manufacturing, trade, property, education, technology and professional services across global markets.';
export const metadata=pageMetadata('/industries','Industries',description,true);

export default function Industries(){
  return <InnerPage path="/industries" name="Industries" description={description}>
    <PageIntro name="Industries" title="Sector knowledge. Wider possibilities.">We bring market understanding and commercial relationships to the industries we serve. Select your sector to see where we can help.</PageIntro>
    <IndustryGallery/>
    <div className={`container ${s.galleryNote}`}><p>Support shaped around your organisation, with a scope agreed together.</p><div className={s.countryNames} aria-label="Our focus markets"><span>United Kingdom</span><span>United Arab Emirates</span><span>India</span></div></div>
  </InnerPage>;
}
