import { notFound } from 'next/navigation';
import { getQuestionDetail } from '@/lib/questions';
import { incrementViewAction } from '@/app/actions';
import { auth } from '@/auth';
import QuestionDetailModal from '@/components/QuestionDetailModal';

export default async function InterceptedQuestionModal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  const question = await getQuestionDetail(id, session?.user?.id ?? null);
  if (!question) notFound();

  await incrementViewAction(id);

  const currentUser = session?.user ? { name: session.user.name } : null;

  return <QuestionDetailModal question={question} currentUser={currentUser} />;
}
