export interface CodingProfile {
  id: 'github' | 'leetcode' | 'linkedin';
  platform: string;
  displayName: string;
  username: string;
  /**
   * Leave empty string '' if the exact public profile URL is not yet verified.
   * Once verified, set the full URL here (e.g. 'https://leetcode.com/u/Meghashri06/').
   */
  url: string;
  ctaLabel: string;
  tagline: string;
}

export const personalInfo = {
  fullName: 'Meghashri C',
  displayName: 'Meghashri',
  brandMark: 'MEGHASHRI',
  location: 'Karur, Tamil Nadu, India',
  email: 'meghashrichandrasekaren@gmail.com',
  phone: '+91 8610657480',
  statusBadge: 'OPEN TO INTERNSHIPS & COLLABORATIONS',
  headline: "Hey, I'm Meghashri.",
  secondaryHeadline: 'I build, explore & innovate with technology.',
  tagline: 'Turning ideas into impactful digital experiences.',
  altTagline: 'Curious mind. Creative builder. Future engineer.',
  heroDescription:
    "I'm an Information Technology student passionate about software development, AI, creative problem-solving, and building technology that makes a difference. I love turning ideas into projects and continuously exploring what's possible.",
  typingRoles: [
    'Software Developer',
    'AI Enthusiast',
    'IoT Explorer',
    'Tech Innovator',
    'Future Software Engineer',
  ],
  roles: [
    'Software Developer',
    'Aspiring Software Engineer',
    'AI Enthusiast',
    'IoT Explorer',
    'Tech Innovator',
  ],
  education: {
    degree: 'B.Tech – Information Technology',
    institution: 'V.S.B. Engineering College, Karur',
    period: '2025 – 2029',
    cgpa: '8.49/10',
    schoolScores: [
      { label: '12th Standard', score: '91%' },
      { label: '10th Standard', score: '86.4%' },
    ],
  },
  aboutParagraphs: [
    "I'm Meghashri, currently pursuing B.Tech Information Technology at V.S.B. Engineering College. I enjoy exploring technologies, developing software, participating in technical events, and turning creative ideas into practical solutions.",
    'My interests span software development, artificial intelligence, web technologies, cloud computing, IoT, and emerging technology. I believe the best way to learn is by building, experimenting, and solving problems.',
    "I'm continuously working on improving my technical skills, gaining practical experience, and becoming a software engineer who can build meaningful products.",
  ],
  /**
   * Optional profile photo path inside `public/` (e.g., '/meghashri-photo.jpg').
   * Leave as null to show the built-in personal photo placeholder frame.
   */
  profilePhoto: null as string | null,
};

export const codingProfiles: CodingProfile[] = [
  {
    id: 'github',
    platform: 'GitHub',
    displayName: 'Meghashri Chandrasekaren',
    username: 'meghashri06',
    url: 'https://github.com/meghashri06',
    ctaLabel: 'Explore GitHub',
    tagline: 'Open-source repositories, student projects, and continuous code experiments.',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    displayName: 'Meghashri06',
    username: 'Meghashri06',
    url: 'https://leetcode.com/u/Meghashri06/',
    ctaLabel: 'View LeetCode Profile',
    tagline: 'Practicing Data Structures, Algorithms, and problem-solving fundamentals.',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    displayName: 'Meghashri Chandrasekaran',
    username: 'meghashri-chandrasekaran-854985378',
    url: 'https://www.linkedin.com/in/meghashri-chandrasekaran-854985378/',
    ctaLabel: 'Connect on LinkedIn',
    tagline: 'Academic milestones, leadership updates, and technology community connections.',
  },
];
