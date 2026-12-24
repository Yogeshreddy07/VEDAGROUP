import { audiences } from '@/lib/content';

const details = [
  { id: 'international-expansion', image: '/images/editorial/international-market-entry.webp', alt: 'An international waterfront business district at dusk', support: ['Assess market priorities and routes to market', 'Identify relevant commercial relationships'], service: 'international-market-entry', serviceLabel: 'Market entry and expansion' },
  { id: 'exporters-manufacturers', image: '/images/editorial/export-business-development.webp', alt: 'Container ships and cargo cranes at an international port', support: ['Explore potential buyers and distributors', 'Develop local relationships and commercial follow-up'], service: 'strategic-partnerships', serviceLabel: 'Business development and partnerships' },
  { id: 'exploring-global-markets', image: '/images/editorial/considered-approach.webp', alt: 'A map and notebook prepared for a market-planning conversation', support: ['Assess opportunities across international markets', 'Explore potential partners and routes to market'], service: 'international-market-entry', serviceLabel: 'Market entry and expansion' },
  { id: 'education-institutions', image: '/images/editorial/people-shared-ambition.webp', alt: 'Professionals sharing a conversation in a meeting space', support: ['Clarify partnership and collaboration objectives', 'Develop relevant institutional conversations'], service: 'strategic-partnerships', serviceLabel: 'Business development and partnerships' },
  { id: 'b2b-technology', image: '/images/editorial/business-development.webp', alt: 'Professionals discussing commercial priorities around a meeting table', support: ['Identify prospective customers and channel partners', 'Coordinate introductions and commercial follow-up'], service: 'international-representation', serviceLabel: 'Market representation' },
  { id: 'investors-owners', image: '/images/editorial/mergers-acquisitions.webp', alt: 'A boardroom overlooking a commercial city district', support: ['Explore the commercial context of an opportunity', 'Coordinate introductions to qualified professional advisers'], service: 'growth-corporate-advisory', serviceLabel: 'Growth and corporate advisory' },
];

export const audienceProfiles = details.map((detail, index) => ({ ...detail, title: audiences[index][0], description: audiences[index][1] }));
