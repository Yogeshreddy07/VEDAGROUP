import Image from '@/components/resilient-image';
import { MobileStories, type MobileStory } from '@/components/mobile-stories';
import s from './inner-pages.module.css';
import m from './mobile-stories.module.css';

const stories:MobileStory[]=[
 {id:'curiosity',title:'Stay curious.',image:'/images/editorial/understanding-conversation.webp',alt:'An adviser listening carefully to a different perspective',description:'Listen closely. Make room for a different perspective.'},
 {id:'trust',title:'Earn trust.',image:'/images/editorial/careers-team.webp',alt:'Colleagues exchanging ideas around a meeting table',description:'Be clear, considerate and dependable in every relationship.'},
 {id:'action',title:'See it through.',image:'/images/editorial/collaborative-planning.webp',alt:'Colleagues working through agreed next steps together',description:'Take responsibility for the next step and keep people informed.'},
];

export function CareerCulture(){return <>
 <div className={m.desktopOnly}><section className={`container ${s.people} ${s.opening}`} aria-labelledby="people-title">
  <div className={s.peoplePhoto}><Image src="/images/editorial/careers-team.webp" alt="Colleagues sharing ideas around a table in a bright meeting space" fill preload sizes="(max-width:700px) 1px, 60vw"/></div>
  <div className={s.peopleWords}><h2 id="people-title">How we work together.</h2>{stories.map(item=><div className={s.principle} key={item.id}><h3>{item.title}</h3><p>{item.description}</p></div>)}</div>
 </section></div>
 <section className={`${m.mobileOnly} ${m.cultureSection}`} aria-labelledby="mobile-culture-title" data-mobile-reveal><div className={m.heading}><h2 id="mobile-culture-title">How we work together.</h2></div><MobileStories items={stories} label="Working at Veda" hashPrefix="culture-"/></section>
 </>}
