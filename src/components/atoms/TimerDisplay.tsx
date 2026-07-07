import type { PomodoroPhase } from '@/hooks/usePomodoro';

interface TimerDisplayProps {
  secondsRemaining: number;
  phase: PomodoroPhase;
}

const PHASE_LABELS: Record<PomodoroPhase, string> = {
  idle: 'Listo',
  studying: 'Estudiar',
  break: 'Descanso',
  completed: 'Completado',
};

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function TimerDisplay({ secondsRemaining, phase }: TimerDisplayProps) {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const isUrgent = secondsRemaining < 60 && phase === 'studying';

  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className={`font-mono text-6xl font-bold tabular-nums tracking-tight ${
          isUrgent ? 'text-red-400' : 'text-neutral-100'
        }`}
      >
        {pad(minutes)}:{pad(seconds)}
      </span>
      <span className="text-sm font-medium uppercase tracking-widest text-neutral-400">
        {PHASE_LABELS[phase]}
      </span>
    </div>
  );
}
