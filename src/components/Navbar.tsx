'use client';

import { useEffect, useRef, useState } from 'react';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import type { Question } from '@/types/scholar';

interface Props {
  searchQuery: string;
  onSearch: (val: string) => void;
  matches: Question[];
  onSelectResult: (id: string) => void;
  onSignIn: () => void;
  onAsk: () => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  currentUser: { name: string | null | undefined } | null;
}

export default function Navbar({ searchQuery, onSearch, matches, onSelectResult, onSignIn, onAsk, searchInputRef, currentUser }: Props) {

  const [dismissed, setDismissed] = useState(false);
  const dropdownOpen = Boolean(searchQuery) && matches.length > 0 && !dismissed;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setDismissed(true);
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="navbar" style={{ borderBottomColor: scrolled ? 'var(--border2)' : 'var(--border)' }}>
      <div className="nav-inner">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">
            Schol<em>ar</em>
          </span>
        </div>
        <div className="nav-search-wrap" ref={wrapRef}>
          <div className="nav-search">
            <svg className="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              id="globalSearch"
              placeholder="Search questions, tags, subjects…"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => {
                setDismissed(false);
                onSearch(e.target.value);
              }}
            />
            <kbd className="search-kbd">/</kbd>
          </div>
          <div className={`search-dropdown${dropdownOpen ? ' open' : ''}`}>
            {matches.slice(0, 5).map((q) => (
              <div
                className="sd-item"
                key={q.id}
                onClick={() => {
                  onSelectResult(q.id);
                  setDismissed(true);
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text3)', flexShrink: 0 }}>
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.title}</span>
                <span className="sd-tag">{q.tags[0]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="nav-right">
          {currentUser ? (
            <button
              className="nav-btn"
              title="Sign out"
              onClick={async () => {
                await signOut({ redirect: false });
                router.refresh();
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {currentUser.name || 'Sign Out'}
            </button>
          ) : (
            <button className="nav-btn" onClick={onSignIn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Sign In
            </button>
          )}
          <button className="btn-ask" onClick={onAsk}>
            <span className="plus-icon">+</span> Ask Question
          </button>
        </div>
      </div>
    </nav>
  );
}
