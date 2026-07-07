'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAllProgress } from '@/hooks/useDexie';

// Total estimated Pomodoros for the full course
const TOTAL_POMODOROS = 170;

function calcWeeks(daysPerWeek: number): number {
  // 1 session per day, 1 Pomodoro per session
  const pomodorosPerWeek = daysPerWeek * 1;
  return Math.ceil(TOTAL_POMODOROS / pomodorosPerWeek);
}

export default function OnboardingPage() {
  const router = useRouter();
  const allProgress = useAllProgress();
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  // If user already has progress, they are onboarded — redirect home
  useEffect(() => {
    if (allProgress !== undefined && allProgress.length > 0) {
      router.replace('/');
    }
  }, [allProgress, router]);

  const weeksEstimate = calcWeeks(daysPerWeek);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 py-12">
      {/* Header */}
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-100">
          Álgebra Baldor
        </h1>
        <p className="max-w-sm text-base text-neutral-400">
          Dominá el Álgebra de Baldor paso a paso, con repaso espaciado y
          sesiones Pomodoro.
        </p>
      </div>

      {/* 3-Month Plan summary */}
      <div className="w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
          El plan
        </h2>
        <ul className="flex flex-col gap-3 text-sm text-neutral-300">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-blue-400">●</span>
            <span>
              <strong className="text-neutral-100">13 temas</strong> organizados
              por dificultad, con prerequisitos claros.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-blue-400">●</span>
            <span>
              <strong className="text-neutral-100">~{TOTAL_POMODOROS} Pomodoros</strong>{' '}
              de 25 minutos para dominar todo.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-blue-400">●</span>
            <span>
              <strong className="text-neutral-100">1–2 sesiones por día</strong>{' '}
              es todo lo que necesitás.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-green-400">●</span>
            <span>
              <strong className="text-neutral-100">Repaso espaciado (SM-2)</strong>{' '}
              para que no se te olvide lo que aprendiste.
            </span>
          </li>
        </ul>
      </div>

      {/* Pace Calculator */}
      <div className="w-full max-w-sm rounded-xl border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
          Tu ritmo
        </h2>
        <label
          htmlFor="days-slider"
          className="mb-2 block text-sm text-neutral-300"
        >
          Si estudiás{' '}
          <strong className="text-neutral-100">{daysPerWeek} días</strong> por
          semana:
        </label>
        <input
          id="days-slider"
          type="range"
          min={3}
          max={7}
          value={daysPerWeek}
          onChange={(e) => setDaysPerWeek(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
        <div className="mt-1 flex justify-between text-xs text-neutral-500">
          <span>3 días</span>
          <span>7 días</span>
        </div>
        <p className="mt-4 text-center text-lg font-semibold text-neutral-100">
          Terminás en{' '}
          <span className="text-blue-400">{weeksEstimate} semanas</span>
        </p>
        <p className="mt-1 text-center text-xs text-neutral-500">
          (~{Math.ceil(weeksEstimate / 4)} meses)
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={() => router.push('/topics')}
        className="w-full max-w-sm rounded-xl bg-blue-600 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-neutral-950"
      >
        Empezar
      </button>
    </main>
  );
}
