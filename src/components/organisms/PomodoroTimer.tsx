'use client';
import { useState } from 'react';
import { usePomodoro } from '@/hooks/usePomodoro';
import { TimerDisplay } from '@/components/atoms/TimerDisplay';

interface PomodoroTimerProps {
  topicId: string;
  onComplete: () => void;
  onAbandon: () => void;
}

const POMODORO_TOTAL_SECONDS = 25 * 60;
const BREAK_TOTAL_SECONDS = 5 * 60;

function ProgressRing({
  radius,
  strokeWidth,
  progress,
  phase,
}: {
  radius: number;
  strokeWidth: number;
  progress: number;
  phase: string;
}) {
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference * (1 - progress);

  const strokeColor =
    phase === 'break'
      ? '#22c55e'
      : phase === 'studying'
        ? '#3b82f6'
        : '#525252';

  const size = radius * 2;

  return (
    <svg
      height={size}
      width={size}
      className="-rotate-90"
      aria-hidden="true"
    >
      {/* Background track */}
      <circle
        stroke="#404040"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      {/* Progress arc */}
      <circle
        stroke={strokeColor}
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        className="transition-all duration-1000 ease-linear"
      />
    </svg>
  );
}

export function PomodoroTimer({
  topicId,
  onComplete,
  onAbandon,
}: PomodoroTimerProps) {
  const { state, start, pause, resume, abandon, complete } = usePomodoro();
  const { phase, secondsRemaining } = state;
  const [isPaused, setIsPaused] = useState(false);

  const totalSeconds =
    phase === 'break' ? BREAK_TOTAL_SECONDS : POMODORO_TOTAL_SECONDS;
  const progress =
    totalSeconds === 0 ? 0 : secondsRemaining / totalSeconds;

  const handleStart = () => start(topicId);

  const handlePause = () => {
    pause();
    setIsPaused(true);
  };

  const handleResume = () => {
    resume();
    setIsPaused(false);
  };

  const handleAbandon = async () => {
    await abandon();
    onAbandon();
  };

  const handleComplete = async () => {
    await complete();
    onComplete();
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Ring + Display */}
      <div className="relative flex items-center justify-center">
        <ProgressRing
          radius={100}
          strokeWidth={8}
          progress={progress}
          phase={phase}
        />
        <div className="absolute">
          <TimerDisplay
            secondsRemaining={secondsRemaining}
            phase={phase}
          />
        </div>
      </div>

      {/* Break phase notice */}
      {phase === 'break' && (
        <p className="text-sm text-green-400">
          Descansá — tu cerebro lo necesita.
        </p>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        {phase === 'idle' && (
          <button
            onClick={handleStart}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Iniciar
          </button>
        )}

        {phase === 'studying' && !isPaused && (
          <>
            <button
              onClick={handlePause}
              className="rounded-lg border border-neutral-600 bg-neutral-800 px-4 py-3 text-sm font-semibold text-neutral-300 hover:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-500"
            >
              Pausar
            </button>
            <button
              onClick={handleAbandon}
              className="rounded-lg border border-red-800 bg-transparent px-4 py-3 text-sm font-semibold text-red-400 hover:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Abandonar
            </button>
          </>
        )}

        {phase === 'studying' && isPaused && (
          <>
            <button
              onClick={handleResume}
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Reanudar
            </button>
            <button
              onClick={handleAbandon}
              className="rounded-lg border border-red-800 bg-transparent px-4 py-3 text-sm font-semibold text-red-400 hover:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Abandonar
            </button>
          </>
        )}

        {phase === 'break' && (
          <button
            onClick={handleResume}
            className="rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Reanudar
          </button>
        )}

        {phase === 'completed' && (
          <button
            onClick={handleComplete}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Ver resumen
          </button>
        )}
      </div>

    </div>
  );
}
