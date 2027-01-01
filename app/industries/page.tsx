import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro } from '@/components/inner-page';
import { IndustryGallery } from '@/components/industry-gallery';
import { IndustryStories } from '@/components/industry-stories';

const description='International business development for agriculture, manufacturing, trade, property, education, healthcare, technology and professional services across global markets.';
export const metadata=pageMetadata('/industries','Industries',description,true);

export default function Industries(){
  return <InnerPage path="/industries" name="Industries" description={description}>
    <PageIntro name="Industries" title="Sector knowledge. Wider possibilities.">We bring market understanding and commercial relationships to the industries we serve. Select your sector to see where we can help.</PageIntro>
    <IndustryGallery/>
    <IndustryStories/>
  </InnerPage>;
}
