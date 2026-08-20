import { prisma } from '@/lib/prisma';
import type { Question, QuestionDetail } from '@/types/scholar';

export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export async function getQuestions(): Promise<Question[]> {
  const rows = await prisma.question.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: true,
      votes: true,
      answers: { include: { author: true, votes: true }, orderBy: { createdAt: 'asc' } },
    },
  });

  return rows.map((q) => ({
    id: q.id,
    title: q.title,
    body: q.body,
    tags: q.tags,
    votes: q.votes.reduce((sum, v) => sum + v.value, 0),
    views: q.views,
    author: q.author.name,
    authorRep: q.author.reputation,
    time: timeAgo(q.createdAt),
    answered: q.answered,
    answers: q.answers.map((a) => ({
      id: a.id,
      body: a.body,
      author: a.author.name,
      rep: a.author.reputation,
      accepted: a.accepted,
      votes: a.votes.reduce((sum, v) => sum + v.value, 0),
      time: timeAgo(a.createdAt),
    })),
  }));
}

export async function getQuestionDetail(id: string, viewerId: string | null): Promise<QuestionDetail | null> {
  const q = await prisma.question.findUnique({
    where: { id },
    include: {
      author: true,
      votes: true,
      answers: { include: { author: true, votes: true }, orderBy: { createdAt: 'asc' } },
    },
  });
  if (!q) return null;

  return {
    id: q.id,
    title: q.title,
    body: q.body,
    tags: q.tags,
    votes: q.votes.reduce((sum, v) => sum + v.value, 0),
    views: q.views,
    author: q.author.name,
    authorRep: q.author.reputation,
    time: timeAgo(q.createdAt),
    answered: q.answered,
    viewerVotedQuestion: viewerId ? q.votes.some((v) => v.userId === viewerId) : false,
    answers: q.answers.map((a) => ({
      id: a.id,
      body: a.body,
      author: a.author.name,
      rep: a.author.reputation,
      accepted: a.accepted,
      votes: a.votes.reduce((sum, v) => sum + v.value, 0),
      time: timeAgo(a.createdAt),
      viewerVoted: viewerId ? a.votes.some((v) => v.userId === viewerId) : false,
    })),
  };
}
