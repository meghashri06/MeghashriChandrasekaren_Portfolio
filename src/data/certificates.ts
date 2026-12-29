export type CertificateCategory = 'awards' | 'technical' | 'programming';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  categoryLabel: string;
  achievement: string;
  date: string;
  /**
   * Place preview image in `public/certificates/` (e.g. '/certificates/nptel-dbms.jpg').
   * Keep null until the actual image file is added.
   */
  image: string | null;
  /**
   * Place original certificate file (.jpg, .jpeg, .png, .webp, or .pdf) in `public/certificates/`.
   * Keep null until the actual file is added; Download stays disabled when null.
   */
  file: string | null;
  credentialUrl: string | null;
  credentialId: string | null;
  description: string;
  badgeType?: 'silver-medal' | 'finalist' | 'prize' | 'certificate';
}

export const certificateCategories: {
  id: CertificateCategory;
  label: string;
  subtitle: string;
}[] = [
  {
    id: 'awards',
    label: 'Awards & Recognition',
    subtitle: 'National competitions, NPTEL Silver Medals, and technical presentation honors.',
  },
  {
    id: 'technical',
    label: 'Technical Certifications',
    subtitle: 'Verified coursework and technical skill credentials across security, AI, engineering, and SQL.',
  },
  {
    id: 'programming',
    label: 'Programming & Development',
    subtitle: 'Core programming language mastery collection from Code Galatta.',
  },
];

export const awardCertificates: CertificateItem[] = [
  {
    id: 'nptel-dbms',
    title: 'NPTEL DBMS – Silver Medal',
    issuer: 'NPTEL (IIT Kharagpur)',
    category: 'awards',
    categoryLabel: 'Academic Excellence',
    achievement: 'Elite + Silver Medal • Top 5% (77%)',
    date: 'Jan–Mar 2026',
    image: '/certificates/nptel-dbms.jpg',
    file: '/certificates/nptel-dbms.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Awarded Elite + Silver Medal and ranked in the Top 5% of candidates with a 77% consolidated score in NPTEL Data Base Management System.',
    badgeType: 'silver-medal',
  },
  {
    id: 'nptel-cloud',
    title: 'NPTEL Cloud Computing – Silver Medal',
    issuer: 'NPTEL (IIT Kharagpur)',
    category: 'awards',
    categoryLabel: 'Academic Excellence',
    achievement: 'Elite + Silver Medal (76%)',
    date: 'Jul–Oct 2026',
    image: '/certificates/nptel-cloud.jpg',
    file: '/certificates/nptel-cloud.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Awarded Elite + Silver Medal with a 76% consolidated score in NPTEL Cloud Computing (12-week course).',
    badgeType: 'silver-medal',
  },
  {
    id: 'aicci-startup-summit-2026',
    title: 'AICCI National Startup Summit 2026 – Top 20 Finalist',
    issuer: 'AICCI National Startup Summit',
    category: 'awards',
    categoryLabel: 'National Startup Event',
    achievement: 'Top 20 Finalist (among 600 teams)',
    date: 'Aug 2026',
    image: '/certificates/aicci-startup-summit-2026.jpg',
    file: '/certificates/aicci-startup-summit-2026.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Shortlisted among the Top 20 Finalists (out of 600 participating teams) for the final pitching round in AI Tech and MedTech at the AICCI National Startup Summit Hackathon 2026.',
    badgeType: 'finalist',
  },
  {
    id: 'national-science-exhibition',
    title: 'National Level Science Exhibition – Second Prize',
    issuer: 'Technofest National Level Project Expo',
    category: 'awards',
    categoryLabel: 'Competition Award',
    achievement: 'Second Prize • ₹500 Cash Prize',
    date: 'Verified Award',
    image: '/certificates/national-science-exhibition.jpg',
    file: '/certificates/national-science-exhibition.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Secured Second Prize with a ₹500 cash prize at the Technofest National Level Project Expo (Texvalley, Erode) for Aura Ring - AI.',
    badgeType: 'prize',
  },
  {
    id: 'nandha-project-presentation',
    title: 'Nandha Project Presentation – Special Prize',
    issuer: 'Nandha College of Technology (CRYOSAT ’26)',
    category: 'awards',
    categoryLabel: 'Technical Presentation',
    achievement: 'Special Prize',
    date: 'Sep 2026',
    image: '/certificates/nandha-project-presentation.jpg',
    file: '/certificates/nandha-project-presentation.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Recognized with a Special Prize in Project Presentation at CRYOSAT ’26, the 16th National Level Technical Symposium at Nandha College of Technology.',
    badgeType: 'prize',
  },
];

