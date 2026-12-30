import localFont from 'next/font/local';
import { pageMetadata, pageSchema } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { AudienceExplorer } from '@/components/audience-explorer';
import { AudienceExtras } from '@/components/page-extras';
import styles from './audiences.module.css';

const openSans = localFont({
  src: [
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/open-sans/files/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-audience', display: 'swap', adjustFontFallback: 'Arial',
});
const description = 'Veda Group supports businesses, exporters, manufacturers, technology companies and institutions exploring international markets and commercial partnerships.';
export const metadata = pageMetadata('/who-we-help', 'Who We Help', description, true);

export default function Audiences() {
  return <div className={`${styles.page} ${openSans.variable}`}>
    <StructuredData data={pageSchema('/who-we-help', 'Who We Help', description)}/>
    <section className={styles.hero} aria-labelledby="audience-title">
      <div className="container">
        <p className={styles.pageName}>Who we help</p>
        <div className={styles.heroLayout}>
          <h1 id="audience-title">For organisations<br/>looking beyond borders.</h1>
          <p className={styles.heroLead}>From an established exporter to a university exploring a new partnership, the starting point is your organisation and its goals.</p>
        </div>
      </div>
    </section>
    <div className={styles.audienceSection}><AudienceExplorer/></div>
    <AudienceExtras/>
  </div>;
}
