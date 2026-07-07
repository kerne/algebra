interface SessionSummaryProps {
  topicId: string;
  correctCount: number;
  totalAttempted: number;
  onContinue: () => void;
  onFinish: () => void;
}

function getEncouragement(score: number): string {
  if (score === 100) return '¡Perfecto! Dominio total.';
  if (score >= 80) return '¡Excelente trabajo! Seguí así.';
  if (score >= 60) return 'Buen avance. La práctica hace al maestro.';
  if (score >= 40) return 'Vas mejorando. No te rindas.';
  return 'Todo gran logro empieza con el primer paso.';
}

export function SessionSummary({
  correctCount,
  totalAttempted,
  onContinue,
  onFinish,
}: SessionSummaryProps) {
  const score =
    totalAttempted === 0 ? 0 : Math.round((correctCount / totalAttempted) * 100);
  const encouragement = getEncouragement(score);

  return (
    <div className="flex flex-col items-center gap-6 rounded-xl border border-neutral-700 bg-neutral-900 p-8 text-center">
      <div className="flex flex-col gap-1">
        <p className="text-5xl font-bold text-neutral-100">{score}%</p>
        <p className="text-sm text-neutral-400">
          {correctCount} de {totalAttempted} correctas
        </p>
      </div>

      <p className="text-base font-medium text-neutral-300">{encouragement}</p>

      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <button
          onClick={onContinue}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Continuar sesión
        </button>
        <button
          onClick={onFinish}
          className="flex-1 rounded-lg border border-neutral-600 bg-transparent px-4 py-3 text-sm font-semibold text-neutral-300 transition-colors hover:border-neutral-400 hover:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-500"
        >
          Terminar
        </button>
      </div>
    </div>
  );
}
