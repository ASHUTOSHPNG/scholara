'use client';

import { startTransition, useOptimistic, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { QuestionDetail } from '@/types/scholar';
import { createAnswerAction, voteAnswerAction, voteQuestionAction } from '@/app/actions';
import { getTagClass } from '@/lib/data';
import MarkdownContent from './MarkdownContent';
import MarkdownEditor from './MarkdownEditor';
import Toast from './Toast';

type Action =
  | { type: 'vote-question'; dir: 1 | -1 }
  | { type: 'vote-answer'; aid: string; dir: 1 | -1 }
  | { type: 'add-answer'; answer: QuestionDetail['answers'][number] };

function reducer(state: QuestionDetail, action: Action): QuestionDetail {
  switch (action.type) {
    case 'vote-question':
      return { ...state, votes: state.votes + action.dir, viewerVotedQuestion: true };
    case 'vote-answer':
      return {
        ...state,
        answers: state.answers.map((a) => (a.id === action.aid ? { ...a, votes: a.votes + action.dir, viewerVoted: true } : a)),
      };
    case 'add-answer':
      return { ...state, answered: true, answers: [...state.answers, action.answer] };
    default:
      return state;
  }
}

export default function QuestionDetailView({
  initialQuestion,
  currentUser,
}: {
  initialQuestion: QuestionDetail;
  currentUser: { name: string | null | undefined } | null;
}) {
  const router = useRouter();
  const [question, applyOptimistic] = useOptimistic(initialQuestion, reducer);
  const [answerBody, setAnswerBody] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);

  function toast(msg: string) {
    setToastMsg(msg);
    setToastShow(true);
    setTimeout(() => setToastShow(false), 3000);
  }

  function voteQuestion(dir: 1 | -1) {
    if (question.viewerVotedQuestion) {
      toast('Already voted on this question');
      return;
    }
    if (!currentUser) {
      toast('Please sign in to vote');
      return;
    }
    startTransition(async () => {
      applyOptimistic({ type: 'vote-question', dir });
      const res = await voteQuestionAction(question.id, dir);
      if (!res.ok) toast(res.error);
      router.refresh();
    });
  }

  function voteAnswer(aid: string, dir: 1 | -1) {
    const a = question.answers.find((x) => x.id === aid);
    if (a?.viewerVoted) {
      toast('Already voted on this answer');
      return;
    }
    if (!currentUser) {
      toast('Please sign in to vote');
      return;
    }
    startTransition(async () => {
      applyOptimistic({ type: 'vote-answer', aid, dir });
      const res = await voteAnswerAction(aid, dir);
      if (!res.ok) toast(res.error);
      router.refresh();
    });
  }

  function submitAnswer() {
    if (!currentUser) {
      toast('Please sign in to answer');
      return;
    }
    const clean = answerBody.trim();
    if (clean.length < 10) {
      toast('⚠ Answer is too short');
      return;
    }
    setAnswerBody('');
    startTransition(async () => {
      applyOptimistic({
        type: 'add-answer',
        answer: { id: `temp-${Date.now()}`, body: clean, author: currentUser.name || 'You', rep: 1, accepted: false, votes: 0, time: 'just now', viewerVoted: false },
      });
      const res = await createAnswerAction(question.id, clean);
      if (!res.ok) {
        toast(`⚠ ${res.error}`);
        return;
      }
      toast('✦ Answer posted!');
      router.refresh();
    });
  }

  return (
    <>
      <div className="q-detail-title">{question.title}</div>
      <div className="q-detail-meta">
        <span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          {question.time}
        </span>
        <span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {question.views} views
        </span>
        <span>
          By <span className="meta-name">{question.author}</span> <span className="meta-rep">{question.authorRep}</span>
        </span>
      </div>
      <div className="card-tags" style={{ marginBottom: '1rem' }}>
        {question.tags.map((t) => (
          <span key={t} className={`ctag ${getTagClass(t)}`} style={{ cursor: 'default' }}>
            {t}
          </span>
        ))}
      </div>
      <div className="vote-row">
        <button className={`v-btn${question.viewerVotedQuestion ? ' voted' : ''}`} onClick={() => voteQuestion(1)}>
          ▲
        </button>
        <span className="v-num">{question.votes}</span>
        <button className="v-btn" onClick={() => voteQuestion(-1)}>
          ▼
        </button>
      </div>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginBottom: '1.25rem' }}>
        <MarkdownContent text={question.body} />
      </div>

      <div className="answers-section">
        <h3>
          {question.answers.length} Answer{question.answers.length !== 1 ? 's' : ''}
        </h3>
        {question.answers.length ? (
          question.answers.map((a) => (
            <div className={`answer-card${a.accepted ? ' accepted' : ''}`} key={a.id}>
              {a.accepted && <div className="accepted-badge">✓ Accepted Answer</div>}
              <div className="vote-row">
                <button className={`v-btn${a.viewerVoted ? ' voted' : ''}`} onClick={() => voteAnswer(a.id, 1)}>
                  ▲
                </button>
                <span className="v-num">{a.votes}</span>
                <button className="v-btn" onClick={() => voteAnswer(a.id, -1)}>
                  ▼
                </button>
              </div>
              <MarkdownContent text={a.body} />
              <div className="answer-footer">
                <span>
                  Answered by <span className="meta-name">{a.author}</span> <span className="meta-rep">{a.rep} rep</span>
                </span>
                <span>{a.time}</span>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: 'var(--text3)', fontSize: '0.875rem', padding: '0.5rem 0' }}>No answers yet — be the first!</p>
        )}
      </div>

      <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.875rem', color: 'var(--text)' }}>
          Your Answer
        </h3>
        <MarkdownEditor
          id="answerBody"
          value={answerBody}
          onChange={setAnswerBody}
          rows={7}
          placeholder="Write your answer here. Markdown is supported."
          showBlockButtons={false}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-submit" onClick={submitAnswer}>
            <span>Post Answer</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>

      <Toast message={toastMsg} show={toastShow} />
    </>
  );
}
