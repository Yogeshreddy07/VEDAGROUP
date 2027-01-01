// Team profiles, in the order set in "Team images/Team content.md": the Founder first, then advisors 1–5, then the regional representative.
export type TeamMember = {
  slug: string;
  name: string;
  /** Short name used in the portrait rail. */
  short: string;
  role: string;
  region: string;
  image: string;
  /** CSS object-position that keeps the face in frame for portrait crops. */
  focus: string;
  /** Extra magnification for the small hero-rail thumbnail, for full-length photographs. */
  zoom?: number;
  bio: string[];
};

export const founder: TeamMember = {
  slug: 'harish-j',
  name: 'Harish J',
  short: 'Harish J',
  role: 'Founder & Director',
  region: 'Veda Group',
  image: '/images/team/harish-j.webp',
  focus: '50% 25%',
  bio: [
    'Harish J is the Founder of Veda Group, bringing together an international outlook, business development experience, institutional engagement and a strong commitment to building meaningful relationships across borders. With professional exposure across the United Kingdom, India and Dubai, his vision is centred on developing Veda Group as an international platform for consultancy, strategic partnerships, business development and cross-border opportunities.',
    'With approximately five years of experience in the education sector across India and the UK, Harish has developed a strong foundation in institutional outreach, stakeholder engagement, admissions and relationship management. His professional journey has been complemented by active involvement in public affairs, community leadership and international engagement, with a particular interest in connecting institutions, organisations, businesses and people to create opportunities for mutual growth.',
    'His leadership journey began with a longstanding commitment to representation and community service. During his school years, he held student leadership responsibilities through the National Cadet Corps (NCC), serving as Vice-Captain and School Pupil Leader. Continuing this commitment in the UK, he served as a Global Ambassador and founded the Leeds Welfare Club Society before being elected Welfare Officer at Leeds Beckett Students’ Union, representing a student community of more than 25,000. These experiences strengthened his understanding of public representation, institutional engagement, advocacy and inclusive leadership.',
    'Having pursued MBA studies in the United Kingdom, Harish brings an international perspective shaped by academic development, professional experience and cross-cultural engagement. His interests extend to public affairs, institutional and government-related engagement, international business relationships, social development and initiatives that create a positive impact within communities.',
    'As Founder of Veda Group, Harish is focused on developing an international professional network and bringing together experienced individuals, institutions and business partners across diverse sectors. His vision is to facilitate meaningful collaborations, support cross-border business opportunities and develop consultancy and partnership initiatives that connect capabilities with real-world needs.',
    'Driven by an ambition to contribute beyond conventional business development, Harish believes that sustainable progress comes through collaboration, opportunity creation and social responsibility. His long-term vision is to build Veda Group into a trusted international organisation that combines professional expertise, strategic relationships and a commitment to wider societal development.',
  ],
};

