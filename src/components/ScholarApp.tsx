'use client';

import { startTransition, useMemo, useOptimistic, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { FilterType, Question, SortType } from '@/types/scholar';
import { createQuestionAction } from '@/app/actions';
import Navbar from './Navbar';
import Hero from './Hero';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import QuestionCard from './QuestionCard';
import AskModal from './AskModal';
import LoginModal from './LoginModal';
import Toast from './Toast';

function score(q: Question) {
  return q.votes * 3 + q.answers.length * 5 + q.views * 0.1;
}

const FILTER_TITLES: Record<FilterType, string> = {
  all: 'All Questions',
  unanswered: 'Unanswered Questions',
  answered: 'Solved Questions',
  hot: 'Trending 🔥',
};

function addQuestionReducer(state: Question[], question: Question): Question[] {
  return [question, ...state];
}

export default function ScholarApp({
  initialQuestions,
  currentUser,
}: {
  initialQuestions: Question[];
  currentUser: { name: string | null | undefined } | null;
}) {
  const router = useRouter();
  const [questions, addOptimisticQuestion] = useOptimistic(initialQuestions, addQuestionReducer);

  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const [askOpen, setAskOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  function toast(msg: string) {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 3000);
  }

  const filteredList = useMemo(() => {
    let list = [...questions];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q) ||
          item.tags.some((t) => t.includes(q))
      );
    }
    if (filter === 'unanswered') list = list.filter((q) => !q.answered);
    if (filter === 'answered') list = list.filter((q) => q.answered);
    if (filter === 'hot') list = list.sort((a, b) => score(b) - score(a));
    if (sort === 'votes') list = [...list].sort((a, b) => b.votes - a.votes);
    if (sort === 'answers') list = [...list].sort((a, b) => b.answers.length - a.answers.length);
    return list;
  }, [questions, searchQuery, filter, sort]);

  const searchMatches = useMemo(() => {
    if (!searchQuery) return [];
    const q = searchQuery.toLowerCase();
    return questions.filter((item) => item.title.toLowerCase().includes(q) || item.tags.some((t) => t.includes(q)));
  }, [questions, searchQuery]);

  const unansweredCount = questions.filter((q) => !q.answered).length;
  const totalAnswers = questions.reduce((s, q) => s + q.answers.length, 0);

  const pageTitle = searchQuery ? `Results for "${searchQuery}"` : FILTER_TITLES[filter];

  function handleFilter(type: FilterType) {
    setFilter(type);
    setSearchQuery('');
  }

  function handleTagClick(tag: string) {
    setSearchQuery(tag);
    setFilter('all');
  }

  function handleAskClick() {
    if (!currentUser) {
      setLoginOpen(true);
      toast('Please sign in to ask a question');
      return;
    }
    setAskOpen(true);
  }

  function submitQuestion(title: string, body: string, tagsRaw: string) {
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle) {
      toast('⚠ Please enter a title');
      return;
    }
    if (cleanBody.length < 20) {
      toast('⚠ Body needs at least 20 characters');
      return;
    }
    const tags = tagsRaw.trim()
      ? tagsRaw.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 5)
      : ['general'];

    setAskOpen(false);
    startTransition(async () => {
      addOptimisticQuestion({
        id: `temp-${Date.now()}`,
        title: cleanTitle,
        body: cleanBody,
        tags,
        votes: 0,
        views: 1,
        answers: [],
        author: currentUser?.name || 'You',
        authorRep: 1,
        time: 'just now',
        answered: false,
      });
      const res = await createQuestionAction(cleanTitle, cleanBody, tagsRaw);
      if (!res.ok) {
        toast(`⚠ ${res.error}`);
        return;
      }
      toast('✦ Question posted!');
      router.refresh();
    });
  }

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        matches={searchMatches}
        onSelectResult={(id) => router.push(`/questions/${id}`)}
        onSignIn={() => setLoginOpen(true)}
        onAsk={handleAskClick}
        searchInputRef={searchInputRef}
        currentUser={currentUser}
      />

      <Hero questionCount={questions.length} answerCount={totalAnswers} />

      <div className="layout">
        <LeftSidebar currentFilter={filter} unansweredCount={unansweredCount} onFilter={handleFilter} onTagClick={handleTagClick} />

        <main className="main">
          <div className="main-toolbar">
            <div className="toolbar-left">
              <h2 className="page-title">{pageTitle}</h2>
              <span className="q-count">
                {filteredList.length} question{filteredList.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="toolbar-right">
              <div className="sort-group">
                <button className={`sort-btn${sort === 'newest' ? ' active' : ''}`} onClick={() => setSort('newest')}>
                  Newest
                </button>
                <button className={`sort-btn${sort === 'votes' ? ' active' : ''}`} onClick={() => setSort('votes')}>
                  Top Voted
                </button>
                <button className={`sort-btn${sort === 'answers' ? ' active' : ''}`} onClick={() => setSort('answers')}>
                  Most Answered
                </button>
              </div>
            </div>
          </div>

          <div className="question-list">
            {filteredList.length ? (
              filteredList.map((q, idx) => <QuestionCard key={q.id} q={q} index={idx} onTagClick={handleTagClick} />)
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>No questions found</h3>
                <p>Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </main>

        <RightSidebar onTagClick={handleTagClick} />
      </div>

      <AskModal key={askOpen ? 'open' : 'closed'} open={askOpen} onClose={() => setAskOpen(false)} onSubmit={submitQuestion} />

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      <Toast message={toastMsg} show={toastShow} />
    </>
  );
}
