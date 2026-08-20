'use server';

import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

const MAX_TITLE_LEN = 300;
const MAX_BODY_LEN = 20_000;
const MAX_TAG_LEN = 30;

async function requireUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function signUpAction(name: string, email: string, password: string) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanName) return { ok: false as const, error: 'Please enter your name' };
  if (!cleanEmail.includes('@')) return { ok: false as const, error: 'Please enter a valid email' };
  if (password.length < 8) return { ok: false as const, error: 'Password must be at least 8 characters' };

  const existing = await prisma.user.findUnique({ where: { email: cleanEmail } });
  if (existing) return { ok: false as const, error: 'An account with that email already exists' };

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { name: cleanName, email: cleanEmail, passwordHash, reputation: 1 },
  });

  return { ok: true as const };
}

export async function createQuestionAction(title: string, body: string, tagsRaw: string) {
  const userId = await requireUserId();
  if (!userId) return { ok: false as const, error: 'Please sign in to ask a question' };

  const cleanTitle = title.trim();
  const cleanBody = body.trim();
  if (!cleanTitle) return { ok: false as const, error: 'Please enter a title' };
  if (cleanTitle.length > MAX_TITLE_LEN) return { ok: false as const, error: `Title must be under ${MAX_TITLE_LEN} characters` };
  if (cleanBody.length < 20) return { ok: false as const, error: 'Body needs at least 20 characters' };
  if (cleanBody.length > MAX_BODY_LEN) return { ok: false as const, error: `Body must be under ${MAX_BODY_LEN.toLocaleString()} characters` };

  const tags = tagsRaw.trim()
    ? tagsRaw.split(',').map((t) => t.trim().toLowerCase().slice(0, MAX_TAG_LEN)).filter(Boolean).slice(0, 5)
    : ['general'];

  const question = await prisma.question.create({
    data: { title: cleanTitle, body: cleanBody, tags, authorId: userId, views: 1 },
  });

  revalidatePath('/');
  return { ok: true as const, id: question.id };
}

export async function createAnswerAction(questionId: string, body: string) {
  const userId = await requireUserId();
  if (!userId) return { ok: false as const, error: 'Please sign in to answer' };

  const clean = body.trim();
  if (clean.length < 10) return { ok: false as const, error: 'Answer is too short' };
  if (clean.length > MAX_BODY_LEN) return { ok: false as const, error: `Answer must be under ${MAX_BODY_LEN.toLocaleString()} characters` };

  await prisma.$transaction([
    prisma.answer.create({ data: { body: clean, questionId, authorId: userId } }),
    prisma.question.update({ where: { id: questionId }, data: { answered: true } }),
  ]);

  revalidatePath('/');
  return { ok: true as const };
}

export async function voteQuestionAction(questionId: string, dir: 1 | -1) {
  const userId = await requireUserId();
  if (!userId) return { ok: false as const, error: 'Please sign in to vote' };

  const question = await prisma.question.findUnique({ where: { id: questionId }, select: { authorId: true } });
  if (!question) return { ok: false as const, error: 'Question not found' };
  if (question.authorId === userId) return { ok: false as const, error: "You can't vote on your own question" };

  try {
    await prisma.questionVote.create({ data: { value: dir, userId, questionId } });
  } catch {

    return { ok: false as const, error: 'Already voted' };
  }
  revalidatePath('/');
  return { ok: true as const };
}

export async function voteAnswerAction(answerId: string, dir: 1 | -1) {
  const userId = await requireUserId();
  if (!userId) return { ok: false as const, error: 'Please sign in to vote' };

  const answer = await prisma.answer.findUnique({ where: { id: answerId }, select: { authorId: true } });
  if (!answer) return { ok: false as const, error: 'Answer not found' };
  if (answer.authorId === userId) return { ok: false as const, error: "You can't vote on your own answer" };

  try {
    await prisma.answerVote.create({ data: { value: dir, userId, answerId } });
  } catch {
    return { ok: false as const, error: 'Already voted' };
  }
  revalidatePath('/');
  return { ok: true as const };
}

export async function incrementViewAction(questionId: string) {
  await prisma.question.update({ where: { id: questionId }, data: { views: { increment: 1 } } });
}
