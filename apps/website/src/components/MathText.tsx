'use client';

import katex from 'katex';
import { useMemo } from 'react';

interface MathTextProps {
  formula: string;
  displayMode?: boolean;
  className?: string;
}

export function MathText({ formula, displayMode = false, className = '' }: MathTextProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(formula, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return formula;
    }
  }, [formula, displayMode]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
