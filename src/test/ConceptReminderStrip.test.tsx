import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConceptReminderStrip } from '@/components/molecules/ConceptReminderStrip';
import type { LessonConcept } from '@/types';

const concept: LessonConcept = {
  topicId: 'test-topic',
  summary: 'Resumen que NO debe aparecer en el strip',
  keyPoints: ['Punto clave 1', 'Punto clave 2'],
  formula: 'a^2 + b^2 = c^2',
  extendedExplanation: 'Explicación extendida que NO debe aparecer en el strip',
  commonErrors: ['Error que NO debe aparecer'],
};

describe('ConceptReminderStrip', () => {
  // S7 & S8: toggle behavior
  it('S8: renders collapsed by default with aria-expanded="false"', () => {
    render(<ConceptReminderStrip concept={concept} />);
    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('S8: shows "Ver conceptos clave" toggle label when collapsed', () => {
    render(<ConceptReminderStrip concept={concept} />);
    expect(screen.getByText(/ver conceptos clave/i)).toBeInTheDocument();
  });

  it('S8: clicking toggle sets aria-expanded to true', () => {
    render(<ConceptReminderStrip concept={concept} />);
    const toggleButton = screen.getByRole('button');
    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('S8: clicking toggle changes label to "Ocultar conceptos clave"', () => {
    render(<ConceptReminderStrip concept={concept} />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText(/ocultar conceptos clave/i)).toBeInTheDocument();
  });

  it('S8: phase-transition reset via key remount — collapses when key changes', () => {
    const { rerender } = render(<ConceptReminderStrip key="example-1" concept={concept} />);
    fireEvent.click(screen.getByRole('button')); // expand
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    // Remount with new key (simulating phase change)
    rerender(<ConceptReminderStrip key="practice-1" concept={concept} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('does NOT render summary in the strip', () => {
    render(<ConceptReminderStrip concept={concept} />);
    expect(screen.queryByText('Resumen que NO debe aparecer en el strip')).not.toBeInTheDocument();
  });

  it('does NOT render extendedExplanation in the strip', () => {
    render(<ConceptReminderStrip concept={concept} />);
    expect(screen.queryByText('Explicación extendida que NO debe aparecer en el strip')).not.toBeInTheDocument();
  });

  it('does NOT render commonErrors in the strip', () => {
    render(<ConceptReminderStrip concept={concept} />);
    expect(screen.queryByText('Error que NO debe aparecer')).not.toBeInTheDocument();
  });

  it('shows key points when expanded', () => {
    render(<ConceptReminderStrip concept={concept} />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Punto clave 1')).toBeInTheDocument();
    expect(screen.getByText('Punto clave 2')).toBeInTheDocument();
  });
});
