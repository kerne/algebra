import { supermemo } from 'supermemo';
import type { SM2Card, SM2Quality } from '@/types';

const DEFAULT_EFACTOR = 2.5;

/**
 * Map an exercise result to an SM-2 quality score.
 * 4+ consecutive correct in session → quality 5
 * correct answer → quality 4
 * incorrect → quality 1
 */
export function resultToQuality(
  isCorrect: boolean,
  consecutiveCorrect: number,
): SM2Quality {
  if (!isCorrect) return 1;
  if (consecutiveCorrect >= 4) return 5;
  return 4;
}

/**
 * Get today's ISO date string (YYYY-MM-DD).
 */
export function todayString(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Compute an ISO date string offset by `days` from today.
 */
function offsetDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Apply SM-2 algorithm to a card and return an updated copy.
 * The supermemo package uses `repetition` (singular); our SM2Card uses `repetitions`.
 */
export function updateCard(card: SM2Card, quality: SM2Quality): SM2Card {
  const result = supermemo(
    {
      interval: card.interval,
      repetition: card.repetitions,
      efactor: card.efactor,
    },
    quality,
  );

  return {
    ...card,
    interval: result.interval,
    repetitions: result.repetition,
    efactor: result.efactor,
    dueDate: offsetDate(result.interval),
  };
}

/**
 * Create a new SM-2 card for an exercise with day-1 defaults.
 */
export function createCard(exerciseId: string, topicId: string): SM2Card {
  return {
    exerciseId,
    topicId,
    interval: 1,
    repetitions: 0,
    efactor: DEFAULT_EFACTOR,
    dueDate: todayString(),
  };
}
