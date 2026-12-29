export interface ExploringTopic {
  id: string;
  title: string;
  note: string;
  iconName: 'brain' | 'layers' | 'cloud' | 'cpu' | 'gitbranch' | 'code' | 'sparkles';
  accent: string;
}

export const exploringTopics: ExploringTopic[] = [
  {
    id: 'ai-genai',
    title: 'Artificial Intelligence & Generative AI',
    note: 'Experimenting with prompt engineering, Gemini workflows, and practical AI-assisted applications.',
    iconName: 'brain',
    accent: 'from-violet-500/20 to-fuchsia-500/10 border-violet-500/25',
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    note: 'Connecting responsive React frontends with Node.js backends and structured databases.',
    iconName: 'layers',
    accent: 'from-blue-500/20 to-indigo-500/10 border-blue-500/25',
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    note: 'Learning cloud computing concepts, virtualization, and distributed service fundamentals.',
    iconName: 'cloud',
    accent: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/25',
  },
  {
    id: 'iot',
    title: 'IoT & Embedded Systems',
    note: 'Exploring ESP32 hardware concepts, sensor integrations, and wearable safety ideas.',
    iconName: 'cpu',
    accent: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/25',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    note: 'Strengthening analytical thinking and core problem-solving in C++, Java, and Python.',
    iconName: 'gitbranch',
    accent: 'from-amber-500/20 to-orange-500/10 border-amber-500/25',
  },
  {
    id: 'swe',
    title: 'Software Engineering',
    note: 'Practicing clean code organization, version control with Git, and maintainable architectures.',
    iconName: 'code',
    accent: 'from-indigo-500/20 to-violet-500/10 border-indigo-500/25',
  },
  {
    id: 'product',
    title: 'Creative Product Building',
    note: 'Turning everyday challenges into thoughtful software and hardware prototypes for hackathons.',
    iconName: 'sparkles',
    accent: 'from-pink-500/20 to-violet-500/10 border-pink-500/25',
  },
];
