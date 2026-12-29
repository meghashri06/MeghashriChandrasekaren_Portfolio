export type ProjectVisualType = 'vyntra' | 'auraring' | 'mysafe' | 'attendance';
export type ProjectFilterGroup = 'all' | 'software' | 'iot' | 'safety';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  isConcept?: boolean;
  conceptNote?: string;
  technologies: string[];
  githubUrl: string;
  visualType: ProjectVisualType;
}

export const projectFilterTabs: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'software', label: 'Software & Automation' },
  { id: 'iot', label: 'IoT & Wearables' },
  { id: 'safety', label: 'Personal Safety' },
];

export const projects: ProjectItem[] = [
  {
    id: 'vyntra',
    title: 'Vyntra',
    category: 'Intelligent Travel | Software Development',
    filterGroup: 'software',
    shortDescription:
      'Vyntra is an intelligent travel-focused software project designed to enhance travel planning through a technology-driven experience.',
    fullDescription:
      'Vyntra is a travel-oriented software project built to explore smarter ways of organizing trips and discovering destinations through a cohesive, technology-driven interface.',
    highlights: [
      'Destination-centric travel planning interface',
      'Clean, modern digital travel workflow design',
      'Built to explore intelligent software approaches for travelers',
    ],
    technologies: ['Software Development', 'Travel Tech', 'UI Design', 'Web Technologies'],
    githubUrl: 'https://github.com/meghashri07/vyntra-intelligent-travel',
    visualType: 'vyntra',
  },
  {
    id: 'aura-ring-ai',
    title: 'Aura Ring AI',
    category: 'IoT | Wearable Technology | Embedded Systems',
    filterGroup: 'iot',
    shortDescription:
      'A smart wearable ring concept focused on personal safety, connectivity, and smart interactions through compact wearable technology.',
    fullDescription:
      'Aura Ring AI explores how compact wearable hardware built around embedded microcontrollers can support everyday personal safety and touch-driven smart interactions.',
    highlights: [
      'SOS emergency alert concept',
      'Location-sharing concept',
      'Touch-based attendance interaction concept',
      'Compact smart wearable form-factor design',
      'IoT-based embedded connectivity architecture',
    ],
    isConcept: true,
    conceptNote:
      'Hardware & wearable interaction features are presented as a design and proposed prototype concept.',
    technologies: ['ESP32', 'IoT', 'Embedded Systems', 'Wearable Concept'],
    githubUrl: 'https://github.com/meghashri07/Auraring',
    visualType: 'auraring',
  },
  {
    id: 'mysafe',
    title: 'MySafe',
    category: 'Personal Safety | Application Development',
    filterGroup: 'safety',
    shortDescription:
      'MySafe is an emergency-focused safety application concept designed to support personal safety, emergency assistance, and quick access to safety-related features.',
    fullDescription:
      'MySafe focuses on rapid, intuitive access to personal safety actions in high-urgency situations through a clear mobile-first emergency assistance experience.',
    highlights: [
      'Quick-access emergency assistance interface concept',
      'SOS-inspired visual trigger flow',
      'Focused on clarity and low-friction mobile usability',
    ],
    isConcept: true,
    conceptNote: 'Designed as an application concept centered on emergency safety workflows.',
    technologies: ['Application Development', 'Mobile UI', 'Personal Safety'],
    githubUrl: 'https://github.com/meghashri07/Mysafeapp',
    visualType: 'mysafe',
  },
  {
    id: 'automatic-attendance',
    title: 'Automatic Attendance Application',
    category: 'Software Development | Automation',
    filterGroup: 'software',
    shortDescription:
      'An application designed to simplify attendance management and reduce manual attendance processes through a technology-driven approach.',
    fullDescription:
      'Built to streamline classroom and student attendance tracking by replacing repetitive manual registers with a structured digital application workflow.',
    highlights: [
      'Structured student attendance record management',
      'Simplified tracking interface to reduce manual effort',
      'Focused on practical academic workflow automation',
    ],
    technologies: ['Software Development', 'Automation', 'Attendance Management'],
    githubUrl: 'https://github.com/meghashri07/auto_attendance',
    visualType: 'attendance',
  },
];
