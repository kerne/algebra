import { describe, it, expect } from 'vitest';
import { LESSON_CONCEPTS, WORKED_EXAMPLES } from '@/data/lessons';
import { TOPICS } from '@/data/topics';

describe('Lessons data barrel', () => {
  it('S9: exports one LessonConcept per topic', () => {
    expect(LESSON_CONCEPTS).toHaveLength(TOPICS.length);
  });

  it('S9: every topic in TOPICS has a corresponding LessonConcept', () => {
    const conceptTopicIds = new Set(LESSON_CONCEPTS.map((c) => c.topicId));
    for (const topic of TOPICS) {
      expect(conceptTopicIds.has(topic.id)).toBe(true);
    }
  });

  it('S9: every LessonConcept has a non-empty extendedExplanation', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.extendedExplanation).toBeTruthy();
      expect(concept.extendedExplanation!.length).toBeGreaterThan(10);
    }
  });

  it('S9: every LessonConcept has commonErrors with at least 2 items', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.commonErrors).toBeDefined();
      expect(concept.commonErrors!.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('mastery: every LessonConcept has a non-empty intuition', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.intuition, `Topic ${concept.topicId} must have intuition`).toBeTruthy();
      expect(concept.intuition!.length).toBeGreaterThan(50);
    }
  });

  it('mastery: every LessonConcept has a strategy with at least 3 steps', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.strategy, `Topic ${concept.topicId} must have strategy`).toBeDefined();
      expect(concept.strategy!.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('mastery: every LessonConcept has connections with at least 2 items', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.connections, `Topic ${concept.topicId} must have connections`).toBeDefined();
      expect(concept.connections!.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('mastery: every LessonConcept has masteryCheck with at least 2 questions', () => {
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.masteryCheck, `Topic ${concept.topicId} must have masteryCheck`).toBeDefined();
      expect(concept.masteryCheck!.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('exports WORKED_EXAMPLES with 2 examples per topic', () => {
    expect(WORKED_EXAMPLES).toHaveLength(TOPICS.length * 2);
  });

  it('at least one worked example step per topic has a conceptRef', () => {
    const topicIds = TOPICS.map((t) => t.id);
    for (const topicId of topicIds) {
      const examples = WORKED_EXAMPLES.filter((e) => e.topicId === topicId);
      const allSteps = examples.flatMap((e) => e.steps);
      const hasConceptRef = allSteps.some((s) => s.conceptRef);
      expect(hasConceptRef, `Topic ${topicId} should have at least one step with conceptRef`).toBe(true);
    }
  });
});
