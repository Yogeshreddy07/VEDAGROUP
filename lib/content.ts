export const services = [
 {slug:'international-market-entry',title:'Market Entry & International Expansion',summary:'Market research, entry planning and feasibility support for expansion into new markets.',intro:'Support with researching a new market, planning your route to market and coordinating the practical steps of international expansion.',situations:['You are considering expansion into a new market.','You need to understand competitors and the market landscape.','You are exploring a local business presence.'],support:['Market research and commercial opportunity assessment','Market-entry planning and route-to-market guidance','Competitor and market landscape research','International expansion strategy and feasibility support','Business establishment guidance and coordination']},
 {slug:'international-representation',title:'Market Representation & Outsourced Business Development',summary:'Local commercial representation and business development in your target market, without initially building your own team.',intro:'Outsourced commercial representation and business development in your target market, within an agreed mandate and without initially building your own local team.',situations:['You want a commercial presence in a new market without initially building your own team.','You need support identifying prospective customers and business partners.','You need local follow-up, meetings and client relationship management.'],support:['Outsourced local commercial representation','Brand and business representation within an agreed mandate','Prospective customer and business partner identification','Business development, sales support and follow-up coordination','Client relationship management, meetings and business networking','Ongoing local market coordination without the client initially building its own team']},
 {slug:'strategic-partnerships',title:'Business Development & Strategic Partnerships',summary:'Identify partners, distributors and suppliers, and develop cross-border commercial relationships.',intro:'Support with identifying strategic partners, developing distributor, supplier and channel relationships, and exploring joint venture opportunities across borders.',situations:['You are exploring a distribution, supplier or channel partnership.','You are considering a joint venture in a new market.','You want to develop relevant commercial relationships.'],support:['Identification of potential strategic partners and collaborators','Distributor, supplier and channel-partner development','Commercial introductions and relationship development','Joint venture opportunity exploration and coordination','Cross-border networking and partnership support']},
 {slug:'growth-corporate-advisory',title:'Growth & Corporate Advisory',summary:'Growth planning, commercial strategy and preliminary research to assess business opportunities.',intro:'Advice on business growth and commercial strategy, with support assessing opportunities and coordinating with qualified professional advisers.',situations:['You are planning the next stage of business growth.','You need preliminary research on a business opportunity.','You are considering acquiring a business.'],support:['Business growth and commercial expansion planning','Commercial strategy and business development advice','Business opportunity assessment and preliminary commercial research','Commercial due diligence support within our competence','Identification of potential acquisition opportunities and coordination with qualified professional advisers'],note:'Veda Group does not provide corporate finance, valuation, legal or tax advice. Transaction advice is provided by appropriately qualified and, where required, authorised professionals.'}
];
export const audiences = [
 ['International expansion','For established businesses considering their next market. Explore potential routes, relevant relationships and a practical scope for expansion.'],
 ['Exporters & manufacturers','For product businesses ready to explore overseas demand. Begin with potential buyers, distributor relationships and routes to market.'],
 ['Businesses exploring global markets','For organisations exploring business opportunities worldwide. Assess potential markets, connect with relevant partners and plan your next steps across borders.'],
 ['Education & institutions','For universities and education providers exploring cross-border collaboration. Clarify partnership objectives and develop relevant institutional conversations.'],
 ['B2B & technology','For B2B and technology companies developing new customer channels. Explore commercial partnerships and relationships aligned with your growth objectives.'],
 ['Investors & business owners','For investors and owners exploring a commercial opportunity. Start with a focused conversation about your objectives and the connections that may be relevant.']
];
export const industries = [
 ['International Trade & Commerce','Importers, exporters, trading companies, distributors, suppliers and businesses involved in cross-border commerce.'],
 ['Manufacturing & Industrial','Manufacturers, industrial suppliers and production businesses exploring export markets, distribution partnerships and international commercial opportunities.'],
 ['Agriculture','Growers, agricultural producers and agribusinesses exploring international buyers, distribution partners and cross-border commercial opportunities.'],
 ['Real Estate & Property','Property developers, real estate businesses and property-related organisations requiring general commercial research or business development support.'],
 ['Education & Training','Educational institutions, training providers and international education businesses.'],
 ['Technology & Professional Services','Technology companies, professional service providers and other businesses pursuing international growth.']
];
export const faqs: [string, string][] = [
  ['What does Veda Group do?', 'Veda Group is an international business development firm. We help businesses and institutions explore new markets, develop commercial relationships and pursue cross-border opportunities, from early market research through to introductions and follow-up.'],
  ['Which markets do you work across?', 'We support organisations exploring opportunities across global markets, with particular focus on the United Kingdom, the United Arab Emirates and India. The scope of each engagement depends on your target market and objectives.'],
  ['Who do you typically work with?', 'Established businesses planning international expansion, exporters and manufacturers, organisations exploring global markets, agricultural producers and agribusinesses, universities and education providers, B2B and technology companies, and investors or business owners assessing a commercial opportunity.'],
  ['Can you represent us in a new market without us building a local team?', 'Yes. Through market representation and outsourced business development, we can act as your local commercial presence within an agreed mandate, identifying prospective customers and partners and coordinating meetings and follow-up.'],
  ['How are engagements structured?', 'Engagements are project-based for defined assignments, on an ongoing retainer for continuing representation, or on agreed outcome-based fees where suitable and legally permissible. The right model is agreed once we understand your objectives.'],
  ['Do you provide legal, tax or corporate finance advice?', 'No. Veda Group does not provide corporate finance, valuation, legal or tax advice. Where that expertise is needed, we coordinate with appropriately qualified and, where required, authorised professionals.'],
  ['How do we get started?', 'Start with a conversation. We learn about your organisation and goals, discuss potential routes and whether there is a suitable fit, then agree a practical scope and the next steps.'],
];
export const markets = ['United Kingdom','United Arab Emirates','India'];
export const engagementModels = [
 ['Project-based','Defined research, market-entry or business development assignments.'],
 ['Ongoing retainer','Continuing representation and outsourced business development support.'],
 ['Agreed outcome-based fees','Performance-linked commercial fees where suitable and legally permissible.']
];
export const stages = [
 ['Understand','Learn about your organisation, its goals and the market opportunity.'],
 ['Assess','Discuss potential routes, relevant constraints and whether there is a suitable fit.'],
 ['Plan','Agree a practical scope and the next steps for the engagement.'],
 ['Connect','Where appropriate, support introductions and commercial relationship development.'],
 ['Progress','Coordinate agreed follow-up and review progress together.']
];
export const pages = [ '/','/about','/our-team','/services',...services.map(s=>'/services/'+s.slug),'/who-we-help','/industries','/our-approach','/contact','/privacy','/cookies','/terms'];

