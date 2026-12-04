export type CVSection = "about" | "experience" | "work" | "qualifications" | "contact";

export interface CVEntry {
  id: string;
  section: CVSection;
  title: string;
  context: string;
  paragraphs: string[];
  bullets?: string[];
  roleId?: string;
}

export const sections: { id: CVSection; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Career highlights" },
  { id: "qualifications", label: "Courses & credentials" },
  { id: "contact", label: "Contact" },
];

export const cvDownloads = {
  pdf: `${import.meta.env.BASE_URL}cv/Sam-Green-Solution-Architecture-CV.pdf`,
};

export const entries: CVEntry[] = [
  {
    id: "about",
    section: "about",
    title: "Sam Green",
    context: "Senior Solution Consultant | ServiceNow | UAE",
    paragraphs: [
      "I’m a Senior Solution Consultant at ServiceNow, based in the UAE. I help customers work out how they could use ServiceNow and build demos to show them. Before ServiceNow, I worked at Salesforce.",
      "At the moment, I work with aviation, AI and security customers, including projects around AI and automation. I also run multi-day Executive Briefing Centre sessions with customers in Ireland, the UK, UAE and Singapore.",
      "Before moving to the UAE, I worked with customers in Ireland. Before that, I specialised in IT Operations Management and Service Operations across EMEA.",
    ],
  },
  {
    id: "servicenow-uae",
    section: "experience",
    title: "ServiceNow | Senior Solution Consultant, UAE",
    context: "March 2025 to present",
    paragraphs: [
      "I work with enterprise customers in aviation, AI and security, helping them understand how ServiceNow can support their strategic and operational goals, and demonstrating that value in practice, including autonomous workforce initiatives. I work closely with one of the world’s largest airports on its business technology strategy, using AI and automation to scale its operations as it aims to become the world’s largest airport by passenger capacity by 2032. I’m also helping one of the world’s most awarded airlines shape an IT strategy that uses AI and ServiceNow to improve its employees’ experience. I support customers across the Middle East from Dubai, drawing on my experience in enterprise presales, technology workflows and IT operations.",
      "I manage the customer relationship from initial discovery through to decision, acting as the customer’s principal technical advisor. I coordinate account teams, product specialists and colleagues across ServiceNow so that every function is aligned to a single, clear objective and the customer’s expectations are consistently met. I translate platform capabilities into measurable business outcomes, and I engage with both technical teams and senior executives to demonstrate the value of ServiceNow.",
    ],
  },
  {
    id: "servicenow-ireland",
    section: "experience",
    title: "ServiceNow | Senior Solution Consultant, Ireland",
    context: "May 2023 to March 2025",
    paragraphs: [
      "I designed and delivered ServiceNow solutions for enterprise customers across healthcare, retail and education in Ireland. I built tailored demonstrations for executives and senior teams, translating platform capabilities into the outcomes each organisation was pursuing.",
      "I partnered with sales and solution consulting colleagues to deliver demonstrations at ServiceNow User Group (SNUG) events, Summit and executive events. I supported account teams in assessing opportunities and helped existing customers get more value from their applications.",
      "In 2024, I chaired the ServiceNow Ireland Culture Champions committee, leading a team of 12 colleagues in organising charity, learning and community activities. I also kept pace with generative AI developments on the Now Platform and across enterprise software.",
    ],
  },
  {
    id: "servicenow-itom",
    section: "experience",
    title: "ServiceNow | Advisory Digital Solution Consultant, ITOM",
    context: "November 2021 to May 2023",
    paragraphs: [
      "I was the first EMEA Digital Specialist Solution Consultant for IT Operations Management (ITOM) and Service Operations, a specialist role supporting account teams across the region. ITOM helps organisations see and manage the technology that underpins their services, bringing discovery, the Configuration Management Database (CMDB), service mapping, event management and operational workflows together on one platform.",
      "As an ITOM solution consultant, I helped customers build a clear and trusted view of their infrastructure and services, aligned to the Common Service Data Model (CSDM), and connect that data to the incident, change and service operations workflows that depend on it. I advised customers across EMEA on the Now Platform, CSDM, CMDB and technology workflows, and demonstrated how ITOM could improve visibility, reduce operational risk and speed up resolution.",
      "I supported account teams on opportunities involving several products, ran technical training and hosted monthly ITOM webinars. I supported the initial growth of Service Operations across the EMEA digital go-to-market team, enabled sales teams, developed strategic initiatives and delivered webinars that supported customer adoption and revenue goals.",
      "From January 2023, I focused on ITOM for enterprise customers in financial services, telecommunications and the public sector, and supported commercial sales teams in Sweden and Finland with ITOM solution consulting.",
    ],
  },
  {
    id: "salesforce",
    section: "experience",
    title: "Salesforce | Solution Engineer, UK & Ireland",
    context: "September 2019 to October 2021",
    paragraphs: [
      "I worked as a Solution Engineer in Salesforce’s UK & Ireland organisation, supporting small and medium businesses with a particular focus on professional services firms. I worked with account executives to understand each customer’s challenges, run discovery conversations and deliver tailored demonstrations that showed how Salesforce could help.",
      "Alongside customer work, I took part in a wide range of learning and enablement opportunities across Salesforce. I trained sales colleagues, from sales development and business development representatives to account executives, and took part in the Black Belt programmes for Quip and Einstein, Salesforce’s AI technology at the time. I also built a platform for weekly webinars, integrated with Salesforce campaign management, and created onboarding materials used by new sales colleagues across EMEA.",
      "I completed six Salesforce certifications:",
    ],
    bullets: [
      "Administrator",
      "Advanced Administrator",
      "Platform App Builder",
      "Sales Cloud Consultant",
      "Service Cloud Consultant",
      "Pardot Specialist",
    ],
  },
  {
    id: "salesforce-success-graduate",
    section: "experience",
    title: "Salesforce | Success Graduate Solution Engineer",
    context: "September 2018 to September 2019",
    paragraphs: [
      "I joined Salesforce’s Success Graduate Programme straight out of university, which was the start of my career in presales. I learned the fundamentals of the role, including how to run discovery conversations with customers and deliver product demonstrations. I completed certifications across the Salesforce product range and built up my knowledge of the platform and of how it solves real business problems.",
    ],
  },
  {
    id: "enterprise-front-door",
    section: "work",
    roleId: "servicenow-uae",
    title: "One starting point for five business units",
    context: "ServiceNow | Proposal and delivery",
    paragraphs: [
      "For one of the UAE’s upcoming AI powerhouses, I proposed and delivered one place for people in five separate business units to access services. I built a demo and mapped out how IT, HR, Customer Experience, App Development and Asset Management would fit together.",
    ],
  },
  {
    id: "aviation",
    section: "work",
    roleId: "servicenow-uae",
    title: "AI and automation in aviation",
    context: "ServiceNow | Current work",
    paragraphs: [
      "I’m working with one of the world’s largest airports and one of the world’s most awarded airlines on how AI and automation can help them grow. For the airport, that means scaling its operations on the way to becoming the world’s largest by passenger capacity by 2032. For the airline, it’s an IT strategy to improve its employees’ experience.",
    ],
  },
  {
    id: "executive-briefings",
    section: "work",
    roleId: "servicenow-uae",
    title: "Executive briefings",
    context: "ServiceNow | Ireland, UK, UAE and Singapore",
    paragraphs: [
      "I run multi-day Executive Briefing Centre sessions with customers in Ireland, the UK, UAE and Singapore. We talk through what they’re trying to do and where ServiceNow could help.",
    ],
  },
  {
    id: "quip",
    section: "work",
    roleId: "salesforce",
    title: "Quip Black Belt programme",
    context: "Salesforce | Training and webinars",
    paragraphs: [
      "I took part in the Quip Black Belt programme and built a platform for weekly webinars. The training materials I made were used to onboard sales teams across EMEA.",
    ],
  },
  {
    id: "leadership",
    section: "about",
    title: "Culture Champions",
    context: "ServiceNow Ireland | 2024",
    paragraphs: [
      "In 2024, I chaired ServiceNow Ireland’s Culture Champions team. I led 12 colleagues and helped raise more than €15,000 for charity.",
    ],
  },
  {
    id: "contact",
    section: "contact",
    title: "Get in touch",
    context: "Based in the UAE",
    paragraphs: [
      "I’m based in the UAE. If you’d like to chat about work or something I’m building, email me at sam.jgreen@icloud.com or find me on LinkedIn.",
    ],
  },
];

