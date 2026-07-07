'use client';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db/schema';
import type { UserTopicProgress, SM2Card, PomodoroSession } from '@/types';
import { todayString } from '@/lib/sm2';

/**
 * Get progress for a specific topic. Returns undefined until Dexie resolves.
 */
export function useTopicProgress(topicId: string): UserTopicProgress | undefined {
  return useLiveQuery(() => db.userProgress.get(topicId), [topicId]);
}

/**
 * Get all progress records.
 * Returns undefined while Dexie is still loading (distinguishes "loading" from "empty").
 */
export function useAllProgress(): UserTopicProgress[] | undefined {
  return useLiveQuery(() => db.userProgress.toArray());
}

/**
 * Get SM-2 cards due today or earlier.
 */
export function useDueCards(): SM2Card[] {
  return (
    useLiveQuery(
      () => db.sm2Cards.where('dueDate').belowOrEqual(todayString()).toArray(),
      [],
      [],
    ) as SM2Card[]
  );
}

/**
 * Get sessions from the last 7 days.
 */
export function useRecentSessions(): PomodoroSession[] {
  return (
    useLiveQuery(
      () => {
        const since = new Date();
        since.setDate(since.getDate() - 7);
        return db.sessions.where('startedAt').aboveOrEqual(since).toArray();
      },
      [],
      [],
    ) as PomodoroSession[]
  );
}

/**
 * Get total completed Pomodoros this week (Mon–Sun).
 */
export function useWeeklyPomodoros(): number {
  return (
    useLiveQuery(
      async () => {
        const now = new Date();
        const dayOfWeek = now.getDay(); // 0=Sun
        const daysFromMonday = (dayOfWeek + 6) % 7;
        const monday = new Date(now);
        monday.setDate(now.getDate() - daysFromMonday);
        monday.setHours(0, 0, 0, 0);

        const sessions = await db.sessions
          .where('startedAt')
          .aboveOrEqual(monday)
          .toArray();

        return sessions.filter((s) => s.status === 'completed').length;
      },
      [],
      0,
    ) as number
  );
}
