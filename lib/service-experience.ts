export type ServiceExperience={
  title:string;
  question:string;
  enquiryLabel:string;
  groups:{title:string;items:number[]}[];
};

export const serviceExperience:Record<string,ServiceExperience>={
 'international-market-entry':{
  title:'Market entry & expansion',
  question:'Which market are you considering?',
  enquiryLabel:'Enquire about market entry',
  groups:[
   {title:'Understand the market',items:[0,2]},
   {title:'Plan your route',items:[1,3]},
   {title:'Coordinate establishment',items:[4]},
  ],
 },
 'international-representation':{
  title:'Market representation',
  question:'Where would a local presence help?',
  enquiryLabel:'Enquire about representation',
  groups:[
   {title:'Represent your business',items:[0,1,5]},
   {title:'Develop commercial opportunities',items:[2,3]},
   {title:'Maintain local relationships',items:[4]},
  ],
 },
 'strategic-partnerships':{
  title:'Strategic partnerships',
  question:'What would the right partnership make possible?',
  enquiryLabel:'Enquire about partnerships',
  groups:[
   {title:'Identify relevant partners',items:[0,1]},
   {title:'Develop the conversation',items:[2,4]},
   {title:'Explore joint ventures',items:[3]},
  ],
 },
 'growth-corporate-advisory':{
  title:'Growth & corporate advisory',
  question:'What is your next commercial decision?',
  enquiryLabel:'Enquire about growth advisory',
  groups:[
   {title:'Shape your growth plans',items:[0,1]},
   {title:'Assess the opportunity',items:[2,3]},
   {title:'Coordinate acquisition research',items:[4]},
  ],
 },
};
