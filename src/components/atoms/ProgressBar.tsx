interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  color?: string;
}

export function ProgressBar({ value, max, label, color = 'bg-blue-500' }: ProgressBarProps) {
  const percentage = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));

  return (
    <div className="w-full">
      {label !== undefined && (
        <div className="mb-1.5 flex justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>{label}</span>
          <span style={{ color: 'var(--text-secondary)' }}>{percentage}%</span>
        </div>
      )}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full"
        style={{ background: 'var(--border)' }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
