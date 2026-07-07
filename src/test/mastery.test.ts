import { describe, it, expect } from 'vitest';
import { checkMastery } from '@/lib/mastery';
import type { UserTopicProgress } from '@/types';

const base: UserTopicProgress = {
  topicId: 'topic-001',
  status: 'in_progress',
  consecutiveCorrect: 0,
  totalAttempted: 0,
  totalCorrect: 0,
};

describe('checkMastery', () => {
  it('returns false when consecutiveCorrect < 4', () => {
    expect(checkMastery({ ...base, consecutiveCorrect: 0 })).toBe(false);
    expect(checkMastery({ ...base, consecutiveCorrect: 1 })).toBe(false);
    expect(checkMastery({ ...base, consecutiveCorrect: 3 })).toBe(false);
  });

  it('returns true when consecutiveCorrect >= 4', () => {
    expect(checkMastery({ ...base, consecutiveCorrect: 4 })).toBe(true);
    expect(checkMastery({ ...base, consecutiveCorrect: 10 })).toBe(true);
  });

  it('returns true when status is already mastered (idempotent)', () => {
    // checkMastery only looks at consecutiveCorrect, not status —
    // so a mastered record with consecutiveCorrect >= 4 still returns true.
    expect(
      checkMastery({ ...base, status: 'mastered', consecutiveCorrect: 4 }),
    ).toBe(true);
  });
});
