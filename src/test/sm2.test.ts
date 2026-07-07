import { describe, it, expect, beforeEach } from 'vitest';
import {
  createCard,
  updateCard,
  resultToQuality,
  todayString,
} from '@/lib/sm2';
import { checkMastery } from '@/lib/mastery';
import { overallProgress } from '@/lib/progress';
import { TOPICS } from '@/data/topics';
import type { SM2Card, UserTopicProgress } from '@/types';

// ---------------------------------------------------------------------------
// createCard
// ---------------------------------------------------------------------------
describe('createCard', () => {
  it('creates a card with correct defaults', () => {
    const card = createCard('ex-001', 'topic-001');
    expect(card.exerciseId).toBe('ex-001');
    expect(card.topicId).toBe('topic-001');
    expect(card.interval).toBe(1);
    expect(card.repetitions).toBe(0);
    expect(card.efactor).toBe(2.5);
    expect(card.dueDate).toBe(todayString());
    expect(card.id).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// updateCard
// ---------------------------------------------------------------------------
describe('updateCard', () => {
  let baseCard: SM2Card;

  beforeEach(() => {
    baseCard = createCard('ex-001', 'topic-001');
  });

  it('increases interval and repetitions with quality 5', () => {
    // First review: interval 1 → 1, repetitions 0 → 1
    const after1 = updateCard(baseCard, 5);
    expect(after1.interval).toBe(1);
    expect(after1.repetitions).toBe(1);

    // Second review: interval 1 → 6, repetitions 1 → 2
    const after2 = updateCard(after1, 5);
    expect(after2.interval).toBe(6);
    expect(after2.repetitions).toBe(2);

    // Third review: interval grows by efactor
    const after3 = updateCard(after2, 5);
    expect(after3.interval).toBeGreaterThan(6);
    expect(after3.repetitions).toBe(3);
  });

  it('resets interval to 1 and repetitions to 0 with quality 1', () => {
    // Give it some history first
    const after1 = updateCard(baseCard, 5);
    const after2 = updateCard(after1, 5);

    const reset = updateCard(after2, 1);
    expect(reset.interval).toBe(1);
    expect(reset.repetitions).toBe(0);
  });

  it('sets dueDate in the future after a successful review', () => {
    const after1 = updateCard(baseCard, 5);
    const after2 = updateCard(after1, 5);
    const after3 = updateCard(after2, 5);

    expect(after3.dueDate > todayString()).toBe(true);
  });

  it('keeps efactor above 1.3 even with quality 0', () => {
    const reset = updateCard(baseCard, 0);
    expect(reset.efactor).toBeGreaterThanOrEqual(1.3);
  });
});

// ---------------------------------------------------------------------------
// resultToQuality
// ---------------------------------------------------------------------------
describe('resultToQuality', () => {
  it('returns 1 when incorrect', () => {
    expect(resultToQuality(false, 0)).toBe(1);
    expect(resultToQuality(false, 10)).toBe(1);
  });

  it('returns 4 for correct with fewer than 4 consecutive', () => {
    expect(resultToQuality(true, 0)).toBe(4);
    expect(resultToQuality(true, 1)).toBe(4);
    expect(resultToQuality(true, 3)).toBe(4);
  });

  it('returns 5 for 4+ consecutive correct', () => {
    expect(resultToQuality(true, 4)).toBe(5);
    expect(resultToQuality(true, 10)).toBe(5);
  });
});

// ---------------------------------------------------------------------------
// checkMastery
// ---------------------------------------------------------------------------
describe('checkMastery', () => {
  const baseProgress: UserTopicProgress = {
    topicId: 'topic-001',
    status: 'in_progress',
    consecutiveCorrect: 0,
    totalAttempted: 0,
    totalCorrect: 0,
  };

  it('returns false below threshold', () => {
    expect(checkMastery({ ...baseProgress, consecutiveCorrect: 0 })).toBe(false);
    expect(checkMastery({ ...baseProgress, consecutiveCorrect: 3 })).toBe(false);
  });

  it('returns true at threshold 4', () => {
    expect(checkMastery({ ...baseProgress, consecutiveCorrect: 4 })).toBe(true);
  });

  it('returns true above threshold', () => {
    expect(checkMastery({ ...baseProgress, consecutiveCorrect: 7 })).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// overallProgress
// ---------------------------------------------------------------------------
describe('overallProgress', () => {
  it('returns 0 for empty progress array', () => {
    expect(overallProgress([])).toBe(0);
  });

  it('returns 0 when no topics are mastered', () => {
    const progress: UserTopicProgress[] = [
      {
        topicId: 'aritmetica-algebra',
        status: 'in_progress',
        consecutiveCorrect: 2,
        totalAttempted: 5,
        totalCorrect: 2,
      },
    ];
    expect(overallProgress(progress)).toBe(0);
  });

  it('returns 100 when all topics are mastered', () => {
    const allMastered: UserTopicProgress[] = TOPICS.map((t) => ({
      topicId: t.id,
      status: 'mastered' as const,
      consecutiveCorrect: 4,
      totalAttempted: 10,
      totalCorrect: 9,
      masteredAt: new Date(),
    }));
    expect(overallProgress(allMastered)).toBe(100);
  });

  it('returns correct percentage for partial mastery', () => {
    const half = Math.floor(TOPICS.length / 2);
    const partial: UserTopicProgress[] = TOPICS.slice(0, half).map((t) => ({
      topicId: t.id,
      status: 'mastered' as const,
      consecutiveCorrect: 4,
      totalAttempted: 10,
      totalCorrect: 9,
    }));
    const result = overallProgress(partial);
    expect(result).toBeGreaterThan(0);
    expect(result).toBeLessThan(100);
  });
});
