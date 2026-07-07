import { useLiveQuery } from 'dexie-react-hooks';
import { db } from './schema';

export function useUserProgress(topicId: string) {
  return useLiveQuery(() => db.userProgress.get(topicId), [topicId]);
}

export function useAllProgress() {
  return useLiveQuery(() => db.userProgress.toArray(), []);
}

export function useDueCards() {
  return useLiveQuery(() => {
    const today = new Date().toISOString().split('T')[0];
    return db.sm2Cards.where('dueDate').belowOrEqual(today).toArray();
  }, []);
}

export function usePomodoroSessions(topicId: string) {
  return useLiveQuery(
    () => db.sessions.where('topicId').equals(topicId).toArray(),
    [topicId]
  );
}
