import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TopicPositionBadge } from '@/components/atoms/TopicPositionBadge';

describe('TopicPositionBadge', () => {
  // S6: topic position badge
  it('S6: renders correct position text "Tema 5 de 13"', () => {
    render(
      <TopicPositionBadge currentOrder={5} totalTopics={13} />,
    );
    expect(screen.getByText('Tema 5 de 13')).toBeInTheDocument();
  });

  it('renders first topic correctly', () => {
    render(
      <TopicPositionBadge currentOrder={1} totalTopics={13} />,
    );
    expect(screen.getByText('Tema 1 de 13')).toBeInTheDocument();
  });

  it('renders last topic correctly', () => {
    render(
      <TopicPositionBadge currentOrder={13} totalTopics={13} />,
    );
    expect(screen.getByText('Tema 13 de 13')).toBeInTheDocument();
  });
});
