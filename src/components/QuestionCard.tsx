'use client';

import Link from 'next/link';
import type { Question } from '@/types/scholar';
import { getTagClass } from '@/lib/data';

interface Props {
  q: Question;
  index: number;
  onTagClick: (tag: string) => void;
}

export default function QuestionCard({ q, index, onTagClick }: Props) {
  const excerpt =
    q.body
      .replace(/[*_`#>~[\]]/g, '')
      .trim()
      .substring(0, 115) + '…';
  const hasAccepted = q.answers.some((a) => a.accepted);

  return (
    <Link
      href={`/questions/${q.id}`}
      className={`q-card${q.answered ? ' answered' : ''}`}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="card-accent" />
      <div className="vote-block">
        <div className="vc-votes">{q.votes}</div>
        <div className="vc-lbl">votes</div>
        <div className={`vc-ans${hasAccepted ? ' accepted' : ''}`} style={{ marginTop: '0.4rem' }}>
          <div className="vc-votes">{q.answers.length}</div>
          <div className="vc-lbl">{hasAccepted ? '✓ ans' : 'ans'}</div>
        </div>
      </div>
      <div className="card-body">
        <div className="card-title">{q.title}</div>
        <div className="card-excerpt">{excerpt}</div>
        <div className="card-footer">
          <div className="card-tags">
            {q.tags.map((t) => (
              <span
                key={t}
                className={`ctag ${getTagClass(t)}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onTagClick(t);
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="card-meta">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {q.views}
            <span className="meta-dot">·</span>
            <span className="meta-name">{q.author}</span>
            <span className="meta-rep">{q.authorRep}</span>
            <span className="meta-dot">·</span>
            {q.time}
          </div>
        </div>
      </div>
    </Link>
  );
}
