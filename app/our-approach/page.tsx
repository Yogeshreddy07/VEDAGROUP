import { pageMetadata } from '@/lib/seo';
import { InnerPage, PageIntro } from '@/components/inner-page';
import { ApproachStudio } from '@/components/approach-studio';
import { ApproachExtras } from '@/components/page-extras';

const description='Explore how a Veda Group engagement develops, from understanding your objectives to planning, introductions and coordinated progress.';
export const metadata=pageMetadata('/our-approach','Our Approach',description,true);

export default function Approach(){
  return <InnerPage path="/our-approach" name="Our Approach" description={description}>
    <PageIntro name="Our approach" title="Good progress starts with understanding.">A clear direction, the right conversations and care in the follow through. Explore how an engagement takes shape.</PageIntro>
    <ApproachStudio/>
    <ApproachExtras/>
  </InnerPage>;
}
