'use client';
import type { Exercise } from '@/types';
import { KaTeXRenderer } from '@/components/atoms/KaTeXRenderer';

interface ExerciseCardProps {
  exercise: Exercise;
  onAnswer: (selectedIndex: number) => void;
  showFeedback?: boolean;
  selectedIndex?: number;
  disabled?: boolean;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function getOptionStyles(
  optionIndex: number,
  selectedIndex: number | undefined,
  correctIndex: number,
  showFeedback: boolean,
): React.CSSProperties {
  if (!showFeedback || selectedIndex === undefined) {
    return {
      background: 'var(--surface-raised)',
      border: '1px solid var(--border)',
      color: 'var(--text-secondary)',
    };
  }
  if (optionIndex === correctIndex) {
    return {
      background: 'var(--success-subtle)',
      border: '1px solid rgba(34,197,94,0.4)',
      color: '#4ade80',
    };
  }
  if (optionIndex === selectedIndex) {
    return {
      background: 'var(--error-subtle)',
      border: '1px solid rgba(239,68,68,0.4)',
      color: '#f87171',
    };
  }
  return {
    background: 'var(--surface)',
    border: '1px solid var(--border-subtle)',
    color: 'var(--text-muted)',
    opacity: 0.6,
  };
}

export function ExerciseCard({
  exercise,
  onAnswer,
  showFeedback = false,
  selectedIndex,
  disabled = false,
}: ExerciseCardProps) {
  return (
    <div
      className="flex flex-col gap-5 rounded-2xl p-6"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Question */}
      <div>
        <p
          className="text-base leading-relaxed"
          style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-lora)' }}
        >
          {exercise.question}
        </p>
        {exercise.katexExpression && (
          <div
            className="mt-3 rounded-xl px-4 py-3"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)' }}
          >
            <KaTeXRenderer expression={exercise.katexExpression} block />
          </div>
        )}
      </div>

      {/* Options */}
      <div className="flex flex-col gap-2">
        {exercise.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={disabled || showFeedback}
            className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-150 focus:outline-none"
            style={{
              ...getOptionStyles(index, selectedIndex, exercise.correctIndex, showFeedback),
              cursor: disabled || showFeedback ? 'default' : 'pointer',
            }}
          >
            <span
              className="mr-3 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {OPTION_LABELS[index]}
            </span>
            {option}
          </button>
        ))}
      </div>

      {/* Explanation */}
      {showFeedback && (
        <div
          className="rounded-xl px-4 py-3 text-sm leading-relaxed"
          style={{
            background: 'var(--accent-subtle)',
            border: '1px solid rgba(99,102,241,0.2)',
            color: 'var(--text-secondary)',
          }}
        >
          <div className="flex flex-col gap-2">
          {exercise.conceptRef && (
            <span
              className="self-start rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
              style={{ background: 'var(--accent-subtle)', color: 'var(--accent-light)', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              {exercise.conceptRef}
            </span>
          )}
          <p>
            <span className="font-semibold" style={{ color: 'var(--accent-light)' }}>
              Explicación:{' '}
            </span>
            {exercise.explanation}
          </p>
          </div>
        </div>
      )}
    </div>
  );
}
