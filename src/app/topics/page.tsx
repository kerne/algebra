'use client';
import { useRouter } from 'next/navigation';
import { TopicList } from '@/components/organisms/TopicList';
import { useAllProgress } from '@/hooks/useDexie';

export default function TopicsPage() {
  const router = useRouter();
  const allProgress = useAllProgress();

  const masteredCount = (allProgress ?? []).filter((p) => p.status === 'mastered').length;

  return (
    <main className="flex flex-col gap-6 py-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-100">Temas</h1>
        {masteredCount > 0 && (
          <span className="inline-flex items-center rounded-full bg-green-900 px-3 py-1 text-xs font-semibold text-green-300">
            {masteredCount} dominados
          </span>
        )}
      </header>

      <TopicList onSelectTopic={(topicId) => router.push(`/topics/${topicId}`)} />
    </main>
  );
}
