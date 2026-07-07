'use client';
import { useState } from 'react';
import type { WorkedExample } from '@/types';
import { KaTeXRenderer } from '@/components/atoms/KaTeXRenderer';

interface WorkedExampleCardProps {
  example: WorkedExample;
  onContinue: () => void;
}

export function WorkedExampleCard({ example, onContinue }: WorkedExampleCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const allStepsShown = revealed && stepIndex >= example.steps.length - 1;
  const visibleSteps = revealed ? example.steps.slice(0, stepIndex + 1) : [];

  return (
    <div className="flex flex-col gap-5">
      {/* Problem statement */}
      <div
        className="rounded-2xl p-5"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#fbbf24' }}>
          Ejemplo resuelto
        </p>
        <p
          className="text-base leading-relaxed"
          style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-lora)' }}
        >
          {example.problem}
        </p>
        {example.katexExpression && (
          <div
            className="mt-3 rounded-xl px-4 py-3"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)' }}
          >
            <KaTeXRenderer expression={example.katexExpression} block />
          </div>
        )}
      </div>

      {/* Reveal */}
      {!revealed && (
        <button
          onClick={() => { setRevealed(true); setStepIndex(0); }}
          className="w-full rounded-xl py-3 text-sm font-semibold transition-colors duration-150 focus:outline-none"
          style={{
            background: 'rgba(251,191,36,0.08)',
            border: '1px solid rgba(251,191,36,0.25)',
            color: '#fbbf24',
          }}
        >
          Revelar solución
        </button>
      )}

      {/* Steps */}
      {revealed && (
        <ol className="flex flex-col gap-2">
          {visibleSteps.map((step, index) => (
            <li
              key={index}
              className="rounded-xl p-4"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 shrink-0 h-5 w-5 rounded flex items-center justify-center text-[10px] font-bold"
                  style={{ background: 'var(--accent-subtle)', color: 'var(--accent-light)', fontFamily: 'var(--font-mono)' }}
                >
                  {index + 1}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-lora)' }}>
                    {step.explanation}
                  </p>
                  {step.conceptRef && (
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                      style={{ background: 'var(--accent-subtle)', color: 'var(--accent-light)' }}
                    >
                      {step.conceptRef}
                    </span>
                  )}
                </div>
              </div>
              {step.expression && (
                <div
                  className="ml-8 mt-2 rounded-lg px-3 py-2"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <KaTeXRenderer expression={step.expression} block />
                </div>
              )}
            </li>
          ))}
        </ol>
      )}

      {/* Next step */}
      {revealed && !allStepsShown && (
        <button
          onClick={() => setStepIndex(i => Math.min(i + 1, example.steps.length - 1))}
          className="w-full rounded-xl py-3 text-sm font-semibold transition-colors duration-150 focus:outline-none"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
        >
          Siguiente paso ({stepIndex + 1}/{example.steps.length}) →
        </button>
      )}

      {/* Conclusion */}
      {allStepsShown && (
        <div
          className="rounded-2xl px-5 py-4"
          style={{ background: 'var(--success-subtle)', border: '1px solid rgba(34,197,94,0.25)' }}
        >
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4ade80' }}>
            Resultado
          </p>
          <p className="text-sm font-medium" style={{ color: '#86efac', fontFamily: 'var(--font-mono)' }}>
            {example.conclusion}
          </p>
        </div>
      )}

      {allStepsShown && (
        <button
          onClick={onContinue}
          className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-colors duration-150 focus:outline-none"
          style={{ background: 'var(--accent)' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Ahora lo intento yo →
        </button>
      )}
    </div>
  );
}
