import type { UserTopicProgress } from '@/types';
import { TOPICS } from '@/data/topics';
import { db } from '@/lib/db/schema';

const MASTERY_THRESHOLD = 4;

/**
 * Check if a topic should be marked mastered based on consecutiveCorrect.
 */
export function checkMastery(progress: UserTopicProgress): boolean {
  return progress.consecutiveCorrect >= MASTERY_THRESHOLD;
}

/**
 * Get available topic IDs based on prerequisite completion.
 * A topic is available if all its prerequisiteIds are mastered.
 */
export async function getAvailableTopics(): Promise<string[]> {
  const allProgress = await db.userProgress.toArray();
  const masteredIds = new Set(
    allProgress.filter((p) => p.status === 'mastered').map((p) => p.topicId),
  );

  return TOPICS.filter((topic) =>
    topic.prerequisiteIds.every((prereqId) => masteredIds.has(prereqId)),
  ).map((t) => t.id);
}

/**
 * Record an exercise attempt for a topic and update progress in Dexie.
 * Creates the progress record if it does not exist.
 * Sets status to 'mastered' if consecutiveCorrect reaches the threshold.
 */
export async function recordAttempt(
  topicId: string,
  isCorrect: boolean,
): Promise<UserTopicProgress> {
  const existing = await db.userProgress.get(topicId);

  const base: UserTopicProgress = existing ?? {
    topicId,
    status: 'available',
    consecutiveCorrect: 0,
    totalAttempted: 0,
    totalCorrect: 0,
  };

  const consecutiveCorrect = isCorrect ? base.consecutiveCorrect + 1 : 0;
  const totalAttempted = base.totalAttempted + 1;
  const totalCorrect = base.totalCorrect + (isCorrect ? 1 : 0);

  const isMastered = consecutiveCorrect >= MASTERY_THRESHOLD;
  const status = isMastered
    ? 'mastered'
    : base.status === 'available' || base.status === 'in_progress'
      ? 'in_progress'
      : base.status;

  const updated: UserTopicProgress = {
    ...base,
    consecutiveCorrect,
    totalAttempted,
    totalCorrect,
    status,
    lastStudiedAt: new Date(),
    ...(isMastered && !base.masteredAt ? { masteredAt: new Date() } : {}),
  };

  await db.userProgress.put(updated);
  return updated;
}
