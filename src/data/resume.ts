// Edit this file to update the experience, skills, education and community sections.

export const services = [
  {
    title: 'QA and test automation',
    body: 'Cypress, Selenium-Webdriver and Jest test suites, end-to-end and regression testing, and CI pipelines in GitHub Actions.',
    color: 'orange',
  },
  {
    title: 'GTFS and transit data',
    body: 'Building, validating and cleaning static GTFS and GTFS-Flex feeds, and getting them live in Google Maps and other trip planners.',
    color: 'teal',
  },
  {
    title: 'Internal tools and automation',
    body: 'Scripts and small apps that remove manual work: API integrations (Zendesk and others), SQL reporting and data pipelines.',
    color: 'blue',
  },
  {
    title: 'Docs and training',
    body: 'Clear guides, onboarding materials and hands-on training for technical and non-technical teams.',
    color: 'magenta',
  },
  {
    title: 'Customer support',
    body: 'Client outreach and discovery, nurturing client relationships, and support by email, phone and video.',
    color: 'yellow',
  },
] as const;

// Each job gets one colored line on the hero transit map (orange, teal, blue, magenta or yellow).
export const experience = [
  {
    id: 'optibus-data', // used in links, e.g. /#job-optibus-data
    color: 'orange', // also this job's line color on the hero transit map
    role: 'Data Technician (contractor)',
    org: 'Optibus',
    dates: 'Jan 2026 – Present',
    body: 'Customer-facing data role with state DOTs across the US: building and validating static GTFS and GTFS-Flex feeds, onboarding new agencies, presenting to stakeholders and coordinating public/private data projects.',
  },
  {
    id: 'cretesuite', // used in links, e.g. /#job-cretesuite
    color: 'teal', // also this job's line color on the hero transit map
    role: 'QA Engineer (contractor)',
    org: 'CreteSuite',
    dates: 'Nov 2024 – Jan 2025',
    body: 'Built an automated test pipeline with GitHub Actions and maintained Jest unit tests in TypeScript.',
  },
  {
    id: 'optibus-qa', // used in links, e.g. /#job-optibus-qa
    color: 'blue', // also this job's line color on the hero transit map
    role: 'QA Engineer',
    org: 'Optibus',
    dates: 'Feb 2022 – Sep 2024',
    body: 'GTFS expert and liaison between engineering and Customer Success. Cypress E2E automation, bug triage, release testing and documentation.',
  },
  {
    id: 'trillium', // used in links, e.g. /#job-trillium
    color: 'magenta', // also this job's line color on the hero transit map
    role: 'Data Technician',
    org: 'Trillium Solutions (acquired by Optibus)',
    dates: 'Feb 2020 – Feb 2022',
    body: 'Supported and trained 350+ transit agencies on statewide projects in OR, MA, VT, CO, VA and IA, and mentored new team members and interns.',
  },
];

export const earlier = {
  id: 'earlier',
  color: 'yellow',
  dates: '2013 – 2019',
  body: 'Teaching Assistant and demo day organizer at PDX Code Guild (2019), plus roles in fraud review (Nike/Easykicks), product marketing (Jama Software), digital marketing (SingleMind) and student government advocacy (ASPSU) from 2013 to 2019.',
};