export const qualificationGroups = [
  {
    id: "platform-certifications",
    title: "Platform certifications",
    credentials: [
      { title: "ServiceNow Certified System Administrator", context: "2021" },
      { title: "ITIL Foundation Certificate in IT Service Management", context: "AXELOS · 2022" },
      { title: "Sales Cloud Consultant", context: "Salesforce" },
      { title: "Service Cloud Consultant", context: "Salesforce" },
      { title: "Pardot Specialist", context: "Salesforce" },
      { title: "Advanced Administrator", context: "Salesforce" },
      { title: "Platform App Builder", context: "Salesforce" },
      { title: "Administrator", context: "Salesforce" },
    ],
  },
  {
    id: "ai-courses",
    title: "AI leadership and product innovation",
    credentials: [
      { title: "AI-Driven Leadership: Strategies for the Future", context: "Stanford Online · 2025" },
      { title: "Mastering Generative AI for Product Innovation", context: "Stanford Online · 2025" },
      { title: "AI Essentials for Business", context: "Harvard Business School Online · 2025" },
    ],
  },
  {
    id: "business-courses",
    title: "Leadership, negotiation and entrepreneurship",
    credentials: [
      { title: "Certificate in Negotiation Mastery", context: "Harvard Business School Online · 2023" },
      { title: "Professional Service Firm Leader Program", context: "Cambridge Judge Business School · 2021" },
      { title: "Entrepreneurship: Venture Creation Programme", context: "Saïd Business School, University of Oxford · Distinction · 2021" },
      { title: "CxO Training", context: "Youd Andrews · 2024" },
    ],
  },
  {
    id: "sales-training",
    title: "Sales and demonstration training",
    credentials: [
      { title: "SPIN Selling", context: "Huthwaite International" },
      { title: "ValueSelling Certification", context: "Visualize" },
      { title: "Storytelling Certified", context: "2Win!" },
      { title: "Demo Certified", context: "2Win!" },
    ],
  },
  {
    id: "education",
    title: "Education",
    credentials: [
      { title: "Computer Science & Business", context: "Trinity College Dublin · II.1 Honours · 2014 to 2018" },
    ],
  },
];