// Only substantive published pages belong in search; legal drafts and empty Insights, Careers and Events are excluded.
export const searchPages = pages.filter(path => !['/privacy', '/cookies', '/terms', '/insights', '/careers', '/events'].includes(path));

// Metadata describes the existing service scope, including specialist-advice boundaries.
export const serviceSeo: Record<string, { description: string; related: string[] }> = {
 'international-market-entry': { description: 'Explore market entry and international expansion with Veda Group: market research, route-to-market guidance, feasibility and establishment support.', related: ['international-representation', 'strategic-partnerships'] },
 'international-representation': { description: 'Outsourced market representation and business development with Veda Group: customer identification, sales support and local coordination.', related: ['international-market-entry', 'strategic-partnerships'] },
 'strategic-partnerships': { description: 'Develop strategic partnerships with Veda Group: partner identification, distributor and supplier development, introductions and joint ventures.', related: ['international-representation', 'growth-corporate-advisory'] },
 'growth-corporate-advisory': { description: 'Growth and corporate advisory with Veda Group: expansion planning, commercial strategy, opportunity assessment and due diligence support.', related: ['strategic-partnerships', 'international-market-entry'] },
};

// Retired service URLs and the current page that best matches each one.
export const serviceRedirects: Record<string, string> = {
 '/services/business-development': '/services/strategic-partnerships',
 '/services/export-business-development': '/services/strategic-partnerships',
 '/services/business-establishment-support': '/services/international-market-entry',
 '/services/mergers-acquisitions': '/services/growth-corporate-advisory',
 '/services/business-funding-finance': '/services',
 '/services/investor-connections': '/services',
 '/services/legal-professional-services': '/services',
};
