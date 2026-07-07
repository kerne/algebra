'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ReviewQueue } from '@/components/organisms/ReviewQueue';
import { useDueCards } from '@/hooks/useDexie';

export default function ReviewPage() {
  const router = useRouter();
  const dueCards = useDueCards();

  // Empty state: no cards due at all
  if (dueCards.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 py-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-4xl">✅</p>
          <h1 className="text-xl font-bold text-neutral-100">¡Todo al día!</h1>
          <p className="text-sm text-neutral-400">
            No tenés tarjetas para repasar hoy. Volvé mañana.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Volver al inicio
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6 py-6">
      <header>
        <h1 className="text-2xl font-bold text-neutral-100">Repaso del día</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {dueCards.length}{' '}
          {dueCards.length === 1 ? 'tarjeta pendiente' : 'tarjetas pendientes'}
        </p>
      </header>

      <ReviewQueue onComplete={() => router.push('/')} />
    </main>
  );
}