export const advisors: TeamMember[] = [
  {
    slug: 'k-johnson',
    name: 'Dr. K. Johnson',
    short: 'Dr. K. Johnson',
    role: 'Senior Advisor – International Relations',
    region: 'India',
    image: '/images/team/k-johnson.webp',
    focus: '50% 30%',
    zoom: 1.25,
    bio: [
      'Dr. K. Johnson serves as Senior Advisor – International Relations at Veda Group, bringing extensive experience in institutional leadership, public affairs, international engagement and social development. With a well-established network spanning government and public-sector circles, institutions, community organisations and international contacts, he brings valuable experience in stakeholder engagement, relationship-building and facilitating meaningful collaborations.',
      'A recognised institution builder and social-service leader, Dr. Johnson is the Founder & Bishop of the International Independent Church of India Diocese. His leadership journey spans religious and community institutions, humanitarian initiatives, education, peace-building and social welfare. His wider portfolio includes the Nelson Mandela Peace University initiative, River of Life Ministries Trust, Arise and Shine Kingdom Services Trust and International Bible University. He also serves as Editor and Publisher of Varalatru Suvadugal, a Tamil and English monthly magazine.',
      'Through his longstanding involvement in public affairs, institutional initiatives and community service, Dr. Johnson has developed a broad network of relationships and a strong understanding of engaging with diverse stakeholders. At Veda Group, he brings this experience to international relationship development, institutional engagement and the cultivation of strategic connections across borders.',
    ],
  },
  {
    slug: 'shivalkar-paramanandam',
    name: 'Mr. Shivalkar Paramanandam',
    short: 'Shivalkar Paramanandam',
    role: 'Senior Strategic Advisor – International Trade & Global Business Development',
    region: 'UK',
    image: '/images/team/shivalkar-paramanandam.webp',
    focus: '50% 14%',
    zoom: 1.45,
    bio: [
      'Mr. Shivalkar Paramanandam, widely known as Shiva, brings over 30 years of international business experience across entrepreneurship, international trade, product sourcing, distribution, technology, logistics and strategic business development. As Senior Strategic Advisor – International Trade & Global Business Development at Veda Group, he contributes extensive commercial experience, cross-border market knowledge and an established network of business relationships across the UK, India, Europe, Asia, the Middle East and the United States.',
      'An experienced entrepreneur and business leader, Mr. Paramanandam has founded and led several UK-based businesses operating across diverse sectors. His business portfolio includes Indosphere Ltd, specialising in spirits distribution, wholesale and export; Barrel & Bramble Ltd, focused on commodity trading, importing and wholesale; Godiva Logistics Ltd, providing specialist logistics solutions for film production crews and backstage professionals; QDT Analytics, working in Enterprise AI, analytics, insights and Big Data Cloud; and Aaltech Digital Ltd, providing IT consulting, recruitment, software testing and development services. His experience spans business formation, commercial strategy, international sourcing, supplier relationships, distribution networks and operational development.',
      'A strong advocate of UK–India business collaboration, Mr. Paramanandam has played an active role in building international business communities and fostering commercial relationships. His leadership and entrepreneurial contributions include serving as Director of the Yorkshire Indian / International Business Network (YIBN) and Founder of the Europe UK Indian Business Network (EUK IBN). He is also Co-Founder of British Indian Tamil Radio (BITR), an online British Indian Tamil radio initiative.',
      'His wider engagement includes signing a Memorandum of Understanding with PIOCCI, one of the major global Indian diaspora business organisations, and developing connections with the Consulate General of India in Birmingham. Through these initiatives, he has helped strengthen business engagement, cultural connections and collaborative opportunities between the UK, India and the wider international community. He has also organised and conducted more than 50 business and social events across India, the UK and Europe, bringing together entrepreneurs, business leaders and community stakeholders.',
      'Having lived and worked in the UK for decades while maintaining strong business connections with India, Mr. Paramanandam offers a valuable understanding of both markets, including their commercial environments, business practices and cultural expectations. His experience includes international market expansion, strategic partnerships, contract negotiations, client relationship management, supply-chain coordination, logistics, cross-border operations and international trade compliance.',
      'His business network, entrepreneurial perspective and ability to connect stakeholders across markets bring significant value to Veda Group’s international trade, business development and strategic partnership initiatives.',
    ],
  },
  {
    slug: 'suma-yadav',
    name: 'Dr. L. Suma Yadav',
    short: 'Dr. L. Suma Yadav',
    role: 'Senior Strategic Advisor – Education',
    region: 'India',
    image: '/images/team/suma-yadav.webp',
    focus: '52% 26%',
    zoom: 1.7,
    bio: [
      'Dr. L. Suma Yadav serves as Senior Strategic Advisor – Education at Veda Group, bringing distinguished expertise in academic leadership, global education, institutional development and educational entrepreneurship. The role encompasses strategic insight into school and higher education, international academic partnerships, institutional growth and educational excellence.',
      'With over 18 years of experience, Dr. Yadav is Principal & Chairperson of The Oakrich International School and Founder-Principal of AVS Global School and Stanford Public School. Professional leadership includes Convenor for CISCE Examinations, Krishnagiri District, Executive Member of ASICSE (Tamil Nadu, Pondicherry and Andaman Region), and Certified National Trainer, JCI India.',
      'A recognised educationist, motivational speaker and branding strategist, Dr. Yadav has received several honours, including the Best Principal Award (Eldrok Leader Summit, 2023), Best Educationist Award and Excellence in Academic Administration Award. Additional credentials include certification in Children’s Mental Health Counselling from NIMHANS, Bengaluru, and national and international recognition for contributions to soft-skills training.',
      'Veda Group takes pride in having Dr. Yadav’s academic leadership and institutional experience as part of its global professional team.',
    ],
  },
  {
    slug: 'vivek-sankaran',
    name: 'Mr. Vivek Sankaran',
    short: 'Vivek Sankaran',
    role: 'Senior Strategic Advisor – Global Logistics & Trade',
    region: 'India',
    image: '/images/team/vivek-sankaran.webp',
    focus: '50% 22%',
    bio: [
      'Mr. Vivek Sankaran is an accomplished international logistics and trade professional with over 20 years of experience in freight forwarding, global freight management, commercial operations and strategic business development. As Senior Strategic Advisor – Global Logistics & Trade at Veda Group, he brings strong industry knowledge in international freight solutions, cross-border trade, commercial strategy and global logistics partnerships.',
      'His professional background includes senior sales and management positions with established organisations such as APL Logistics, LF Logistics (a Li & Fung company) and SAR Transport Systems. His expertise covers ocean freight, import and export operations, project cargo, cross-trade shipments, freight negotiations, client relationship management and business development.',
      'His industry experience spans textiles, chemicals, minerals, agriculture, automotive, retail, machinery and industrial cargo, with exposure to international markets across Asia, the Middle East, Africa, Europe and the USA.',
      'At Veda Group, his focus includes global logistics opportunities, international trade development, strategic commercial partnerships and integrated freight and supply-chain solutions.',
    ],
  },
  {
    slug: 'muthu-palaniappan',
    name: 'Mr. Muthu Palaniappan',
    short: 'Muthu Palaniappan',
    role: 'Senior Strategic Advisor – Technology & Strategic Partnerships',
    region: 'UK',
    image: '/images/team/muthu-palaniappan.webp',
    focus: '50% 8%',
    zoom: 1.6,
    bio: [
      'Mr. Muthu Palaniappan brings 21 years of experience across IT, retail, strategic consulting and business relationship leadership, with professional exposure spanning India, the United States and the United Kingdom. As Senior Strategic Advisor – Technology & Strategic Partnerships at Veda Group, he contributes expertise in cross-border partnerships, commercial opportunity development, strategic deal shaping and senior stakeholder engagement.',
      'His experience includes leading senior client relationships in UK grocery retail and successfully closing multi-year, multi-million-pound engagements in Data & AI (2025) and Digital & Marketing (2026). His work also encompasses emerging opportunities in loyalty, marketplace development, data-led products, e-commerce and digital transformation.',
      'With a strong understanding of both technology and commercial priorities, Mr. Palaniappan brings a practical approach to assessing partner alignment, developing business relationships and turning international opportunities into structured commercial collaborations.',
      'His professional credentials include Growth & Transformation from INSEAD, Retail Domain Consultant certification, and SAFe Agilist and DevOps Practitioner qualifications.',
    ],
  },
  {
    slug: 'selvaraj-venkatraman',
    name: 'Mr. Selvaraj Venkatraman',
    short: 'Selvaraj Venkatraman',
    role: 'Regional Representative – Healthcare & Institutional Relations',
    region: 'South Zone',
    image: '/images/team/selvaraj-venkatraman.webp',
    focus: '50% 30%',
    bio: [
      'Mr. Selvam brings 21 years of professional experience in the healthcare industry, with a strong background in public relations, institutional engagement and stakeholder relationship management. As Regional Representative – Healthcare & Institutional Relations for Veda Group’s South Zone, he contributes valuable industry understanding and relationship-building experience, supporting engagement with healthcare organisations, medical institutions, professionals and other relevant stakeholders.',
      'His extensive experience as a Public Relations Officer in India’s healthcare sector has developed his strengths in professional communication, institutional coordination, public engagement and maintaining effective relationships across diverse healthcare environments. His understanding of healthcare-sector operations and stakeholder expectations provides a valuable foundation for identifying collaboration opportunities and facilitating professional connections.',
      'At Veda Group, his regional focus includes healthcare-sector engagement, institutional relationships, partnership development and supporting opportunities aligned with the Group’s healthcare, consultancy and business development initiatives. His experience and regional industry connections strengthen Veda Group’s professional network and its ability to engage with organisations across the South Zone.',
    ],
  },
];

export const team = [founder, ...advisors];
