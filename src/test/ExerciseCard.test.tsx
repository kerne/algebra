import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';
import type { Exercise } from '@/types';

const exerciseWithConceptRef: Exercise = {
  id: 'test-ex-001',
  topicId: 'test-topic',
  question: '¿Cuál es el resultado de 2 + 2?',
  options: ['3', '4', '5', '6'],
  correctIndex: 1,
  explanation: 'La suma de 2 y 2 es 4.',
  conceptRef: 'Propiedad conmutativa',
};

const exerciseWithoutConceptRef: Exercise = {
  ...exerciseWithConceptRef,
  conceptRef: undefined,
};

describe('ExerciseCard', () => {
  // S5: conceptRef chip only post-answer
  it('S5: does not show conceptRef chip when showFeedback is false', () => {
    render(
      <ExerciseCard
        exercise={exerciseWithConceptRef}
        onAnswer={() => {}}
        showFeedback={false}
      />,
    );
    expect(screen.queryByText('Propiedad conmutativa')).not.toBeInTheDocument();
  });

  it('S5: shows conceptRef chip in explanation section when showFeedback is true', () => {
    render(
      <ExerciseCard
        exercise={exerciseWithConceptRef}
        onAnswer={() => {}}
        showFeedback={true}
        selectedIndex={1}
      />,
    );
    expect(screen.getByText('Propiedad conmutativa')).toBeInTheDocument();
  });

  it('S5: does not show chip when exercise has no conceptRef, even with showFeedback true', () => {
    render(
      <ExerciseCard
        exercise={exerciseWithoutConceptRef}
        onAnswer={() => {}}
        showFeedback={true}
        selectedIndex={1}
      />,
    );
    expect(screen.queryByText('Propiedad conmutativa')).not.toBeInTheDocument();
  });
});
