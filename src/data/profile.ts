// The one source for the About and Resume pages, so the two never disagree. SJ fills these in. Every array is empty
// today, and a section whose array is empty renders nothing at all. Do not add placeholder or invented entries.

export interface Role {
  title: string;
  organization: string;
  // Leave out when the years are not known.
  start?: number;
  // Leave out for a role that is still current.
  end?: number;
  // One line, optional.
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  // The credential's public verification page.
  url?: string;
  description?: string;
}

export const experience: Role[] = [
  { title: 'Engineer Manager', organization: 'Microlife Global', start: 2025 },
  {
    title: 'Technical Solutions Engineer',
    organization: 'Epic',
    start: 2023,
    end: 2024,
    description:
      "Diagnosed issues, identified solutions and managed software rollouts for up to five hospital systems on Epic's inpatient clinical documentation module.",
  },
  {
    title: 'Regulatory Affairs CMC Intern',
    organization: 'AbbVie',
    start: 2022,
    end: 2022,
    description: 'Supported regulatory affairs knowledge management by baselining regulatory intelligence for cell and gene therapy.',
  },
  { title: 'Student Tutor', organization: 'Ira A. Fulton Schools of Engineering at Arizona State University', start: 2021, end: 2023 },
  { title: 'Special Programs Tutor', organization: 'Ira A. Fulton Schools of Engineering at Arizona State University', start: 2020, end: 2021 },
];
export const education: Role[] = [
  { title: "Bachelor's degree in Biomedical Engineering, minor in Business", organization: 'Arizona State University', start: 2019, end: 2023 },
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
];
