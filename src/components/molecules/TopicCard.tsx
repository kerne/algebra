import type { Topic, UserTopicProgress } from '@/types';
import { MasteryBadge } from '@/components/atoms/MasteryBadge';
import { ProgressBar } from '@/components/atoms/ProgressBar';

interface TopicCardProps {
  topic: Topic;
  progress?: UserTopicProgress;
  onClick?: () => void;
}

function LockIcon() {
  return (
    <svg
      className="h-5 w-5 text-neutral-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V7a4.5 4.5 0 10-9 0v3.5M5 10.5h14a1 1 0 011 1V20a1 1 0 01-1 1H5a1 1 0 01-1-1v-8.5a1 1 0 011-1z"
      />
    </svg>
  );
}

export function TopicCard({ topic, progress, onClick }: TopicCardProps) {
  const status = progress?.status ?? 'locked';
  const isLocked = status === 'locked';
  const totalCorrect = progress?.totalCorrect ?? 0;
  const totalAttempted = progress?.totalAttempted ?? 0;
  const isMastered = status === 'mastered';

  return (
    <button
      onClick={isLocked ? undefined : onClick}
      disabled={isLocked}
      className={`w-full rounded-xl border p-4 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        isLocked
          ? 'cursor-not-allowed border-neutral-800 bg-neutral-900 opacity-60'
          : 'border-neutral-700 bg-neutral-800 hover:border-blue-500 hover:bg-neutral-700'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <p
            className={`text-sm font-semibold ${
              isLocked ? 'text-neutral-500' : 'text-neutral-100'
            }`}
          >
            {topic.title}
          </p>
          <p className="mt-0.5 text-xs capitalize text-neutral-500">
            {topic.group.replace(/-/g, ' ')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isLocked && <LockIcon />}
          <MasteryBadge status={status} />
        </div>
      </div>

      {!isLocked && (
        <div className="mt-3">
          {isMastered ? (
            <ProgressBar
              value={1}
              max={1}
              label="Dominado"
              color="bg-green-500"
            />
          ) : totalAttempted > 0 ? (
            <ProgressBar
              value={totalCorrect}
              max={totalAttempted}
              label={`${totalCorrect} / ${totalAttempted} correctas`}
              color="bg-blue-500"
            />
          ) : (
            <ProgressBar
              value={0}
              max={1}
              label="Sin intentos"
              color="bg-blue-500"
            />
          )}
        </div>
      )}
    </button>
  );
}
