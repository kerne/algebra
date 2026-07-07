import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConceptReminderStrip } from '@/components/molecules/ConceptReminderStrip';
import { LESSON_CONCEPTS } from '@/data/lessons';
import { TOPICS } from '@/data/topics';
import type { SessionPhase } from '@/types';

// S10: Integration smoke — ConceptReminderStrip visibility logic
// Tests the component that is conditionally rendered in session/page.tsx.
// Full session page rendering would require mocking Dexie and Next.js router.

const SHOW_STRIP_PHASES: SessionPhase[] = ['example-1', 'practice-1', 'example-2', 'practice-2', 'quiz'];
const HIDE_STRIP_PHASES: SessionPhase[] = ['concept', 'complete'];

const sampleConcept = LESSON_CONCEPTS[0];

describe('Session integration: ConceptReminderStrip visibility', () => {
  it('S10: renders ConceptReminderStrip for all "show" phases without errors', () => {
    for (const phase of SHOW_STRIP_PHASES) {
      const { unmount } = render(
        <ConceptReminderStrip key={phase} concept={sampleConcept} />,
      );
      expect(screen.getByRole('button')).toBeInTheDocument();
      unmount();
    }
  });

  it('S10: ConceptReminderStrip resets to collapsed state on phase-key change', () => {
    const { rerender } = render(
      <ConceptReminderStrip key="example-1" concept={sampleConcept} />,
    );
    fireEvent.click(screen.getByRole('button')); // expand
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');

    // Simulate phase transition: pass new key → component remounts
    rerender(<ConceptReminderStrip key="practice-1" concept={sampleConcept} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('S10: strip does not include summary or extendedExplanation content', () => {
    render(<ConceptReminderStrip concept={sampleConcept} />);
    // Summary should not be present
    expect(screen.queryByText(sampleConcept.summary)).not.toBeInTheDocument();
    // extendedExplanation should not be present
    if (sampleConcept.extendedExplanation) {
      const firstPara = sampleConcept.extendedExplanation.split('\n\n')[0];
      expect(screen.queryByText(firstPara)).not.toBeInTheDocument();
    }
  });

  it('S10: lesson data exports one concept per topic with required enrichment', () => {
    expect(LESSON_CONCEPTS).toHaveLength(TOPICS.length);
    for (const concept of LESSON_CONCEPTS) {
      expect(concept.extendedExplanation).toBeTruthy();
      expect(concept.commonErrors?.length).toBeGreaterThanOrEqual(2);
    }
  });
});
