import { db } from './schema';
import { TOPICS } from '@/data/topics';

/**
 * Idempotent: inserts all 13 topics using bulkPut.
 * Safe to call multiple times — existing records are overwritten
 * only if the data changes (same primary key).
 */
export async function seedTopics(): Promise<void> {
  await db.topics.bulkPut(TOPICS);
}

/**
 * Initialises default userProgress rows for all topics
 * that don't yet have a progress record.
 * Topic order 1 starts as 'available'; all others start 'locked'.
 */
export async function seedUserProgress(): Promise<void> {
  const existing = await db.userProgress.toArray();
  const existingIds = new Set(existing.map((p) => p.topicId));

  const missing = TOPICS.filter((t) => !existingIds.has(t.id));
  if (missing.length === 0) return;

  await db.userProgress.bulkAdd(
    missing.map((t) => ({
      topicId: t.id,
      status: t.order === 1 ? 'available' : 'locked',
      consecutiveCorrect: 0,
      totalAttempted: 0,
      totalCorrect: 0,
    }))
  );
}

export async function runSeed(): Promise<void> {
  await seedTopics();
  await seedUserProgress();
}
