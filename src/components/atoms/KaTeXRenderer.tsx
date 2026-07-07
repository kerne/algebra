'use client';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface KaTeXRendererProps {
  expression: string;
  block?: boolean;
}

export function KaTeXRenderer({ expression, block = false }: KaTeXRendererProps) {
  try {
    if (block) {
      return <BlockMath math={expression} />;
    }
    return <InlineMath math={expression} />;
  } catch {
    // Graceful fallback: show raw expression when KaTeX fails to parse
    return (
      <code className="rounded bg-neutral-800 px-1 py-0.5 font-mono text-sm text-neutral-300">
        {expression}
      </code>
    );
  }
}
