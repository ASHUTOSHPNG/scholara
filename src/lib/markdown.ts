import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

marked.setOptions({
  breaks: true,
});

export function renderMarkdown(text: string): string {
  let html: string;
  try {
    const result = marked.parse(text || '', { async: false });
    html = typeof result === 'string' ? result : text;
  } catch {
    html = text
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>');
  }
  return DOMPurify.sanitize(html);
}
