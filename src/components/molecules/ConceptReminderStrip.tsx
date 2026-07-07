'use client';
import { useState } from 'react';
import type { LessonConcept } from '@/types';
import { KaTeXRenderer } from '@/components/atoms/KaTeXRenderer';

interface ConceptReminderStripProps {
  concept: LessonConcept;
}

export function ConceptReminderStrip({ concept }: ConceptReminderStripProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="rounded-2xl"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Toggle button */}
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between px-5 py-3 text-left focus:outline-none"
      >
        <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {isExpanded ? 'Ocultar conceptos clave' : 'Ver conceptos clave'}
        </span>
        <span
          className={`text-xs transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          style={{ color: 'var(--text-muted)' }}
        >
          ▼
        </span>
      </button>

      {/* Expandable region */}
      <div
        aria-hidden={!isExpanded}
        className={`overflow-hidden transition-[max-height] duration-300 ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}
      >
        <div className="flex flex-col gap-4 px-5 pb-5">
          {/* Formula */}
          {concept.formula && (
            <div
              className="rounded-xl px-4 py-3"
              style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(99,102,241,0.2)' }}
            >
              <KaTeXRenderer expression={concept.formula} block />
            </div>
          )}

          {/* Key points */}
          <ul className="flex flex-col gap-2">
            {concept.keyPoints.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className="mt-0.5 shrink-0 h-4 w-4 rounded flex items-center justify-center text-[10px] font-bold"
                  style={{ background: 'var(--accent-subtle)', color: 'var(--accent-light)', fontFamily: 'var(--font-mono)' }}
                >
                  {index + 1}
                </span>
                <span style={{ fontFamily: 'var(--font-lora)' }}>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