export const technicalCertificates: CertificateItem[] = [
  {
    id: 'infosys-infosec',
    title: 'Infosys — Fundamentals of Information Security',
    issuer: 'Infosys',
    category: 'technical',
    categoryLabel: 'Cybersecurity',
    achievement: 'Course Completion Certificate',
    date: 'Jan 2026',
    image: '/certificates/infosys-infosec.jpg',
    file: '/certificates/infosys-infosec.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Completed Fundamentals of Information Security via Infosys Springboard covering core cybersecurity principles and risk awareness.',
    badgeType: 'certificate',
  },
  {
    id: 'infosys-prompt-engineering',
    title: 'Infosys — Prompt Engineering',
    issuer: 'Infosys',
    category: 'technical',
    categoryLabel: 'Artificial Intelligence',
    achievement: 'Course Completion Certificate',
    date: 'Jul 2026',
    image: '/certificates/infosys-prompt-engineering.jpg',
    file: '/certificates/infosys-prompt-engineering.jpg',
    credentialUrl: null,
    credentialId: null,
    description:
      'Completed Prompt Engineering training via Infosys Springboard focused on designing effective prompts and workflows for generative AI systems.',
    badgeType: 'certificate',
  },
  {
    id: 'hackerrank-software-engineer',
    title: 'HackerRank — Software Engineer',
    issuer: 'HackerRank',
    category: 'technical',
    categoryLabel: 'Technical Skills / Software Engineering',
    achievement: 'Software Engineer Intern • Role Certification',
    date: 'Jul 2026',
    image: '/certificates/hackerrank-software-engineer.jpg',
    file: '/certificates/hackerrank-software-engineer.jpg',
    credentialUrl: null,
    credentialId: '4C2F64595377',
    description:
      'Passed the HackerRank Software Engineer Intern role certification test validating software engineering and problem-solving skills.',
    badgeType: 'certificate',
  },
  {
    id: 'mindluster-sql-basics',
    title: 'Mindluster — SQL Basics with Practical Examples',
    issuer: 'Mindluster',
    category: 'technical',
    categoryLabel: 'Database / SQL',
    achievement: 'Certificate of Achievement',
    date: 'Jul 2026',
    image: '/certificates/mindluster-sql-basics.jpg',
    file: '/certificates/mindluster-sql-basics.jpg',
    credentialUrl: null,
    credentialId: 'e83fd7fc',
    description:
      'Awarded Certificate of Achievement for completing SQL Basics with Practical Examples.',
    badgeType: 'certificate',
  },
];

export const codeGalattaCertificates: CertificateItem[] = [
  {
    id: 'code-galatta-c',
    title: 'Master in C Programming — Code Galatta',
    issuer: 'Code Galatta',
    category: 'programming',
    categoryLabel: 'Programming Language',
    achievement: 'Certificate of Completion',
    date: 'May 2026',
    image: '/certificates/codegallata-c.png',
    file: '/certificates/codegallata-c.png',
    credentialUrl: null,
    credentialId: '002176',
    description:
      'Completed structured C programming training with Code Galatta covering memory fundamentals, control flow, pointers, and structured problem solving.',
    badgeType: 'certificate',
  },
  {
    id: 'code-galatta-cpp',
    title: 'Master in C++ Programming — Code Galatta',
    issuer: 'Code Galatta',
    category: 'programming',
    categoryLabel: 'Programming Language',
    achievement: 'Certificate of Completion',
    date: 'May 2026',
    image: '/certificates/codegallata-c++.png',
    file: '/certificates/codegallata-c++.png',
    credentialUrl: null,
    credentialId: '002178',
    description:
      'Completed C++ programming certification with Code Galatta focused on object-oriented programming and foundational data structures.',
    badgeType: 'certificate',
  },
  {
    id: 'code-galatta-java',
    title: 'Master in Java — Code Galatta',
    issuer: 'Code Galatta',
    category: 'programming',
    categoryLabel: 'Programming Language',
    achievement: 'Certificate of Completion',
    date: 'May 2026',
    image: '/certificates/codegallata-java.png',
    file: '/certificates/codegallata-java.png',
    credentialUrl: null,
    credentialId: '002194',
    description:
      'Completed Java programming certification with Code Galatta covering core object-oriented design, classes, and application development fundamentals.',
    badgeType: 'certificate',
  },
  {
    id: 'code-galatta-python',
    title: 'Master in Python — Code Galatta',
    issuer: 'Code Galatta',
    category: 'programming',
    categoryLabel: 'Programming Language',
    achievement: 'Certificate of Completion',
    date: 'May 2026',
    image: '/certificates/codegallata-python.png',
    file: '/certificates/codegallata-python.png',
    credentialUrl: null,
    credentialId: '002235',
    description:
      'Completed Python programming certification with Code Galatta covering core syntax, data structures, scripting, and problem-solving workflows.',
    badgeType: 'certificate',
  },
];

export const allCertificates: CertificateItem[] = [
  ...awardCertificates,
  ...technicalCertificates,
  ...codeGalattaCertificates,
];
