export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'blue' | 'cyan' | 'emerald';
  items: {
    name: string;
    context?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational languages used across coursework, problem-solving, and projects.',
    accent: 'violet',
    items: [
      { name: 'Java', context: 'OOP & Core Logic' },
      { name: 'Python', context: 'Scripting & AI Exploration' },
      { name: 'C', context: 'Foundational Programming' },
      { name: 'C++', context: 'Problem Solving & DSA' },
      { name: 'JavaScript', context: 'Interactive Web' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Building responsive interfaces and learning full-stack application workflows.',
    accent: 'blue',
    items: [
      { name: 'HTML', context: 'Semantic Structure' },
      { name: 'CSS', context: 'Responsive Layouts' },
      { name: 'JavaScript', context: 'Client Interactivity' },
      { name: 'React', context: 'Component UI' },
      { name: 'Node.js', context: 'Backend Runtime' },
      { name: 'Full Stack Development', context: 'End-to-End Learning' },
    ],
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science',
    subtitle: 'Academic CS fundamentals strengthening how I design and reason about software.',
    accent: 'cyan',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Database Management Systems' },
      { name: 'SQL' },
      { name: 'Object-Oriented Programming' },
      { name: 'Computer Networks' },
      { name: 'Software Development' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Developer environment and version control tools I work with.',
    accent: 'emerald',
    items: [
      { name: 'Git', context: 'Version Control' },
      { name: 'GitHub', context: 'Code Collaboration' },
      { name: 'VS Code', context: 'Primary Editor' },
    ],
  },
];
