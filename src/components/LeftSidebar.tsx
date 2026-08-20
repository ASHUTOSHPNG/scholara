'use client';

import type { FilterType } from '@/types/scholar';

interface Props {
  currentFilter: FilterType;
  unansweredCount: number;
  onFilter: (type: FilterType) => void;
  onTagClick: (tag: string) => void;
}

const SUBJECTS: { tag: string; cls: string; label: string }[] = [
  { tag: 'mathematics', cls: 'stag math', label: '∑ Mathematics' },
  { tag: 'physics', cls: 'stag physics', label: '⚛ Physics' },
  { tag: 'computer-science', cls: 'stag cs', label: '⌨ CS' },
  { tag: 'chemistry', cls: 'stag chem', label: '⚗ Chemistry' },
  { tag: 'biology', cls: 'stag bio', label: '🧬 Biology' },
  { tag: 'english', cls: 'stag eng', label: '📚 English' },
];

export default function LeftSidebar({ currentFilter, unansweredCount, onFilter, onTagClick }: Props) {
  return (
    <aside className="sidebar-left">
      <div className="sb-section">
        <div className="sb-label">Browse</div>
        <div className={`sb-link${currentFilter === 'all' ? ' active' : ''}`} onClick={() => onFilter('all')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
          All Questions
        </div>
        <div
          className={`sb-link${currentFilter === 'unanswered' ? ' active' : ''}`}
          onClick={() => onFilter('unanswered')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          Unanswered
          <span className="sb-badge">{unansweredCount}</span>
        </div>
        <div className={`sb-link${currentFilter === 'answered' ? ' active' : ''}`} onClick={() => onFilter('answered')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Solved
        </div>
        <div className={`sb-link${currentFilter === 'hot' ? ' active' : ''}`} onClick={() => onFilter('hot')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z" />
          </svg>
          Trending 🔥
        </div>
      </div>

      <div className="sb-section">
        <div className="sb-label">Subjects</div>
        <div className="subject-tags">
          {SUBJECTS.map((s) => (
            <span key={s.tag} className={s.cls} onClick={() => onTagClick(s.tag)}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <div className="sb-section">
        <div className="sb-label">Your Activity</div>
        <div className="activity-card">
          <div className="act-row">
            <span>Questions</span>
            <span className="act-val">0</span>
          </div>
          <div className="act-row">
            <span>Answers</span>
            <span className="act-val">0</span>
          </div>
          <div className="act-row">
            <span>Reputation</span>
            <span className="act-val gold">1</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
