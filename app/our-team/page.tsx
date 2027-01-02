import type { CSSProperties } from 'react';
import localFont from 'next/font/local';
import Image from '@/components/resilient-image';
import { StructuredData } from '@/components/structured-data';
import { TeamMotion, ProfileMore } from '@/components/team-experience';
import { pageMetadata, pageSchema, siteUrl } from '@/lib/seo';
import { team, type TeamMember } from '@/lib/team';
import styles from './team.module.css';

const openSans = localFont({
  src: [
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-team', display: 'swap', adjustFontFallback: 'Arial',
});

const description = 'Meet the Veda Group team: senior advisors and regional representation across the UK and India, with experience in international trade, education, logistics, technology and healthcare.';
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

function railItems() {
  return team.map(m => {
    const [title, focus] = m.role.split(' – ');
    return <li key={m.slug}>
      <a href={`#${m.slug}`} className={styles.railItem} draggable={false}>
        <span className={styles.railPhoto} style={{ '--zoom': m.zoom ?? 1 } as CSSProperties}>
          <Image src={m.image} alt="" fill preload sizes="(max-width:700px) 48vw, 16vw" draggable={false} style={{ objectPosition: m.focus, transformOrigin: m.focus }}/>
        </span>
        <span className={styles.railRegion}>{m.region}</span>
        <span className={styles.railName}>{m.short}</span>
        <span className={styles.railTitle}>{title}</span>
        <span className={styles.railFocus}>{focus}</span>
      </a>
    </li>;
  });
}

export default function OurTeam() {
  return <div className={`${styles.team} ${openSans.variable}`} data-team-page>
    <TeamMotion/>
    <StructuredData data={pageSchema('/our-team', 'Our Team', description, 'AboutPage')}/>
    <StructuredData data={people}/>

    <section className={styles.hero} data-header-overlay aria-labelledby="team-title">
      <div className={`container ${styles.heroContent}`}>
        <p className={styles.pageName}>Our Team</p>
        <div className={styles.heroHeading}>
          <h1 id="team-title"><span className={styles.line}><span>Experience that opens doors</span></span>{' '}<span className={styles.line}><span>across borders.</span></span></h1>
          <p className={styles.heroCopy}>Senior advisors in the United Kingdom and India, bringing decades of experience in trade, education, logistics, technology and healthcare.</p>
        </div>
      </div>
      <nav className={`container ${styles.rail}`} aria-label="Team members" data-team-rail>
        <div className={styles.railViewport} data-rail-viewport>
          <div className={styles.railTrack} data-rail-track>
            <ul>{railItems()}</ul>
            {/* Second pass of the same portraits so the rolling rail loops without a seam; hidden from assistive tech and focus */}
            <ul className={styles.railClone} aria-hidden="true" inert>{railItems()}</ul>
          </div>
        </div>
      </nav>
    </section>

    <section className={styles.advisors} aria-labelledby="advisors-title">
      <div className={`container ${styles.advisorsHeading}`} data-team-reveal>
        <h2 id="advisors-title">Senior advisors and{' '}<br/>regional representation.</h2>
        <p>Established networks and sector knowledge across the UK and India, brought together to support every engagement.</p>
      </div>
      <div className="container">
        {team.map((m, i) => <Profile key={m.slug} member={m} index={i}/>)}
      </div>
    </section>
  </div>;
}
