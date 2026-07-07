'use client';
import { useState } from 'react';
import { useSM2Review } from '@/hooks/useSM2Review';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';

interface ReviewQueueProps {
  onComplete: () => void;
}

export function ReviewQueue({ onComplete }: ReviewQueueProps) {
  const { currentExercise, totalDue, reviewed, answer, isComplete } =
    useSM2Review();

  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(
    undefined,
  );
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedIndex(index);
    setShowFeedback(true);
    // NOTE: do NOT call answer() here — Dexie update would remove the card
    // from dueCards immediately, changing currentExercise before the user
    // sees the feedback for the exercise they just answered.
  };

  const handleNext = async () => {
    // Write to Dexie here so currentExercise advances AFTER feedback is cleared.
    if (selectedIndex !== undefined) {
      await answer(selectedIndex);
    }
    setSelectedIndex(undefined);
    setShowFeedback(false);
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-neutral-700 bg-neutral-900 p-10 text-center">
        <p className="text-4xl">🗓️</p>
        <p className="text-lg font-semibold text-neutral-100">
          ¡Todo al día!
        </p>
        <p className="text-sm text-neutral-400">
          Revisaste {reviewed} tarjetas. Volvé mañana.
        </p>
        <button
          onClick={onComplete}
          className="mt-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  if (!currentExercise) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-neutral-700 bg-neutral-900 p-10 text-center">
        <p className="text-4xl">✅</p>
        <p className="text-lg font-semibold text-neutral-100">
          No hay tarjetas para revisar hoy.
        </p>
        <p className="text-sm text-neutral-400">Volvé mañana.</p>
        <button
          onClick={onComplete}
          className="mt-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Counter */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-400">
          <span className="font-semibold text-neutral-200">{reviewed}</span> de{' '}
          <span className="font-semibold text-neutral-200">{totalDue}</span>{' '}
          revisadas
        </p>
        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-neutral-700">
          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-300"
            style={{
              width: totalDue === 0 ? '0%' : `${(reviewed / totalDue) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Exercise */}
      <ExerciseCard
        exercise={currentExercise}
        onAnswer={handleAnswer}
        showFeedback={showFeedback}
        selectedIndex={selectedIndex}
        disabled={showFeedback}
      />

      {/* Next button after answering */}
      {showFeedback && (
        <button
          onClick={handleNext}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Siguiente →
        </button>
      )}
    </div>
  );
}
