'use client';

import { useState } from 'react';
import Modal from './Modal';
import MarkdownEditor from './MarkdownEditor';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, body: string, tagsRaw: string) => void;
}

export default function AskModal({ open, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');

  function handleSubmit() {
    onSubmit(title, body, tags);
  }

  function handleClose() {
    onClose();
  }

  return (
    <Modal id="askModal" open={open} onClose={handleClose} size="large" icon="✦" title="Ask a Question">
      <div className="form-group">
        <label className="form-label">
          Question Title <span className="req">*</span>
        </label>
        <input
          type="text"
          className="form-input"
          id="qTitle"
          placeholder="e.g. How do I solve a quadratic using the quadratic formula?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="form-hint">Be specific and imagine you&apos;re asking a professor.</div>
      </div>

      <div className="form-group">
        <label className="form-label">
          Detailed Description <span className="req">*</span>
        </label>
        <MarkdownEditor id="askBody" value={body} onChange={setBody} rows={9} placeholder="Describe your problem. Markdown is supported." />
      </div>

      <div className="form-group">
        <label className="form-label">Tags</label>
        <input
          type="text"
          className="form-input"
          id="qTags"
          placeholder="mathematics, calculus, integration (comma-separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <div className="form-hint">Up to 5 subject tags.</div>
      </div>

      <div className="modal-actions">
        <button className="btn-cancel" onClick={handleClose}>
          Cancel
        </button>
        <button className="btn-submit" onClick={handleSubmit}>
          <span>Post Question</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </Modal>
  );
}
