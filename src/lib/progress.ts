import type { UserTopicProgress } from '@/types';
import { TOPICS } from '@/data/topics';

/**
 * Calculate overall completion percentage (0–100).
 * Mastered topics count as 100%, all others as 0%.
 */
export function overallProgress(allProgress: UserTopicProgress[]): number {
  const total = TOPICS.length;
  if (total === 0) return 0;

  const progressMap = new Map(allProgress.map((p) => [p.topicId, p]));
  const mastered = TOPICS.filter(
    (t) => progressMap.get(t.id)?.status === 'mastered',
  ).length;

  return Math.round((mastered / total) * 100);
}

/**
 * Calculate mastery percentage for a topic group (0–100).
 */
export function groupProgress(
  group: string,
  allProgress: UserTopicProgress[],
): number {
  const groupTopics = TOPICS.filter((t) => t.group === group);
  if (groupTopics.length === 0) return 0;

  const progressMap = new Map(allProgress.map((p) => [p.topicId, p]));
  const mastered = groupTopics.filter(
    (t) => progressMap.get(t.id)?.status === 'mastered',
  ).length;

  return Math.round((mastered / groupTopics.length) * 100);
}

/**
 * Estimate weeks remaining to complete all topics at current pace.
 * Assumes ~1 topic mastered per 4 Pomodoros.
 * Returns Infinity if pace is 0.
 */
export function weeksRemaining(
  allProgress: UserTopicProgress[],
  weeklyPomodoros: number,
): number {
  if (weeklyPomodoros <= 0) return Infinity;

  const progressMap = new Map(allProgress.map((p) => [p.topicId, p]));
  const remaining = TOPICS.filter(
    (t) => progressMap.get(t.id)?.status !== 'mastered',
  ).length;

  if (remaining === 0) return 0;

  // Rough estimate: 4 Pomodoros per topic mastery.
  const pomodorosNeeded = remaining * 4;
  return Math.ceil(pomodorosNeeded / weeklyPomodoros);
}
