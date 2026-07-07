import Dexie, { type EntityTable } from 'dexie';
import type {
  Topic,
  Exercise,
  UserTopicProgress,
  SM2Card,
  PomodoroSession,
  StudyStreak,
} from '@/types';

export class AlgebraDB extends Dexie {
  topics!: EntityTable<Topic, 'id'>;
  exercises!: EntityTable<Exercise, 'id'>;
  userProgress!: EntityTable<UserTopicProgress, 'topicId'>;
  sm2Cards!: EntityTable<SM2Card, 'id'>;
  sessions!: EntityTable<PomodoroSession, 'id'>;
  streaks!: EntityTable<StudyStreak, 'id'>;

  constructor() {
    super('AlgebraDB');
    this.version(1).stores({
      topics: 'id, group, order',
      exercises: 'id, topicId',
      userProgress: 'topicId, status, lastStudiedAt',
      sm2Cards: '++id, exerciseId, topicId, dueDate',
      sessions: '++id, topicId, startedAt, status',
      streaks: '++id, date',
    });
  }
}

export const db = new AlgebraDB();
