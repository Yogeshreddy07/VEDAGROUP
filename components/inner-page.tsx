import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { StructuredData } from '@/components/structured-data';
import { pageSchema } from '@/lib/seo';
import { InnerPageMotion } from '@/components/inner-page-motion';
import s from './inner-pages.module.css';

const openSans = localFont({
  src: [
    { path: '../node_modules/@fontsource/open-sans/files/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../node_modules/@fontsource/open-sans/files/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../node_modules/@fontsource/open-sans/files/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inner', display: 'swap', adjustFontFallback: 'Arial',
});

export function InnerPage({path,name,description,children}:{path:string;name:string;description:string;children:ReactNode}) {
  return <div className={`${s.page} ${openSans.variable}`} data-inner-page>
    <InnerPageMotion/>
    <StructuredData data={pageSchema(path,name,description)}/>
    {children}
  </div>;
}

export function PageIntro({name,title,children}:{name:string;title:string;children:ReactNode}) {
  return <header className={`container ${s.intro}`}>
    <p className={s.pageName}>{name}</p>
    <div className={s.introLayout}><h1>{title}</h1><p className={s.introCopy}>{children}</p></div>
  </header>;
}

export function Arrow(){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5"/></svg>}
