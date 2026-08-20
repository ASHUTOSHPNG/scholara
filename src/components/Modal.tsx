'use client';

import { ReactNode } from 'react';

interface Props {
  id: string;
  open: boolean;
  onClose: () => void;
  size?: 'sm' | 'large' | 'xl';
  icon: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}

export default function Modal({ id, open, onClose, size, icon, title, children }: Props) {
  const sizeClass = size === 'sm' ? 'modal-sm' : size === 'xl' ? 'modal-xl' : size === 'large' ? 'modal-large' : '';
  return (
    <div
      className={`modal-overlay${open ? ' open' : ''}`}
      id={id}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`modal ${sizeClass}`}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-icon">{icon}</div>
            <h2>{title}</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
