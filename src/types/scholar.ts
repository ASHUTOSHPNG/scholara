export interface Answer {
  id: string;
  body: string;
  author: string;
  rep: number;
  accepted: boolean;
  votes: number;
  time: string;
}

export interface Question {
  id: string;
  title: string;
  body: string;
  tags: string[];
  votes: number;
  views: number;
  answers: Answer[];
  author: string;
  authorRep: number;
  time: string;
  answered: boolean;
}

export interface LeaderboardEntry {
  name: string;
  rep: number;
  initials: string;
}

export interface TrendingTag {
  tag: string;
  count: number;
  cls: string;
}

export interface ActivityItem {
  text: string;
  time: string;
}

export type FilterType = 'all' | 'unanswered' | 'answered' | 'hot';
export type SortType = 'newest' | 'votes' | 'answers';

export interface QuestionDetail extends Question {
  viewerVotedQuestion: boolean;
  answers: (Answer & { viewerVoted: boolean })[];
}
