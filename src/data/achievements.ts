export interface AchievementItem {
  id: string;
  title: string;
  highlight: string;
  context?: string;
  year: string;
  tier: 'national' | 'medal' | 'prize';
}

export const achievements: AchievementItem[] = [
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    highlight: 'Top 50 Finalist',
    context: 'National-level innovation hackathon',
    year: '2025',
    tier: 'national',
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026',
    highlight: 'Top 50 Finalist',
    context: 'Consecutive national finalist recognition',
    year: '2026',
    tier: 'national',
  },
  {
    id: 'aicci-2026',
    title: 'AICCI National Startup Summit 2026',
    highlight: 'Top 20 Finalist',
    context: 'Selected among 600 participating teams',
    year: '2026',
    tier: 'national',
  },
  {
    id: 'nptel-dbms-achievement',
    title: 'NPTEL Database Management Systems',
    highlight: 'Silver Medal — Top 5%',
    context: 'Academic excellence certification',
    year: 'NPTEL',
    tier: 'medal',
  },
  {
    id: 'nptel-cloud-achievement',
    title: 'NPTEL Cloud Computing',
    highlight: 'Silver Medal',
    context: 'Academic excellence certification',
    year: 'NPTEL',
    tier: 'medal',
  },
  {
    id: 'science-exhibition',
    title: 'National-Level Science Exhibition',
    highlight: 'Second Prize',
    context: '₹500 cash prize',
    year: 'National',
    tier: 'prize',
  },
  {
    id: 'nandha-presentation',
    title: 'Nandha Project Presentation',
    highlight: 'Special Prize',
    context: 'Technical project showcase recognition',
    year: 'Inter-College',
    tier: 'prize',
  },
];
