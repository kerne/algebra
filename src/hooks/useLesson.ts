'use client';
import { useState, useCallback } from 'react';
import type { Exercise, LessonConcept, SessionPhase, WorkedExample } from '@/types';
import { LESSON_CONCEPT_MAP, getWorkedExamples } from '@/data/lessons';
import { ALL_EXERCISES } from '@/data/exercises';
import { recordAttempt } from '@/lib/mastery';
import { createCard, updateCard, resultToQuality } from '@/lib/sm2';
import { db } from '@/lib/db/schema';

// How many quiz questions per session
const QUIZ_SIZE = 5;

interface LessonState {
  phase: SessionPhase;
  quizIndex: number;
  quizCorrect: number;
  consecutiveCorrect: number; // within the current quiz run (for SM-2 quality)
}

interface UseLessonReturn {
  phase: SessionPhase;
  concept: LessonConcept | null;
  currentExample: WorkedExample | null;
  currentExercise: Exercise | null;
  quizIndex: number;
  quizScore: { correct: number; total: number };
  advancePhase: () => void;
  answerExercise: (selectedIndex: number) => Promise<boolean>;
  nextQuizQuestion: () => void;
  resetLesson: () => void;
}

export function useLesson(topicId: string, initialPhase: SessionPhase = 'concept'): UseLessonReturn {
  const [lessonState, setLessonState] = useState<LessonState>({
    phase: initialPhase,
    quizIndex: 0,
    quizCorrect: 0,
    consecutiveCorrect: 0,
  });

  // Static data derived from topicId
  const concept = LESSON_CONCEPT_MAP.get(topicId) ?? null;
  const examples = getWorkedExamples(topicId);
  const topicExercises = ALL_EXERCISES.filter((e) => e.topicId === topicId);

  // Exercise selection
  // practice-1 → exercises[0], practice-2 → exercises[1], quiz → exercises[2..6]
  const getCurrentExercise = (phase: SessionPhase, quizIndex: number): Exercise | null => {
    if (phase === 'practice-1') return topicExercises[0] ?? null;
    if (phase === 'practice-2') return topicExercises[1] ?? null;
    if (phase === 'quiz') return topicExercises[2 + quizIndex] ?? null;
    return null;
  };

  const getCurrentExample = (phase: SessionPhase): WorkedExample | null => {
    if (!examples) return null;
    if (phase === 'example-1') return examples[0];
    if (phase === 'example-2') return examples[1];
    return null;
  };

  // Phase transition map
  const nextPhase: Record<SessionPhase, SessionPhase> = {
    concept: 'example-1',
    'example-1': 'practice-1',
    'practice-1': 'example-2',
    'example-2': 'practice-2',
    'practice-2': 'quiz',
    quiz: 'quiz', // quiz advances internally via quizIndex
    complete: 'complete',
  };

  const advancePhase = useCallback(() => {
    setLessonState((prev) => {
      const next = nextPhase[prev.phase];
      return { ...prev, phase: next };
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const answerExercise = useCallback(
    async (selectedIndex: number): Promise<boolean> => {
      const { phase, quizIndex, quizCorrect, consecutiveCorrect } = lessonState;

      const exercise = getCurrentExercise(phase, quizIndex);
      if (!exercise) return false;

      const isCorrect = selectedIndex === exercise.correctIndex;
      const newConsecutive = isCorrect ? consecutiveCorrect + 1 : 0;

      // Always persist the attempt
      await recordAttempt(topicId, isCorrect);

      // SM-2 update for quiz phase only (mastery check)
      if (phase === 'quiz') {
        const existingCard = await db.sm2Cards
          .where('exerciseId')
          .equals(exercise.id)
          .first();

        const quality = resultToQuality(isCorrect, newConsecutive);

        if (existingCard) {
          const updated = updateCard(existingCard, quality);
          if (existingCard.id !== undefined) {
            await db.sm2Cards.update(existingCard.id, {
              interval: updated.interval,
              repetitions: updated.repetitions,
              efactor: updated.efactor,
              dueDate: updated.dueDate,
            });
          }
        } else {
          const newCard = createCard(exercise.id, topicId);
          await db.sm2Cards.add(newCard);
        }

        const newQuizCorrect = quizCorrect + (isCorrect ? 1 : 0);

        // Only update score — quizIndex advances via nextQuizQuestion()
        // so ExerciseCard feedback is shown against the correct exercise
        setLessonState((prev) => ({
          ...prev,
          quizCorrect: newQuizCorrect,
          consecutiveCorrect: newConsecutive,
        }));
      } else {
        // Practice phases: just record, caller handles feedback + advance
        setLessonState((prev) => ({
          ...prev,
          consecutiveCorrect: newConsecutive,
        }));
      }

      return isCorrect;
    },
    [lessonState, topicId], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const nextQuizQuestion = useCallback(() => {
    setLessonState((prev) => {
      const newQuizIndex = prev.quizIndex + 1;
      const quizDone = newQuizIndex >= QUIZ_SIZE;
      return {
        ...prev,
        phase: quizDone ? 'complete' : 'quiz',
        quizIndex: quizDone ? prev.quizIndex : newQuizIndex,
      };
    });
  }, []);

  const resetLesson = useCallback(() => {
    setLessonState({
      phase: 'quiz', // always resume at quiz — concept/examples only needed once
      quizIndex: 0,
      quizCorrect: 0,
      consecutiveCorrect: 0,
    });
  }, []);

  const { phase, quizIndex, quizCorrect, consecutiveCorrect: _cc } = lessonState;

  return {
    phase,
    concept,
    currentExample: getCurrentExample(phase),
    currentExercise: getCurrentExercise(phase, quizIndex),
    quizIndex,
    quizScore: { correct: quizCorrect, total: QUIZ_SIZE },
    advancePhase,
    answerExercise,
    nextQuizQuestion,
    resetLesson,
  };
}
