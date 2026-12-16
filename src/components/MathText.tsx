import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderFormattedMathHtml(text: string): string {
  if (!text) return '';

  const mathTokens: string[] = [];
  const TOKEN_START = '\uE000MATH_';
  const TOKEN_END = '\uE001';

  // Extract $$...$$ (display) and $...$ (inline) before escaping HTML
  const withPlaceholders = text.replace(
    /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g,
    (match) => {
      const isDisplay = match.startsWith('$$') && match.endsWith('$$') && match.length >= 4;
      const expr = isDisplay ? match.slice(2, -2).trim() : match.slice(1, -1).trim();
      let rendered = '';
      try {
        rendered = katex.renderToString(expr, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false,
        });
      } catch {
        rendered = escapeHtml(match);
      }

      const wrapped = isDisplay
        ? `<span class="block my-2 overflow-x-auto py-1">${rendered}</span>`
        : `<span class="inline-block align-baseline">${rendered}</span>`;

      const idx = mathTokens.length;
      mathTokens.push(wrapped);
      return `${TOKEN_START}${idx}${TOKEN_END}`;
    }
  );

  // Escape remaining plain text, then convert **bold** and newlines
  let html = escapeHtml(withPlaceholders);
  html = html.replace(/\*\*([^\n*]+(?:\*(?!\*)[^\n*]*)*)\*\*/g, '<strong class="font-semibold">$1</strong>');
  html = html.replace(/\r?\n/g, '<br />');

  // Restore rendered KaTeX fragments
  html = html.replace(/\uE000MATH_(\d+)\uE001/g, (_, idxStr: string) => {
    const idx = Number(idxStr);
    return mathTokens[idx] ?? '';
  });

  return html;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const html = useMemo(() => renderFormattedMathHtml(text), [text]);

  return (
    <span
      className={`leading-relaxed break-words ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MathText;
