'use client';

import { LEADERBOARD, TRENDING, ACTIVITY } from '@/lib/data';

const RANK_CLASSES = ['gold-rank', 'silver-rank', 'bronze-rank'];

export default function RightSidebar({ onTagClick }: { onTagClick: (tag: string) => void }) {
  const max = Math.max(...TRENDING.map((t) => t.count));

  return (
    <aside className="sidebar-right">
      <div className="widget">
        <div className="widget-title">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          Top Contributors
        </div>
        <div className="leaderboard">
          {LEADERBOARD.map((u, i) => (
            <div className="lb-item" key={u.name}>
              <span className={`lb-rank ${RANK_CLASSES[i] || ''}`}>{i + 1}</span>
              <div className="lb-avatar">{u.initials}</div>
              <span className="lb-name">{u.name}</span>
              <span className="lb-rep">{u.rep.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="widget">
        <div className="widget-title">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Hot Tags
        </div>
        <div className="trending-list">
          {TRENDING.map((t) => (
            <div className="tt-item" key={t.tag} onClick={() => onTagClick(t.tag)}>
              <span className={t.cls} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                {t.tag}
              </span>
              <div className="tt-bar-wrap">
                <div className="tt-bar-bg">
                  <div className="tt-bar" style={{ width: `${((t.count / max) * 100).toFixed(0)}%` }} />
                </div>
              </div>
              <span className="tt-count">{t.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="widget">
        <div className="widget-title">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Recent Activity
        </div>
        <div className="activity-feed">
          {ACTIVITY.map((a, i) => (
            <div className="af-item" key={i} dangerouslySetInnerHTML={{ __html: `${a.text}<span class="af-time">${a.time}</span>` }} />
          ))}
        </div>
      </div>
    </aside>
  );
}
