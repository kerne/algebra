'use client';
import { useAllProgress } from '@/hooks/useDexie';
import { TOPICS } from '@/data/topics';
import { TopicCard } from '@/components/molecules/TopicCard';
import { ProgressBar } from '@/components/atoms/ProgressBar';
import { groupProgress } from '@/lib/progress';
import type { TopicGroup } from '@/types';

interface TopicListProps {
  onSelectTopic: (topicId: string) => void;
}

const GROUP_LABELS: Record<TopicGroup, string> = {
  'fundamentos': 'Fundamentos',
  'ecuaciones': 'Ecuaciones',
  'potencias-raices': 'Potencias y Raíces',
  'funciones-progresiones': 'Funciones y Progresiones',
  'combinatoria': 'Combinatoria',
  'algebra-avanzada': 'Álgebra Avanzada',
  'geometria-analitica': 'Geometría Analítica',
};

// Preserve display order
const GROUP_ORDER: TopicGroup[] = [
  'fundamentos',
  'ecuaciones',
  'potencias-raices',
  'funciones-progresiones',
  'combinatoria',
  'algebra-avanzada',
  'geometria-analitica',
];

export function TopicList({ onSelectTopic }: TopicListProps) {
  const allProgress = useAllProgress() ?? [];

  const progressMap = new Map(allProgress.map((p) => [p.topicId, p]));
  const masteredIds = new Set(
    allProgress.filter((p) => p.status === 'mastered').map((p) => p.topicId),
  );

  // Derive effective progress for topics with no DB record yet
  function effectiveProgress(topicId: string, prerequisiteIds: string[]) {
    const stored = progressMap.get(topicId);
    if (stored) return stored;
    // No record: available if all prerequisites are mastered (or topic has none)
    const allPrereqsMet = prerequisiteIds.every((id) => masteredIds.has(id));
    return allPrereqsMet
      ? { topicId, status: 'available' as const, consecutiveCorrect: 0, totalAttempted: 0, totalCorrect: 0 }
      : undefined;
  }

  // Group topics, only include groups present in data
  const groupedTopics = GROUP_ORDER.reduce<Record<TopicGroup, typeof TOPICS>>(
    (acc, group) => {
      const topics = TOPICS.filter((t) => t.group === group);
      if (topics.length > 0) {
        acc[group] = topics;
      }
      return acc;
    },
    {} as Record<TopicGroup, typeof TOPICS>,
  );

  return (
    <div className="flex flex-col gap-6">
      {GROUP_ORDER.filter((g) => groupedTopics[g]?.length > 0).map((group) => {
        const topics = groupedTopics[group];
        const gProgress = groupProgress(group, allProgress);

        return (
          <section key={group} aria-labelledby={`group-${group}`}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2
                id={`group-${group}`}
                className="text-sm font-semibold uppercase tracking-wider text-neutral-400"
              >
                {GROUP_LABELS[group]}
              </h2>
              <div className="w-32">
                <ProgressBar
                  value={gProgress}
                  max={100}
                  color="bg-green-500"
                />
              </div>
            </div>

            <div className="grid gap-2 md:grid-cols-2">
              {topics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  progress={effectiveProgress(topic.id, topic.prerequisiteIds)}
                  onClick={() => onSelectTopic(topic.id)}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
