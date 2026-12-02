// The one source for the About and Resume pages, so the two never disagree. A section whose array is empty renders
// nothing at all. Do not add placeholder or invented entries.

export interface Role {
  title: string;
  organization: string;
  // Leave out when the years are not known.
  start?: number;
  // Leave out for a role that is still current.
  end?: number;
  // One line, optional.
  description?: string;
  // Shown on /resume only, in place of the description.
  bullets?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year?: number;
  // The credential's public verification page.
  url?: string;
  description?: string;
}

export const experience: Role[] = [
  {
    title: 'Engineer Manager',
    organization: 'Microlife Global',
    start: 2025,
    description:
      "GPT-powered tools for engineering troubleshooting, documentation and competitor research, plus the company's first CRM and analytics rollout.",
    bullets: [
      'Developed GPT-powered tools to automate engineering documentation analysis, troubleshooting workflows and competitor intelligence gathering, reducing engineering troubleshooting time by 60%, WatchBP troubleshooting by 80% and competitive research time by 50%.',
      "Leading Microlife's first CRM and analytics rollout on Zoho One, coordinating custom analytics dashboards to replace legacy reporting.",
      'Redesigned WatchBP calibration documentation and built a Python (tkinter) GUI for automated data collection, calculation and transmission, cutting calibration cycle time by 10 to 15% and enabling longitudinal performance tracking.',
      'Established SOPs for troubleshooting, shipping and repair, researched foreign regulatory requirements, and supported ISO 13485 certification and Medical Device Reporting for international expansion.',
    ],
  },
  {
    title: 'Technical Solutions Engineer',
    organization: 'Epic Systems',
    start: 2023,
    end: 2024,
    description: "Primary technical liaison for up to five hospital systems on Epic's inpatient clinical documentation module.",
    bullets: [
      "Primary technical liaison for up to five hospital systems on Epic's Inpatient EMR Clinical Documentation module and ancillary applications, managing client relationships and change management.",
      'Resolved an average of 15+ high-priority technical issues a month, reducing system downtime by 20% with an 80% client satisfaction rate.',
      'Ran root cause analysis, code reviews and system testing to diagnose software issues, working with analyst teams of 5 to 20 people under healthcare IT standards.',
      'Found and resolved software issues in version releases, supporting smooth deployment across 200+ Epic hospital networks.',
    ],
  },
  {
    title: 'Regulatory Affairs CMC Intern',
    organization: 'AbbVie',
    start: 2022,
    end: 2022,
    description: 'Upgraded knowledge management and regulatory intelligence tools, and built an employee management tool that cut project allocation time by up to 90%.',
    bullets: [
      'Led an initiative to upgrade Knowledge Management and Regulatory Intelligence tools and databases by integrating separate systems and automating workflows.',
      'Built an employee management tool that cut project allocation calculation time by up to 90%.',
    ],
  },
  { title: 'Student Tutor', organization: 'Ira A. Fulton Schools of Engineering at Arizona State University', start: 2021, end: 2023 },
  { title: 'Special Programs Tutor', organization: 'Ira A. Fulton Schools of Engineering at Arizona State University', start: 2020, end: 2021 },
];
export const education: Role[] = [
  {
    title: 'B.S.E. in Biomedical Engineering, minor in Business',
    organization: 'Arizona State University',
    start: 2019,
    end: 2023,
    description: "New American University Scholar. Dean's List, fall 2019 to spring 2023.",
  },
];
export const certifications: Certification[] = [
  { name: 'Data Structures and Algorithms', issuer: 'Georgia Tech; edX', year: 2026, url: 'https://credentials.edx.org/credentials/91a9435841d44975a2a03f4012ade798/' },
  { name: 'Introduction to Object-Oriented Programming with Java', issuer: 'Georgia Tech; edX', year: 2026, url: 'https://credentials.edx.org/credentials/ab1b20c9e01c4fff84e0499cad580bb1/' },
  { name: 'Financial Markets', issuer: 'Yale University; Coursera', year: 2026, url: 'https://www.coursera.org/account/accomplishments/verify/M66DNYLI37S1' },
  { name: 'Google Advanced Data Analytics Professional Certificate', issuer: 'Google', year: 2025, url: 'https://www.coursera.org/account/accomplishments/specialization/9W0G7RSRXP4M' },
  { name: 'Agentic AI and AI Agents for Leaders Specialization', issuer: 'Vanderbilt University; Coursera', year: 2025, url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/2QAP36J8L7G2' },
  { name: 'Python for Everybody', issuer: 'University of Michigan; Coursera', year: 2024, url: 'https://www.coursera.org/account/accomplishments/specialization/certificate/BDWRJSSC3SXY' },
  { name: 'The Complete SQL Bootcamp', issuer: 'Udemy', year: 2024, url: 'https://www.udemy.com/certificate/UC-d4096b92-a705-4f85-8e01-71fbccbfe1a9/' },
  { name: 'Generative AI for Everyone', issuer: 'DeepLearning.AI', year: 2024, url: 'https://www.coursera.org/account/accomplishments/verify/2LNWG5N2M2ZP' },
  {
    name: 'Inpatient EMR Certification',
    issuer: 'Epic Systems',
    year: 2023,
    description: 'Server Tech Camp, Clinical Case Management, Stork and OurPractice Advisories',
  },
];

export const skills: { label: string; items: string }[] = [
  { label: 'Technical', items: 'Python (pandas, scikit-learn, XGBoost, tkinter), SQL, Tableau, Git and GitHub, Claude Code, Streamlit dashboards, process automation, Excel, SharePoint' },
  {
    label: 'Healthcare and delivery',
    items: 'Healthcare IT, EMR and EHR, root cause analysis, technical troubleshooting, client relationship management, CRM and analytics rollout (Zoho One), SOP development, cross-functional collaboration',
  },
];
