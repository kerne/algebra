'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  useAllProgress,
  useDueCards,
  useWeeklyPomodoros,
} from '@/hooks/useDexie';
import { ProgressBar } from '@/components/atoms/ProgressBar';
import { overallProgress, groupProgress } from '@/lib/progress';
import { TOPICS } from '@/data/topics';
import type { TopicGroup } from '@/types';

const GROUP_LABELS: Record<TopicGroup, string> = {
  fundamentos: 'Fundamentos',
  ecuaciones: 'Ecuaciones',
  'potencias-raices': 'Potencias y Raíces',
  'funciones-progresiones': 'Funciones y Progresiones',
  combinatoria: 'Combinatoria',
  'algebra-avanzada': 'Álgebra Avanzada',
  'geometria-analitica': 'Geometría Analítica',
};

// Unique groups preserving data order
const GROUPS_IN_DATA: TopicGroup[] = Array.from(
  new Set(TOPICS.map((t) => t.group)),
);

function formatDate(date: Date): string {
  return date.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function DashboardPage() {
  const router = useRouter();
  const allProgress = useAllProgress();
  const dueCards = useDueCards();
  const weeklyPomodoros = useWeeklyPomodoros();

  // Redirect only when Dexie has loaded AND there's truly no progress
  useEffect(() => {
    if (allProgress !== undefined && allProgress.length === 0) {
      router.replace('/onboarding');
    }
  }, [allProgress, router]);

  const progress = allProgress ?? [];
  const masteredCount = progress.filter((p) => p.status === 'mastered').length;
  const inProgressCount = progress.filter((p) => p.status === 'in_progress').length;
  const totalTopics = TOPICS.length;
  const overall = overallProgress(progress);
  const today = formatDate(new Date());

  return (
    <main className="flex flex-col gap-6 py-6">
      {/* Header */}
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-neutral-100">Álgebra Baldor</h1>
        <p className="text-sm capitalize text-neutral-500">{today}</p>
      </header>

      {/* Due cards alert */}
      {dueCards.length > 0 && (
        <Link
          href="/review"
          className="flex items-center justify-between rounded-xl border border-yellow-700 bg-yellow-900/30 px-4 py-3 transition-colors hover:bg-yellow-900/50"
        >
          <p className="text-sm font-medium text-yellow-300">
            Tenés{' '}
            <strong>{dueCards.length}</strong>{' '}
            {dueCards.length === 1 ? 'tarjeta' : 'tarjetas'} para revisar
          </p>
          <span className="text-yellow-400" aria-hidden="true">→</span>
        </Link>
      )}

      {/* Overall progress */}
      <section
        className="rounded-xl border border-neutral-800 bg-neutral-900 p-5"
        aria-labelledby="overall-heading"
      >
        <h2
          id="overall-heading"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
        >
          Progreso general
        </h2>
        <ProgressBar value={masteredCount} max={totalTopics} color="bg-green-500" />
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{masteredCount}</span>{' '}
          dominados
          {inProgressCount > 0 && (
            <> · <span className="font-semibold" style={{ color: '#fbbf24' }}>{inProgressCount}</span> en curso</>
          )}
          {' '}· de <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{totalTopics}</span> temas
        </p>
      </section>

      {/* Weekly Pomodoros */}
      <section
        className="rounded-xl border border-neutral-800 bg-neutral-900 p-5"
        aria-labelledby="weekly-heading"
      >
        <h2
          id="weekly-heading"
          className="mb-1 text-sm font-semibold uppercase tracking-wider text-neutral-400"
        >
          Esta semana
        </h2>
        <p className="text-2xl font-bold text-neutral-100">
          {weeklyPomodoros}{' '}
          <span className="text-base font-normal text-neutral-400">
            {weeklyPomodoros === 1 ? 'sesión' : 'sesiones'}
          </span>
        </p>
      </section>

      {/* Topic groups */}
      <section aria-labelledby="groups-heading">
        <h2
          id="groups-heading"
          className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400"
        >
          Por grupo
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {GROUPS_IN_DATA.map((group) => {
            const gProgress = groupProgress(group, progress);
            const groupTopics = TOPICS.filter((t) => t.group === group);
            const gMastered = groupTopics.filter(
              (t) =>
                progress.find((p) => p.topicId === t.id)?.status ===
                'mastered',
            ).length;

            return (
              <div
                key={group}
                className="rounded-xl border border-neutral-800 bg-neutral-900 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-300">
                    {GROUP_LABELS[group]}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {gMastered}/{groupTopics.length}
                  </span>
                </div>
                <ProgressBar value={gProgress} max={100} color="bg-blue-500" />
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick actions */}
      <section aria-label="Acciones rápidas" className="flex flex-col gap-3">
        <Link
          href="/topics"
          className="flex items-center justify-center rounded-xl bg-blue-600 px-4 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Continuar estudiando
        </Link>
        <Link
          href="/review"
          className="flex items-center justify-center rounded-xl border border-neutral-700 bg-transparent px-4 py-4 text-sm font-semibold text-neutral-300 transition-colors hover:border-neutral-500 hover:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-500"
        >
          Revisar tarjetas
        </Link>
      </section>
    </main>
  );
}
