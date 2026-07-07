import { describe, it, expect } from 'vitest';
import { ALL_EXERCISES, EXERCISE_MAP } from '@/data/exercises';
import { TOPICS } from '@/data/topics';

const TOPIC_IDS = new Set(TOPICS.map((t) => t.id));

describe('Exercise data integrity', () => {
  it('has exactly 15 exercises per topic', () => {
    expect(ALL_EXERCISES).toHaveLength(TOPICS.length * 15);
    for (const topic of TOPICS) {
      const count = ALL_EXERCISES.filter((e) => e.topicId === topic.id).length;
      expect(count, `Topic ${topic.id} must have 15 exercises`).toBe(15);
    }
  });

  it('every exercise has a valid topicId', () => {
    const invalid = ALL_EXERCISES.filter((e) => !TOPIC_IDS.has(e.topicId));
    expect(invalid).toHaveLength(0);
  });

  it('every exercise has exactly 4 options', () => {
    const invalid = ALL_EXERCISES.filter((e) => e.options.length !== 4);
    expect(invalid).toHaveLength(0);
  });

  it('every correctIndex is between 0 and 3', () => {
    const invalid = ALL_EXERCISES.filter(
      (e) => e.correctIndex < 0 || e.correctIndex > 3,
    );
    expect(invalid).toHaveLength(0);
  });

  it('every topicId in exercises matches a topic in TOPICS', () => {
    const exerciseTopicIds = new Set(ALL_EXERCISES.map((e) => e.topicId));
    for (const id of exerciseTopicIds) {
      expect(TOPIC_IDS.has(id)).toBe(true);
    }
  });

  it('EXERCISE_MAP has same count as ALL_EXERCISES', () => {
    expect(EXERCISE_MAP.size).toBe(ALL_EXERCISES.length);
  });
});
