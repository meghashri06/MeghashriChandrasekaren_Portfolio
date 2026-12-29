export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  duration: string;
  status: 'Currently Active' | 'Completed';
  featured?: boolean;
  description: string;
  tags: string[];
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'google-student-ambassador',
    title: 'Google Student Ambassador',
    role: 'Google Student Ambassador',
    organization: 'Google',
    duration: 'Present – Ongoing',
    status: 'Currently Active',
    featured: true,
    description:
      'Selected as a Google Student Ambassador. Promote Google technologies and AI tools, engage with the student community, organize learning activities, and encourage students to explore technology.',
    tags: ['Community Engagement', 'Google Technologies', 'AI Tools', 'Student Leadership'],
  },
  {
    id: 'yugayatra-intern',
    title: 'Web Developer Intern',
    role: 'Web Developer Intern',
    organization: 'YugaYatra Retail OPC Private Limited',
    duration: 'Present – Ongoing',
    status: 'Currently Active',
    description:
      'Currently gaining practical exposure to web development through internship activities and working on web development tasks.',
    tags: ['Web Development', 'Internship'],
  },
  {
    id: 'bixcell-frontend',
    title: 'Frontend Developer',
    role: 'Frontend Developer',
    organization: 'Bixcell Institute of Technology, Karur',
    duration: 'June 2026',
    status: 'Completed',
    description:
      'Worked on frontend development, building user interfaces using relevant frontend technologies.',
    tags: ['Frontend Development', 'UI Building'],
  },
];
