'use client';

import { useEffect, useRef } from 'react';
import hljs from 'highlight.js';
import { renderMarkdown } from '@/lib/markdown';

export default function MarkdownContent({ text, className = 'md-content' }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.querySelectorAll('pre code').forEach((block) => {
      hljs.highlightElement(block as HTMLElement);
    });
  }, [text]);

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(text) }}
    />
  );
}
