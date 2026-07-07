import type { TopicStatus } from '@/types';

interface MasteryBadgeProps {
  status: TopicStatus;
}

const BADGE_CONFIG: Record<TopicStatus, { label: string; dot: string; text: string; bg: string; border: string }> = {
  locked: {
    label: 'Bloqueado',
    dot: '#52525b',
    text: '#71717a',
    bg: 'transparent',
    border: '#27272a',
  },
  available: {
    label: 'Disponible',
    dot: 'var(--accent-light)',
    text: 'var(--accent-light)',
    bg: 'var(--accent-subtle)',
    border: 'rgba(99,102,241,0.3)',
  },
  in_progress: {
    label: 'En curso',
    dot: '#fbbf24',
    text: '#fbbf24',
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.25)',
  },
  mastered: {
    label: 'Dominado',
    dot: 'var(--success)',
    text: '#4ade80',
    bg: 'var(--success-subtle)',
    border: 'rgba(34,197,94,0.25)',
  },
};

export function MasteryBadge({ status }: MasteryBadgeProps) {
  const cfg = BADGE_CONFIG[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium"
      style={{ color: cfg.text, background: cfg.bg, border: `1px solid ${cfg.border}` }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ background: cfg.dot }}
        aria-hidden="true"
      />
      {cfg.label}
    </span>
  );
}
