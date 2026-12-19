'use client';

import React from 'react';
import { MathText } from '@/components/MathText';

interface MarkdownRendererProps {
  markdown: string;
}

function renderInlineSegments(text: string): React.ReactNode[] {
  // Tokenize inline math ($...$), bold (**...**), and inline code (`...`)
  const tokenRegex = /(\$[^$\n]+\$|\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return (
        <MathText
          key={idx}
          formula={part.slice(1, -1)}
          className="mx-0.5 text-cyan-200"
        />
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MarkdownRenderer({ markdown }: MarkdownRendererProps) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Block math $$...$$ (single line or multi-line)
    if (line.startsWith('$$')) {
      if (line.endsWith('$$') && line.length > 4) {
        const formula = line.slice(2, -2).trim();
        elements.push(
          <div
            key={`math_${i}`}
            className="my-3 rounded-2xl border border-cyan-400/20 bg-[#080c19] px-4 py-3 text-center text-cyan-200"
          >
            <MathText formula={formula} displayMode />
          </div>,
        );
        i += 1;
        continue;
      }

      const buf: string[] = [line.slice(2)];
      i += 1;
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        buf.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) {
        buf.push(lines[i].trim().slice(0, -2));
        i += 1;
      }
      elements.push(
        <div
          key={`math_blk_${i}`}
          className="my-3 rounded-2xl border border-cyan-400/20 bg-[#080c19] px-4 py-3 text-center text-cyan-200"
        >
          <MathText formula={buf.join('\n').trim()} displayMode />
        </div>,
      );
      continue;
    }

    // Horizontal divider ---
    if (line === '---' || line === '***') {
      elements.push(<hr key={`hr_${i}`} className="my-4 border-white/10" />);
      i += 1;
      continue;
    }

    // Headings
    if (line.startsWith('#### ')) {
      elements.push(
        <h5 key={`h4_${i}`} className="mt-4 font-display text-sm font-bold text-violet-200">
          {renderInlineSegments(line.slice(5))}
        </h5>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h4 key={`h3_${i}`} className="mt-5 font-display text-base font-bold text-cyan-200">
          {renderInlineSegments(line.slice(4))}
        </h4>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h3
          key={`h2_${i}`}
          className="mt-6 border-b border-white/10 pb-2 font-display text-lg font-extrabold text-white"
        >
          {renderInlineSegments(line.slice(3))}
        </h3>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith('# ')) {
      elements.push(
        <h2 key={`h1_${i}`} className="mt-4 font-display text-xl font-extrabold text-white">
          {renderInlineSegments(line.slice(2))}
        </h2>,
      );
      i += 1;
      continue;
    }

    // Blockquote / Callout
    if (line.startsWith('> ')) {
      const quotes: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quotes.push(lines[i].trim().slice(2));
        i += 1;
      }
      elements.push(
        <div
          key={`q_${i}`}
          className="my-3 rounded-2xl border-l-4 border-amber-400 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed text-amber-100"
        >
          {quotes.map((q, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
              {renderInlineSegments(q)}
            </p>
          ))}
        </div>,
      );
      continue;
    }

    // Bullet list (including multi-space "*   item" used in tai_lieu_markdown/*.md)
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      elements.push(
        <ul key={`ul_${i}`} className="my-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineSegments(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i += 1;
      }
      elements.push(
        <ol key={`ol_${i}`} className="my-2.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineSegments(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={`p_${i}`} className="my-2.5 text-sm leading-relaxed text-slate-300">
        {renderInlineSegments(line)}
      </p>,
    );
    i += 1;
  }

  return <div className="space-y-1">{elements}</div>;
}
