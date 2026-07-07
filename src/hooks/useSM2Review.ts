'use client';
import { useState, useCallback } from 'react';
import { useDueCards } from './useDexie';
import { updateCard, resultToQuality } from '@/lib/sm2';
import { db } from '@/lib/db/schema';
import { EXERCISE_MAP } from '@/data/exercises';
import type { Exercise } from '@/types';

/**
 * Manages the daily SM-2 review queue.
 * Pulls due cards from Dexie, presents exercises, and persists updated schedules.
 */
export function useSM2Review() {
  const dueCards = useDueCards();
  const [reviewedCount, setReviewedCount] = useState(0);
  // Track consecutive correct for the current card in this session.
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);

  const totalDue = dueCards.length + reviewedCount;
  const currentCard = dueCards[0] ?? null;

  const currentExercise: Exercise | null = currentCard
    ? (EXERCISE_MAP.get(currentCard.exerciseId) ?? null)
    : null;

  const isComplete = dueCards.length === 0 && reviewedCount > 0;

  const answer = useCallback(
    async (selectedIndex: number) => {
      if (!currentCard || !currentExercise) return;

      const isCorrect = selectedIndex === currentExercise.correctIndex;
      const newConsecutive = isCorrect ? consecutiveCorrect + 1 : 0;
      setConsecutiveCorrect(newConsecutive);

      const quality = resultToQuality(isCorrect, newConsecutive);
      const updatedCard = updateCard(currentCard, quality);

      if (currentCard.id !== undefined) {
        await db.sm2Cards.update(currentCard.id, {
          interval: updatedCard.interval,
          repetitions: updatedCard.repetitions,
          efactor: updatedCard.efactor,
          dueDate: updatedCard.dueDate,
        });
      }

      setReviewedCount((c) => c + 1);

      // Reset consecutive counter when moving to a new card.
      if (dueCards[1]?.exerciseId !== currentCard.exerciseId) {
        setConsecutiveCorrect(0);
      }
    },
    [currentCard, currentExercise, consecutiveCorrect, dueCards],
  );

  return {
    dueCards,
    currentExercise,
    totalDue,
    reviewed: reviewedCount,
    answer,
    isComplete,
  };
}
