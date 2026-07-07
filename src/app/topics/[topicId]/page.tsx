'use client';
import { use } from 'react';
import { useRouter } from 'next/navigation';
import { TOPIC_MAP } from '@/data/topics';
import { LESSON_CONCEPT_MAP } from '@/data/lessons';
import { useTopicProgress, useAllProgress } from '@/hooks/useDexie';
import { MasteryBadge } from '@/components/atoms/MasteryBadge';
import { TOPIC_VISUALIZATION_MAP } from '@/data/visualizations';
import { VisualizationSection } from '@/components/organisms/VisualizationSection';

interface TopicDetailPageProps {
  params: Promise<{ topicId: string }>;
}

const GROUP_LABELS: Record<string, string> = {
  fundamentos: 'Fundamentos',
  ecuaciones: 'Ecuaciones',
  'potencias-raices': 'Potencias y Raíces',
  'funciones-progresiones': 'Funciones y Progresiones',
  combinatoria: 'Combinatoria',
  'algebra-avanzada': 'Álgebra Avanzada',
  'geometria-analitica': 'Geometría Analítica',
};

export default function TopicDetailPage({ params }: TopicDetailPageProps) {
  const { topicId } = use(params);
  const router = useRouter();
  const topic = TOPIC_MAP.get(topicId);
  const progress = useTopicProgress(topicId);
  const allProgress = useAllProgress();

  if (!topic) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-neutral-400">Tema no encontrado.</p>
        <button
          onClick={() => router.push('/topics')}
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          Volver a temas
        </button>
      </main>
    );
  }

  const lessonConcept = LESSON_CONCEPT_MAP.get(topicId);
  const viz = TOPIC_VISUALIZATION_MAP.get(topicId);

  const masteredIds = new Set((allProgress ?? []).filter((p) => p.status === 'mastered').map((p) => p.topicId));
  const allPrereqsMet = topic.prerequisiteIds.every((id) => masteredIds.has(id));
  const currentStatus = progress?.status ?? (allPrereqsMet ? 'available' : 'locked');
  const isLocked = currentStatus === 'locked';

  // Prerequisite topics (for locked state)
  const missingPrereqs = topic.prerequisiteIds.filter((prereqId) => {
    // we show them regardless so the user knows what to unlock
    return TOPIC_MAP.has(prereqId);
  });

  return (
    <main className="flex flex-col gap-6 py-6">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-300"
        aria-label="Volver"
      >
        ← Volver
      </button>

      {/* Header */}
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          {GROUP_LABELS[topic.group] ?? topic.group}
        </p>
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-neutral-100">{topic.title}</h1>
          <MasteryBadge status={currentStatus} />
        </div>
      </header>

      {/* Stats */}
      {progress && (
        <section
          className="grid grid-cols-3 gap-3"
          aria-label="Estadísticas del tema"
        >
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 text-center">
            <p className="text-xl font-bold text-neutral-100">
              {progress.totalAttempted}
            </p>
            <p className="mt-0.5 text-xs text-neutral-500">intentos</p>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 text-center">
            <p className="text-xl font-bold text-neutral-100">
              {progress.totalCorrect}
            </p>
            <p className="mt-0.5 text-xs text-neutral-500">correctas</p>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 text-center">
            <p className="text-xl font-bold text-neutral-100">
              {progress.consecutiveCorrect}
            </p>
            <p className="mt-0.5 text-xs text-neutral-500">seguidas</p>
          </div>
        </section>
      )}

      {/* Locked state — show prerequisites */}
      {isLocked && missingPrereqs.length > 0 && (
        <section
          className="rounded-xl border border-neutral-700 bg-neutral-900 p-4"
          aria-labelledby="prereq-heading"
        >
          <h2
            id="prereq-heading"
            className="mb-2 text-sm font-semibold text-neutral-400"
          >
            Primero dominá:
          </h2>
          <ul className="flex flex-col gap-2">
            {missingPrereqs.map((prereqId) => {
              const prereq = TOPIC_MAP.get(prereqId);
              return prereq ? (
                <li key={prereqId}>
                  <button
                    onClick={() => router.push(`/topics/${prereqId}`)}
                    className="text-sm text-blue-400 hover:text-blue-300"
                  >
                    → {prereq.title}
                  </button>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      )}

      {/* Study CTA */}
      {!isLocked && (
        <button
          onClick={() =>
            router.push(`/session?topicId=${encodeURIComponent(topicId)}`)
          }
          className="w-full rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Estudiar con Pomodoro
        </button>
      )}

      {/* Visualization */}
      {viz && !isLocked && (
        <VisualizationSection topicId={topicId} viz={viz} />
      )}

      {/* Content preview */}
      <section aria-labelledby="content-heading">
        <h2
          id="content-heading"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
        >
          Vista previa del contenido
        </h2>
        <ul className="flex flex-col gap-2">
          {/* Concept summary */}
          {lessonConcept && (
            <li className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-4">
              <p className="text-sm font-semibold text-blue-400">Concepto</p>
              <p className="mt-1 text-base text-neutral-300">
                {lessonConcept.summary}
              </p>
            </li>
          )}
          {/* Examples */}
          <li className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-4">
            <p className="text-sm font-semibold text-amber-400">Ejemplos resueltos</p>
            <p className="mt-1 text-base text-neutral-400">
              2 ejemplos paso a paso con solución guiada
            </p>
          </li>
          {/* Exercises */}
          <li className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-4">
            <p className="text-sm font-semibold text-green-400">Práctica y quiz</p>
            <p className="mt-1 text-base text-neutral-400">
              2 ejercicios de práctica + 5 preguntas de verificación por sesión
            </p>
          </li>
        </ul>
      </section>
    </main>
  );
}
