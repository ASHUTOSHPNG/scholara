'use client';

import { useRef, useState } from 'react';
import MarkdownContent from './MarkdownContent';

interface Props {
  id: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  placeholder?: string;
  showBlockButtons?: boolean;
}

export default function MarkdownEditor({
  id,
  value,
  onChange,
  rows = 9,
  placeholder = 'Write here. Markdown is supported.',
  showBlockButtons = true,
}: Props) {
  const [preview, setPreview] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  function insertMd(before: string, after: string) {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    const sel = value.substring(s, e);
    const next = value.substring(0, s) + before + sel + after + value.substring(e);
    onChange(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(s + before.length, s + before.length + sel.length);
    });
  }

  return (
    <div className="editor-wrap" style={{ marginBottom: '0.75rem' }}>
      <div className="editor-toolbar">
        <button type="button" className="tb-btn" onClick={() => insertMd('**', '**')}>
          <b>B</b>
        </button>
        <button type="button" className="tb-btn" onClick={() => insertMd('*', '*')}>
          <i>I</i>
        </button>
        <button type="button" className="tb-btn tb-mono" onClick={() => insertMd('`', '`')}>
          {'</>'}
        </button>
        <div className="tb-sep" />
        <button type="button" className="tb-btn" onClick={() => insertMd('\n```\n', '\n```\n')}>
          ⊞
        </button>
        <button type="button" className="tb-btn" onClick={() => insertMd('> ', '')}>
          ❝
        </button>
        {showBlockButtons && (
          <>
            <button type="button" className="tb-btn" onClick={() => insertMd('## ', '')}>
              H
            </button>
            <button type="button" className="tb-btn" onClick={() => insertMd('- ', '')}>
              ≡
            </button>
          </>
        )}
        <div className="tb-sep" />
        <button
          type="button"
          className="tb-btn tb-preview"
          style={preview ? { color: 'var(--teal)' } : undefined}
          onClick={() => setPreview((p) => !p)}
        >
          {preview ? 'Edit' : 'Preview'}
        </button>
      </div>

      {preview ? (
        <MarkdownContent text={value || '*Nothing to preview yet.*'} className="md-preview" />
      ) : (
        <textarea
          ref={taRef}
          className="form-textarea"
          id={id}
          rows={rows}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
