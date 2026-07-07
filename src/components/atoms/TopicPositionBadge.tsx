interface TopicPositionBadgeProps {
  currentOrder: number;
  totalTopics: number;
}

export function TopicPositionBadge({ currentOrder, totalTopics }: TopicPositionBadgeProps) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        color: 'var(--text-muted)',
      }}
    >
      Tema {currentOrder} de {totalTopics}
    </span>
  );
}
