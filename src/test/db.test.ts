import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { AlgebraDB } from '@/lib/db/schema';
import type { UserTopicProgress, SM2Card } from '@/types';

describe('AlgebraDB', () => {
  let db: AlgebraDB;

  beforeEach(() => {
    db = new AlgebraDB();
  });

  afterEach(async () => {
    await db.delete();
  });

  // -------------------------------------------------------------------------
  // userProgress table
  // -------------------------------------------------------------------------
  it('creates userProgress record', async () => {
    const record: UserTopicProgress = {
      topicId: 'aritmetica-algebra',
      status: 'available',
      consecutiveCorrect: 0,
      totalAttempted: 0,
      totalCorrect: 0,
    };

    await db.userProgress.put(record);
    const retrieved = await db.userProgress.get('aritmetica-algebra');

    expect(retrieved).toBeDefined();
    expect(retrieved?.topicId).toBe('aritmetica-algebra');
    expect(retrieved?.status).toBe('available');
  });

  it('updates consecutiveCorrect on attempt', async () => {
    const initial: UserTopicProgress = {
      topicId: 'suma-algebraica',
      status: 'in_progress',
      consecutiveCorrect: 2,
      totalAttempted: 5,
      totalCorrect: 3,
    };
    await db.userProgress.put(initial);

    await db.userProgress.update('suma-algebraica', {
      consecutiveCorrect: 3,
      totalAttempted: 6,
      totalCorrect: 4,
    });

    const updated = await db.userProgress.get('suma-algebraica');
    expect(updated?.consecutiveCorrect).toBe(3);
    expect(updated?.totalAttempted).toBe(6);
  });

  // -------------------------------------------------------------------------
  // sm2Cards table
  // -------------------------------------------------------------------------
  it('creates sm2Card with correct dueDate', async () => {
    const today = new Date().toISOString().slice(0, 10);
    const card: SM2Card = {
      exerciseId: 'ex-001',
      topicId: 'aritmetica-algebra',
      interval: 1,
      repetitions: 0,
      efactor: 2.5,
      dueDate: today,
    };

    const id = await db.sm2Cards.add(card);
    const retrieved = await db.sm2Cards.get(id);

    expect(retrieved).toBeDefined();
    expect(retrieved?.exerciseId).toBe('ex-001');
    expect(retrieved?.dueDate).toBe(today);
    expect(retrieved?.efactor).toBe(2.5);
  });

  it('queries due cards by dueDate', async () => {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = (() => {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return d.toISOString().slice(0, 10);
    })();
    const tomorrow = (() => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d.toISOString().slice(0, 10);
    })();

    const cards: SM2Card[] = [
      {
        exerciseId: 'ex-001',
        topicId: 'aritmetica-algebra',
        interval: 1,
        repetitions: 0,
        efactor: 2.5,
        dueDate: yesterday,
      },
      {
        exerciseId: 'ex-002',
        topicId: 'aritmetica-algebra',
        interval: 1,
        repetitions: 0,
        efactor: 2.5,
        dueDate: today,
      },
      {
        exerciseId: 'ex-003',
        topicId: 'aritmetica-algebra',
        interval: 6,
        repetitions: 2,
        efactor: 2.5,
        dueDate: tomorrow,
      },
    ];

    for (const c of cards) {
      await db.sm2Cards.add(c);
    }

    // Cards due today or earlier (dueDate <= today)
    const due = await db.sm2Cards
      .where('dueDate')
      .belowOrEqual(today)
      .toArray();

    expect(due).toHaveLength(2);
    expect(due.map((c) => c.exerciseId).sort()).toEqual(['ex-001', 'ex-002']);
  });
});
