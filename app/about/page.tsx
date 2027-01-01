import Link from 'next/link';
import Image from '@/components/resilient-image';
import { StructuredData } from '@/components/structured-data';
import { pageMetadata, pageSchema } from '@/lib/seo';
import styles from './about.module.css';
import { AboutMotion, PurposePanel, MarketExplorer } from '@/components/about-experience';
import { ProfileMore } from '@/components/team-experience';
import localFont from 'next/font/local';

const openSans = localFont({
  src: [
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-about', display: 'swap', adjustFontFallback: 'Arial',
});

const description = 'Meet Veda Group, an international business development firm connecting businesses and institutions across the United Kingdom, the UAE and India.';
export const metadata = pageMetadata('/about', 'About Us', description);

export default function About() {
  return <div className={`${styles.about} ${openSans.variable}`} data-about-page>
    <AboutMotion/>
    <StructuredData data={pageSchema('/about', 'About Us', description, 'AboutPage')}/>

    <section className={styles.hero} data-about-hero aria-labelledby="about-title">
      <div className={`container ${styles.heroContent}`}>
        <p className={styles.pageName}>About Veda Group</p>
        <div className={styles.heroHeading}>
          <h1 id="about-title">International business.<br/>Built on relationships.</h1>
          <div>
            <p className={styles.heroDescription}>We help businesses and institutions explore new markets and build the relationships to move forward.</p>
            <a href="#perspective" className={styles.heroLink}>Explore our perspective <span aria-hidden="true">&#8595;</span></a>
          </div>
        </div>
      </div>
      <div className={styles.heroPhoto}>
        <Image src="/images/london.jpg" alt="The River Thames, Tower Bridge and London's commercial skyline" fill preload sizes="100vw"/>
      </div>
    </section>

    <MarketExplorer/>

    <section className={`container ${styles.introduction}`}  aria-labelledby="company-title">
      <div className={styles.company}>
        <h2 id="company-title">A considered approach<br/>to international growth.</h2>
        <p className={styles.introLead}>Veda Group brings market research, local representation and partnership development together.</p>
        <p>We start by understanding your objectives and the market you want to enter. Then we identify relevant connections, agree a practical scope and coordinate the next steps.</p>
        <Link className={styles.textLink} href="/services">Explore our services</Link>
      </div>
      <PurposePanel/>
    </section>

    <section id="leadership" className={styles.leadership} aria-labelledby="leadership-title">
      <div className={`container ${styles.leadershipLayout}`}>
        <div className={styles.portrait}>
          <Image src="/images/harish-j.jpg" alt="Harish J, Founder & Director at Veda Group" fill sizes="(max-width:700px) 100vw, 36vw"/>
        </div>
        <div className={styles.biography}>
          <p className={styles.leadershipLabel}>Our leadership</p>
          <h2 id="leadership-title">Harish J</h2>
          <p className={styles.role}>Founder & Director, Veda Group</p>
          <p className={styles.bioLead}>Harish J is the Founder of Veda Group, bringing together an international outlook, business development experience, institutional engagement and a strong commitment to building meaningful relationships across borders. With professional exposure across the United Kingdom, India and Dubai, his vision is centred on developing Veda Group as an international platform for consultancy, strategic partnerships, business development and cross-border opportunities.</p>
          <p className={styles.wideOnly}>With approximately five years of experience in the education sector across India and the UK, Harish has developed a strong foundation in institutional outreach, stakeholder engagement, admissions and relationship management. His professional journey has been complemented by active involvement in public affairs, community leadership and international engagement, with a particular interest in connecting institutions, organisations, businesses and people to create opportunities for mutual growth.</p>
          <ProfileMore name="Harish J">
            <p className={styles.narrowOnly}>With approximately five years of experience in the education sector across India and the UK, Harish has developed a strong foundation in institutional outreach, stakeholder engagement, admissions and relationship management. His professional journey has been complemented by active involvement in public affairs, community leadership and international engagement, with a particular interest in connecting institutions, organisations, businesses and people to create opportunities for mutual growth.</p>
            <p>His leadership journey began with a longstanding commitment to representation and community service. During his school years, he held student leadership responsibilities through the National Cadet Corps (NCC), serving as Vice-Captain and School Pupil Leader. Continuing this commitment in the UK, he served as a Global Ambassador and founded the Leeds Welfare Club Society before being elected Welfare Officer at Leeds Beckett Students’ Union, representing a student community of more than 25,000. These experiences strengthened his understanding of public representation, institutional engagement, advocacy and inclusive leadership.</p>
            <p>Having pursued MBA studies in the United Kingdom, Harish brings an international perspective shaped by academic development, professional experience and cross-cultural engagement. His interests extend to public affairs, institutional and government-related engagement, international business relationships, social development and initiatives that create a positive impact within communities.</p>
            <p>As Founder of Veda Group, Harish is focused on developing an international professional network and bringing together experienced individuals, institutions and business partners across diverse sectors. His vision is to facilitate meaningful collaborations, support cross-border business opportunities and develop consultancy and partnership initiatives that connect capabilities with real-world needs.</p>
            <p>Driven by an ambition to contribute beyond conventional business development, Harish believes that sustainable progress comes through collaboration, opportunity creation and social responsibility. His long-term vision is to build Veda Group into a trusted international organisation that combines professional expertise, strategic relationships and a commitment to wider societal development.</p>
          </ProfileMore>
          <div className={styles.bioActions}>
            <Link className={styles.bioPrimary} href="/our-team">Meet the full team <span aria-hidden="true">&#8594;</span></Link>
            <a className={styles.bioSecondary} href="https://www.linkedin.com/in/harish-j-567a15224/" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.35-1.53 2.78-1.53 2.98 0 3.53 1.96 3.53 4.51v5.27Z"/></svg><span className={styles.bioSecondaryLabel}>LinkedIn</span><span className={styles.srOnly}> profile of Harish J (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>

  </div>;
}