export const skills = [
  { group: 'Languages & frameworks', items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Node.js', 'React', 'Django', 'GraphQL', 'C'] },
  { group: 'Testing', items: ['Cypress', 'Selenium', 'Jest', 'End-to-end', 'Regression', 'Unit', 'Manual QA', 'Bug triage'] },
  { group: 'Data & tools', items: ['GTFS', 'GTFS-Flex', 'PostgreSQL', 'MongoDB', 'SQL', 'QGIS', 'DBeaver', 'Swiftly', 'JSON', 'YAML'] },
  { group: 'DevOps & tools', items: ['Docker', 'GitHub Actions', 'Ansible', 'Bash', 'Git', 'Linux', 'macOS', 'Windows', 'Zabbix', 'Claude Code'] },
  { group: 'Project management, communication, and tools', items: ['Jira', 'Confluence', 'Zendesk', 'Google Suite', 'Microsoft Office', 'Slack', 'Zoom'] },
  { group: 'Working style', items: ['Agile / Scrum', 'Client demos', 'Training', 'Stakeholder consulting', 'Documentation', 'Client discovery'] }
];

export const education = [
  { name: 'Udemy', detail: 'Node, SQL & PostgreSQL: Mastering Backend Web Development', year: '2023' },
  { name: 'freeCodeCamp', detail: 'JavaScript Algorithms and Data Structures certification', year: '2022' },
  { name: 'PDX Code Guild', detail: 'Full Stack Python bootcamp', year: '2019' },
  { name: 'Portland State University', detail: 'B.A. Political Science', year: '2014' },
  { name: 'Harvard Summer Program', detail: 'American History and Government', year: '2013' },
  { name: 'Portland Community College', detail: 'General Studies', year: '2009 - 2011' }
];

export const community = [
  {
    title: 'Precinct Committee Person',
    org: 'Democratic Party of Washington County, OR',
    dates: '2018 – 2024',
    body: 'Elected to represent Precinct 368. Canvassed for Get Out The Vote, and over 80% of my neighbors voted in the 2018 midterm.',
  },
  {
    title: 'Volunteer Event Organizer',
    org: 'PDX Code Guild',
    dates: '2019',
    body: 'Organized a demo day mixer connecting students and alumni with local companies.',
  },
  {
    title: 'Volunteer',
    org: 'Free Geek',
    dates: '2020',
    body: 'Disassembled and sorted donated electronics for reuse and recycling.',
  },
];

export const honors = 'Pi Sigma Alpha (Political Science), Phi Alpha Theta (History) and Tau Sigma (Transfer Students) honor societies.';

// Kind words: `quote` is the highlight on the card; `full` (optional) opens with "Read full recommendation".
export const testimonials = [
  {
    quote:
      'He steadily made progress and ultimately surpassed our original goal of improving QA test coverage by 20%, reaching 55.6% in just three months using Cypress end-to-end tests.',
    full: 'I had the pleasure of managing Rodrigo and really appreciated his willingness to grow and take on challenges. With regular feedback and support, he steadily made progress and ultimately surpassed our original goal of improving QA test coverage by 20%, reaching 55.6% in just three months using Cypress end-to-end tests. His work also played a big role in reducing the need for manual user acceptance testing across the platform. It was rewarding to see his persistence and hard work pay off, and I’m proud of the impact he made on the team.',
    name: 'Lisa Nguyen Wang',
    role: 'Customer Success Lead',
    relation: 'Managed Rodrigo directly',
  },
  {
    quote:
      'Rodrigo was the first person to train me on our company’s software when I joined, the first person to lend a helping hand to our tech support team when tough problems arose… He’s a talented engineer with a sharp wit and a good heart. Any team would be lucky to have him.',
    full: 'Rodrigo was the first person to train me on our company’s software when I joined, the first person to lend a helping hand to our tech support team when tough problems arose, and the last person double checking my work on every pull request. We served together in the code mines for two years, working together to keep a complex system serving transit data to over 400 cities running smoothly. He was always eager to learn more, becoming proficient in backend engineering, wrangling large testing suites into cutting edge continuous integration systems, administering arcane rites for ancient linux servers, and solving many obscure GTFS mysteries. He’s a talented engineer with a sharp wit and a good heart. Any team would be lucky to have him.',
    name: 'Nate Goldman',
    role: 'Staff Software Engineer',
    relation: 'Worked with Rodrigo on the same team',
  },
  {
    quote:
      'I had the pleasure of working alongside Rodrigo for more than a year and he’s a very talented engineer, with a keen eye for detail and always willing to lend a helping hand when needed. I highly recommend him to any organization lucky enough to have him onboard.',
    name: 'Lucas Bernardes',
    role: 'Senior Software Engineer',
    relation: 'Worked with Rodrigo on the same team',
  },
  {
    quote:
      'Rodrigo defined and orchestrated the competitive intelligence gathering process… His research was thorough and thoughtful, and I would not hesitate to hire him again.',
    full: 'Rodrigo started as an intern at Jama, but it quickly became clear that he had the chops to help us on a longer term basis. Rodrigo defined and orchestrated the competitive intelligence gathering process, working cross functionally to highlight Jama’s strengths and weaknesses through the lens of the needs of our sales team. His research was thorough and thoughtful, and I would not hesitate to hire him again.',
    name: 'Jess Stetson',
    role: 'Enablement Leader',
    relation: 'Managed Rodrigo directly',
  },
];
