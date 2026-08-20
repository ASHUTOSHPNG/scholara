import type { LeaderboardEntry, TrendingTag, ActivityItem } from '@/types/scholar';

export const TAG_CLASS: Record<string, string> = {
  mathematics: 'ctag-math',
  calculus: 'ctag-math',
  algebra: 'ctag-math',
  'differential-equations': 'ctag-math',
  physics: 'ctag-physics',
  'special-relativity': 'ctag-physics',
  mechanics: 'ctag-physics',
  'computer-science': 'ctag-cs',
  algorithms: 'ctag-cs',
  complexity: 'ctag-cs',
  python: 'ctag-cs',
  chemistry: 'ctag-chemistry',
  'organic-chemistry': 'ctag-chemistry',
  biology: 'ctag-biology',
  genetics: 'ctag-biology',
  'molecular-biology': 'ctag-biology',
  english: 'ctag-english',
  literature: 'ctag-english',
  shakespeare: 'ctag-english',
  statistics: 'ctag-math',
  'linear-algebra': 'ctag-math',
  networking: 'ctag-cs',
  astronomy: 'ctag-physics',
  thermodynamics: 'ctag-physics',
};

export function getTagClass(t: string): string {
  return TAG_CLASS[t.toLowerCase().trim()] || 'ctag-default';
}

export const LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Dr. Lena K.', rep: 5621, initials: 'LK' },
  { name: 'Dr. Park J.', rep: 4102, initials: 'PJ' },
  { name: 'Prof. Maya R.', rep: 3840, initials: 'MR' },
  { name: 'Sam T.', rep: 1247, initials: 'ST' },
  { name: 'Kiran M.', rep: 912, initials: 'KM' },
];

export const TRENDING: TrendingTag[] = [
  { tag: 'mathematics', count: 142, cls: 'stag math' },
  { tag: 'computer-science', count: 118, cls: 'stag cs' },
  { tag: 'physics', count: 95, cls: 'stag physics' },
  { tag: 'chemistry', count: 74, cls: 'stag chem' },
  { tag: 'biology', count: 61, cls: 'stag bio' },
];

export const ACTIVITY: ActivityItem[] = [
  { text: "<span class='af-accent'>Prof. Maya R.</span> answered: ODE repeated roots", time: '2 min ago' },
  { text: "New question posted in <span class='af-accent'>Physics</span>", time: '8 min ago' },
  { text: "<span class='af-accent'>Sam T.</span> earned the Expert badge", time: '15 min ago' },
  { text: "<span class='af-accent'>Alex Chen</span> upvoted 3 answers", time: '1h ago' },
];
