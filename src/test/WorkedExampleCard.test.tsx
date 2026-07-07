import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WorkedExampleCard } from '@/components/molecules/WorkedExampleCard';
import type { WorkedExample } from '@/types';

const exampleWithConceptRef: WorkedExample = {
  id: 'test-ex1',
  topicId: 'test-topic',
  problem: 'Problema de prueba',
  steps: [
    { explanation: 'Primer paso con conceptRef', expression: 'x = 1', conceptRef: 'Distributividad' },
    { explanation: 'Segundo paso sin conceptRef', expression: 'x = 2' },
  ],
  conclusion: 'Resultado final',
};

describe('WorkedExampleCard', () => {
  // S4: conceptRef chip
  it('S4: renders conceptRef chip on step that has conceptRef', () => {
    render(<WorkedExampleCard example={exampleWithConceptRef} onContinue={() => {}} />);
    // Reveal solution to show steps
    fireEvent.click(screen.getByText('Revelar solución'));
    expect(screen.getByText('Distributividad')).toBeInTheDocument();
  });

  it('S4: does not render chip for step without conceptRef', () => {
    render(<WorkedExampleCard example={exampleWithConceptRef} onContinue={() => {}} />);
    fireEvent.click(screen.getByText('Revelar solución'));
    // Only one chip should exist (for step 0)
    const chips = screen.queryAllByText('Distributividad');
    expect(chips).toHaveLength(1);
    // Step 2 text is visible after advancing
    fireEvent.click(screen.getByText(/siguiente paso/i));
    // Still only one chip
    expect(screen.queryAllByText('Distributividad')).toHaveLength(1);
  });

  it('S4: example without any conceptRef renders without chip', () => {
    const exampleNoRef: WorkedExample = {
      ...exampleWithConceptRef,
      steps: [
        { explanation: 'Paso sin ref', expression: 'x = 1' },
      ],
    };
    render(<WorkedExampleCard example={exampleNoRef} onContinue={() => {}} />);
    fireEvent.click(screen.getByText('Revelar solución'));
    expect(screen.queryByText('Distributividad')).not.toBeInTheDocument();
  });
});
