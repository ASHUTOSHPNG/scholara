import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getQuestionDetail } from '@/lib/questions';
import { incrementViewAction } from '@/app/actions';
import { auth } from '@/auth';
import QuestionDetailView from '@/components/QuestionDetailView';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const question = await getQuestionDetail(id, null);
  if (!question) return { title: 'Question not found — Scholar' };
  return {
    title: `${question.title} — Scholar`,
    description: question.body.slice(0, 160),
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  const question = await getQuestionDetail(id, session?.user?.id ?? null);
  if (!question) notFound();

  await incrementViewAction(id);

  const currentUser = session?.user ? { name: session.user.name } : null;

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '960px' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text3)',
            fontSize: '0.875rem',
            marginBottom: '1.25rem',
            textDecoration: 'none',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Scholar
        </Link>
        <div className="modal modal-xl" style={{ width: '100%', maxWidth: 'none' }}>
          <div className="modal-header">
            <div className="modal-title-wrap">
              <div className="modal-icon">◈</div>
              <h2>Question &amp; Answers</h2>
            </div>
          </div>
          <div className="modal-body">
            <QuestionDetailView initialQuestion={question} currentUser={currentUser} />
          </div>
        </div>
      </div>
    </div>
  );
}
