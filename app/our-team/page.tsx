import type { CSSProperties } from 'react';
import localFont from 'next/font/local';
import Image from '@/components/resilient-image';
import { StructuredData } from '@/components/structured-data';
import { TeamMotion, ProfileMore } from '@/components/team-experience';
import { pageMetadata, pageSchema, siteUrl } from '@/lib/seo';
import { advisors, founder, team, type TeamMember } from '@/lib/team';
import styles from './team.module.css';

const openSans = localFont({
  src: [
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-team', display: 'swap', adjustFontFallback: 'Arial',
});

const description = 'Meet the Veda Group team: our Founder and senior advisors across the UK and India, with experience in international trade, education, logistics, technology and healthcare.';
export const metadata = pageMetadata('/our-team', 'Our Team', description);

const people = {
  '@context': 'https://schema.org',
  '@graph': team.map(m => ({ '@type': 'Person', '@id': `${siteUrl}/our-team#${m.slug}`, name: m.name, jobTitle: m.role, image: `${siteUrl}${m.image}`, worksFor: { '@id': `${siteUrl}/#organization` } })),
};

function Profile({ member, index }: { member: TeamMember; index: number }) {
  const [first, second, ...rest] = member.bio;
  return <article id={member.slug} className={styles.profile} data-flip={index % 2 === 1} aria-labelledby={`${member.slug}-name`}>
    <div className={styles.profilePhoto} data-team-reveal data-team-photo>
      <Image src={member.image} alt={`Portrait of ${member.name}`} fill sizes="(max-width:700px) 100vw, 40vw" style={{ objectPosition: member.focus }}/>
      <span className={styles.photoShade} aria-hidden="true"/>
    </div>
    <header className={styles.profileHead} data-team-reveal>
      <p className={styles.region}>{member.region}</p>
      <h3 id={`${member.slug}-name`}>{member.name}</h3>
      <p className={styles.role}>{member.role}</p>
    </header>
    <div className={styles.profileBody} data-team-reveal>
      <p className={styles.lead}>{first}</p>
      {second && <p className={styles.wideOnly}>{second}</p>}
      {(second || rest.length > 0) && <ProfileMore name={member.name}>
        {second && <p className={styles.narrowOnly}>{second}</p>}
        {rest.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
      </ProfileMore>}
    </div>
  </article>;
}

export default function OurTeam() {
  const [opening, ...founderRest] = founder.bio;
  return <div className={`${styles.team} ${openSans.variable}`} data-team-page>
    <TeamMotion/>
    <StructuredData data={pageSchema('/our-team', 'Our Team', description, 'AboutPage')}/>
    <StructuredData data={people}/>

    <section className={styles.hero} data-header-overlay aria-labelledby="team-title">
      <div className={`container ${styles.heroContent}`}>
        <p className={styles.pageName}>Our Team</p>
        <div className={styles.heroHeading}>
          <h1 id="team-title"><span className={styles.line}><span>Experience that opens doors</span></span>{' '}<span className={styles.line}><span>across borders.</span></span></h1>
          <p className={styles.heroCopy}>A founder-led team of senior advisors in the United Kingdom and India, bringing decades of experience in trade, education, logistics, technology and healthcare.</p>
        </div>
      </div>
      <nav className={`container ${styles.rail}`} aria-label="Team members" data-team-rail>
        <ul>{team.map(m => <li key={m.slug}>
          <a href={`#${m.slug}`} className={styles.railItem}>
            <span className={styles.railPhoto} style={{ '--zoom': m.zoom ?? 1 } as CSSProperties}><Image src={m.image} alt="" fill preload sizes="(max-width:700px) 42vw, 14vw" style={{ objectPosition: m.focus, transformOrigin: m.focus }}/></span>
            <span className={styles.railName}>{m.short}</span>
            <span className={styles.railRole}>{m === founder ? 'Founder & Director' : m.region}</span>
          </a>
        </li>)}</ul>
      </nav>
    </section>

    <section id={founder.slug} className={styles.founder} aria-labelledby="founder-name">
      <div className={`container ${styles.founderLayout}`}>
        <div className={styles.founderPhoto} data-team-reveal data-team-photo>
          <Image src={founder.image} alt={`Portrait of ${founder.name}`} fill sizes="(max-width:700px) 100vw, 40vw" style={{ objectPosition: founder.focus }}/>
        </div>
        <div className={styles.founderText} data-team-reveal>
          <p className={styles.sectionLabel}>Founder</p>
          <h2 id="founder-name">{founder.name}</h2>
          <p className={styles.role}>{founder.role}, {founder.region}</p>
          <p className={styles.founderLead}>{opening}</p>
          <p className={styles.wideOnly}>{founderRest[0]}</p>
          <ProfileMore name={founder.name}>
            <p className={styles.narrowOnly}>{founderRest[0]}</p>
            {founderRest.slice(1).map(p => <p key={p.slice(0, 24)}>{p}</p>)}
          </ProfileMore>
          <a className={styles.profileLink} href="https://www.linkedin.com/in/harish-j-567a15224/" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.35-1.53 2.78-1.53 2.98 0 3.53 1.96 3.53 4.51v5.27Z"/></svg>
            View LinkedIn profile<span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>

    <section className={styles.advisors} aria-labelledby="advisors-title">
      <div className={`container ${styles.advisorsHeading}`} data-team-reveal>
        <h2 id="advisors-title">Senior advisors and{' '}<br/>regional representation.</h2>
        <p>Established networks and sector knowledge across the UK and India, brought together to support every engagement.</p>
      </div>
      <div className="container">
        {advisors.map((m, i) => <Profile key={m.slug} member={m} index={i}/>)}
      </div>
    </section>
  </div>;
}
