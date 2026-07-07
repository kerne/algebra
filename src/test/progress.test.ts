import { describe, it, expect } from 'vitest';
import { overallProgress, groupProgress, weeksRemaining } from '@/lib/progress';
import { TOPICS } from '@/data/topics';
import type { UserTopicProgress } from '@/types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function masteredProgress(topicIds: string[]): UserTopicProgress[] {
  return topicIds.map((id) => ({
    topicId: id,
    status: 'mastered' as const,
    consecutiveCorrect: 4,
    totalAttempted: 10,
    totalCorrect: 10,
    masteredAt: new Date(),
  }));
}

// ---------------------------------------------------------------------------
// overallProgress
// ---------------------------------------------------------------------------
describe('overallProgress', () => {
  it('returns 0 for empty progress array', () => {
    expect(overallProgress([])).toBe(0);
  });

  it('returns 100 when all 13 topics are mastered', () => {
    const allIds = TOPICS.map((t) => t.id);
    expect(overallProgress(masteredProgress(allIds))).toBe(100);
  });

  it('returns correct percentage for partial mastery', () => {
    // Mastering exactly 1 of 13 topics → Math.round(1/13*100) = 8
    const result = overallProgress(masteredProgress([TOPICS[0].id]));
    expect(result).toBe(Math.round((1 / TOPICS.length) * 100));
  });
});

// ---------------------------------------------------------------------------
// groupProgress
// ---------------------------------------------------------------------------
describe('groupProgress', () => {
  it('returns 0 for empty progress', () => {
    expect(groupProgress('fundamentos', [])).toBe(0);
  });

  it('returns 100 when all fundamentos topics are mastered', () => {
    const fundIds = TOPICS.filter((t) => t.group === 'fundamentos').map(
      (t) => t.id,
    );
    expect(groupProgress('fundamentos', masteredProgress(fundIds))).toBe(100);
  });

  it('returns 0 for an unknown group', () => {
    expect(groupProgress('nonexistent-group', [])).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// weeksRemaining
// ---------------------------------------------------------------------------
describe('weeksRemaining', () => {
  it('returns Infinity when weeklyPomodoros is 0', () => {
    expect(weeksRemaining([], 0)).toBe(Infinity);
  });

  it('returns Infinity when weeklyPomodoros is negative', () => {
    expect(weeksRemaining([], -1)).toBe(Infinity);
  });

  it('returns 0 when all topics are mastered', () => {
    const allIds = TOPICS.map((t) => t.id);
    expect(weeksRemaining(masteredProgress(allIds), 5)).toBe(0);
  });

  it('returns a positive integer when no topics are mastered', () => {
    // 13 topics × 4 Pomodoros = 52 needed; at 4/week → ceil(52/4) = 13
    const result = weeksRemaining([], 4);
    expect(result).toBe(Math.ceil((TOPICS.length * 4) / 4));
  });

  it('decreases as mastery increases', () => {
    const noMastery = weeksRemaining([], 4);
    const someMastery = weeksRemaining(masteredProgress([TOPICS[0].id]), 4);
    expect(someMastery).toBeLessThan(noMastery);
  });
});
