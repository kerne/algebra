'use client';
import { useState } from 'react';
import type { LessonConcept } from '@/types';
import { KaTeXRenderer } from '@/components/atoms/KaTeXRenderer';

interface ConceptCardProps {
  concept: LessonConcept;
  onContinue: () => void;
}

export function ConceptCard({ concept, onContinue }: ConceptCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      {/* Summary — serif for reading comfort */}
      <p
        className="text-base leading-[1.8]"
        style={{ fontFamily: 'var(--font-lora)', color: 'var(--text-secondary)', fontStyle: 'italic' }}
      >
        {concept.summary}
      </p>

      {/* Key points */}
      <div
        className="rounded-2xl p-5"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          Puntos clave
        </p>
        <ul className="flex flex-col gap-3">
          {concept.keyPoints.map((point, index) => (
            <li key={index} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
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

      {/* Extended explanation — collapsible "Leer más / Leer menos" */}
      {concept.extendedExplanation && (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="self-start text-sm font-semibold focus:outline-none"
            style={{ color: 'var(--accent-light)' }}
          >
            {isExpanded ? 'Mostrar menos ↑' : 'Profundizar: intuición, estrategia y conexiones ↓'}
          </button>
          <div
            className={`overflow-hidden transition-[max-height] duration-500 ${isExpanded ? 'max-h-[4000px]' : 'max-h-0'}`}
          >
            <div className="flex flex-col gap-3">
              {concept.extendedExplanation.split('\n\n').map((paragraph, i) => (
                <p
                  key={i}
                  className="text-sm leading-[1.8]"
                  style={{ fontFamily: 'var(--font-lora)', color: 'var(--text-secondary)' }}
                >
                  {paragraph}
                </p>
              ))}

              {/* Intuition — the deep "why" an expert holds */}
              {concept.intuition && (
                <div
                  className="mt-2 rounded-2xl p-5"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-light)' }}>
                    La intuición profunda
                  </p>
                  {concept.intuition.split('\n\n').map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm leading-[1.8] [&:not(:last-child)]:mb-3"
                      style={{ fontFamily: 'var(--font-lora)', color: 'var(--text-secondary)' }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* Strategy — when to use which technique */}
              {concept.strategy && concept.strategy.length > 0 && (
                <div
                  className="mt-2 rounded-2xl p-5"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                    Estrategia: cómo atacar el problema
                  </p>
                  <ol className="flex flex-col gap-3">
                    {concept.strategy.map((step, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span
                          className="mt-0.5 shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                          style={{ background: 'var(--accent)', color: '#fff', fontFamily: 'var(--font-mono)' }}
                        >
                          {index + 1}
                        </span>
                        <span style={{ fontFamily: 'var(--font-lora)' }}>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Connections — links to other topics */}
              {concept.connections && concept.connections.length > 0 && (
                <div
                  className="mt-2 rounded-2xl p-5"
                  style={{ background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.18)' }}
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#34d399' }}>
                    Conexiones con otros temas
                  </p>
                  <ul className="flex flex-col gap-2">
                    {concept.connections.map((link, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-lora)' }}
                      >
                        <span className="mt-0.5 shrink-0 text-[13px]" style={{ color: '#34d399' }}>
                          ↔
                        </span>
                        {link}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Mastery check — deep-understanding self-assessment */}
              {concept.masteryCheck && concept.masteryCheck.length > 0 && (
                <div
                  className="mt-2 rounded-2xl p-5"
                  style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.18)' }}
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#c084fc' }}>
                    ¿Ya lo dominás? Preguntate
                  </p>
                  <ul className="flex flex-col gap-2">
                    {concept.masteryCheck.map((q, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-lora)' }}
                      >
                        <span className="mt-0.5 shrink-0 text-[13px]" style={{ color: '#c084fc' }}>
                          ✦
                        </span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Common errors — always visible when present */}
      {concept.commonErrors && concept.commonErrors.length > 0 && (
        <div
          className="rounded-2xl p-5"
          style={{
            background: 'rgba(251,191,36,0.06)',
            border: '1px solid rgba(251,191,36,0.2)',
          }}
        >
          <p
            className="mb-3 text-[11px] font-semibold uppercase tracking-widest"
            style={{ color: 'var(--text-muted)' }}
          >
            Errores comunes
          </p>
          <ul className="flex flex-col gap-2">
            {concept.commonErrors.map((error, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-lora)' }}
              >
                <span className="mt-0.5 shrink-0 text-[14px]" style={{ color: '#fbbf24' }}>
                  ⚠
                </span>
                {error}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Formula */}
      {concept.formula && (
        <div
          className="rounded-2xl px-6 py-5"
          style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-light)' }}>
            Fórmula clave
          </p>
          <KaTeXRenderer expression={concept.formula} block />
        </div>
      )}

      <button
        onClick={onContinue}
        className="w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-colors duration-150 focus:outline-none"
        style={{ background: 'var(--accent)' }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
      >
        Ver ejemplo resuelto →
      </button>
    </div>
  );
}
