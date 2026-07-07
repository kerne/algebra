'use client';
import { useCallback, useState, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { TOPIC_MAP, TOPICS } from '@/data/topics';
import { useLesson } from '@/hooks/useLesson';
import { useTopicProgress } from '@/hooks/useDexie';
import { ConceptCard } from '@/components/molecules/ConceptCard';
import { WorkedExampleCard } from '@/components/molecules/WorkedExampleCard';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';
import { SessionSummary } from '@/components/molecules/SessionSummary';
import { TopicPositionBadge } from '@/components/atoms/TopicPositionBadge';
import { ConceptReminderStrip } from '@/components/molecules/ConceptReminderStrip';
import type { SessionPhase } from '@/types';

// Phase order for the progress dots
const PHASE_ORDER: SessionPhase[] = [
  'concept',
  'example-1',
  'practice-1',
  'example-2',
  'practice-2',
  'quiz',
  'complete',
];

const PHASE_LABELS: Record<SessionPhase, string> = {
  concept: 'Concepto',
  'example-1': 'Ejemplo 1',
  'practice-1': 'Práctica 1',
  'example-2': 'Ejemplo 2',
  'practice-2': 'Práctica 2',
  quiz: 'Quiz',
  complete: 'Fin',
};

interface PhaseDotProps {
  phase: SessionPhase;
  currentPhase: SessionPhase;
}

function PhaseDots({ currentPhase }: { currentPhase: SessionPhase }) {
  const currentIndex = PHASE_ORDER.indexOf(currentPhase);
  return (
    <div className="flex items-center justify-center gap-1.5" aria-label="Progreso de la lección">
      {PHASE_ORDER.map((phase, index) => (
        <div
          key={phase}
          title={PHASE_LABELS[phase]}
          className={[
            'h-2 rounded-full transition-all duration-300',
            index < currentIndex
              ? 'w-2 bg-blue-500'
              : index === currentIndex
                ? 'w-4 bg-blue-400'
                : 'w-2 bg-neutral-700',
          ].join(' ')}
        />
      ))}
    </div>
  );
}

function SessionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topicId = searchParams.get('topicId') ?? '';
  const existingProgress = useTopicProgress(topicId);

  // If the user has already studied this topic, skip straight to quiz
  const initialPhase: SessionPhase =
    existingProgress?.status === 'in_progress' || existingProgress?.status === 'mastered'
      ? 'quiz'
      : 'concept';

  const {
    phase,
    concept,
    currentExample,
    currentExercise,
    quizIndex,
    quizScore,
    advancePhase,
    answerExercise,
    nextQuizQuestion,
    resetLesson,
  } = useLesson(topicId, initialPhase);

  // Practice feedback state (shown momentarily before phase advance)
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(undefined);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [practiceAnswered, setPracticeAnswered] = useState(false);

  // Quiz feedback state (cleared per question)
  const [quizShowFeedback, setQuizShowFeedback] = useState(false);
  const [quizSelectedIndex, setQuizSelectedIndex] = useState<number | undefined>(undefined);
  const [quizAnswered, setQuizAnswered] = useState(false);

  // Mutex refs — prevent double-recording on fast/double clicks (state is async, refs are sync)
  const practiceAnswering = useRef(false);
  const quizAnswering = useRef(false);

  const topic = TOPIC_MAP.get(topicId);
  const topicOrder = topic ? TOPICS.findIndex((t) => t.id === topic.id) + 1 : 0;

  const handlePracticeAnswer = useCallback(
    async (index: number) => {
      if (practiceAnswering.current || showFeedback || practiceAnswered) return;
      practiceAnswering.current = true;
      const isCorrect = await answerExercise(index);
      setSelectedIndex(index);
      setShowFeedback(true);
      setLastAnswerCorrect(isCorrect);
      setPracticeAnswered(true);
    },
    [showFeedback, practiceAnswered, answerExercise],
  );

  const handlePracticeNext = useCallback(() => {
    practiceAnswering.current = false;
    setShowFeedback(false);
    setSelectedIndex(undefined);
    setLastAnswerCorrect(null);
    setPracticeAnswered(false);
    advancePhase();
  }, [advancePhase]);

  const handleQuizAnswer = useCallback(
    async (index: number) => {
      if (quizAnswering.current || quizShowFeedback || quizAnswered) return;
      quizAnswering.current = true;
      await answerExercise(index);
      setQuizSelectedIndex(index);
      setQuizShowFeedback(true);
      setQuizAnswered(true);
    },
    [quizShowFeedback, quizAnswered, answerExercise],
  );

  const handleQuizNext = useCallback(() => {
    quizAnswering.current = false;
    setQuizShowFeedback(false);
    setQuizSelectedIndex(undefined);
    setQuizAnswered(false);
    nextQuizQuestion(); // advances quizIndex AFTER feedback is cleared
  }, [nextQuizQuestion]);

  if (!topicId || !topic) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-neutral-400">Tema no encontrado.</p>
        <button
          onClick={() => router.push('/topics')}
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          Volver a temas
        </button>
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6 py-6">
      {/* Header */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg font-bold text-neutral-100">{topic.title}</h1>
            <div className="flex items-center gap-2">
              <p className="text-xs text-neutral-500 capitalize">{topic.group}</p>
              <TopicPositionBadge
                currentOrder={topicOrder}
                totalTopics={TOPICS.length}
              />
            </div>
          </div>
          <span className="rounded-full bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-400">
            {PHASE_LABELS[phase]}
          </span>
        </div>
        <PhaseDots currentPhase={phase} />
      </header>

      {/* Concept Reminder Strip — visible only during example/practice/quiz phases */}
      {concept && ['example-1', 'practice-1', 'example-2', 'practice-2', 'quiz'].includes(phase) && (
        <ConceptReminderStrip key={phase} concept={concept} />
      )}

      {/* Phase: Concept */}
      {phase === 'concept' && concept && (
        <ConceptCard concept={concept} onContinue={advancePhase} />
      )}

      {/* Phase: Example 1 */}
      {phase === 'example-1' && currentExample && (
        <WorkedExampleCard example={currentExample} onContinue={advancePhase} />
      )}

      {/* Phase: Practice 1 */}
      {phase === 'practice-1' && currentExercise && (
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Práctica 1 de 2 — aplicá lo que viste
          </p>
          <ExerciseCard
            exercise={currentExercise}
            onAnswer={handlePracticeAnswer}
            showFeedback={showFeedback}
            selectedIndex={selectedIndex}
            disabled={showFeedback}
          />
          {practiceAnswered && (
            <div className="flex flex-col gap-3">
              <p className={`text-sm font-medium ${lastAnswerCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {lastAnswerCorrect ? '¡Correcto!' : 'No fue esta vez — seguí intentando.'}
              </p>
              <button
                onClick={handlePracticeNext}
                className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Siguiente →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Phase: Example 2 */}
      {phase === 'example-2' && currentExample && (
        <WorkedExampleCard example={currentExample} onContinue={advancePhase} />
      )}

      {/* Phase: Practice 2 */}
      {phase === 'practice-2' && currentExercise && (
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Práctica 2 de 2 — variación del ejemplo
          </p>
          <ExerciseCard
            exercise={currentExercise}
            onAnswer={handlePracticeAnswer}
            showFeedback={showFeedback}
            selectedIndex={selectedIndex}
            disabled={showFeedback}
          />
          {practiceAnswered && (
            <div className="flex flex-col gap-3">
              <p className={`text-sm font-medium ${lastAnswerCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {lastAnswerCorrect ? '¡Correcto!' : 'No fue esta vez — seguí intentando.'}
              </p>
              <button
                onClick={handlePracticeNext}
                className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Siguiente →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Phase: Quiz */}
      {phase === 'quiz' && currentExercise && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Quiz de verificación
            </p>
            <span className="rounded-full bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-400">
              {quizIndex + 1} de {quizScore.total}
            </span>
          </div>
          <ExerciseCard
            exercise={currentExercise}
            onAnswer={handleQuizAnswer}
            showFeedback={quizShowFeedback}
            selectedIndex={quizSelectedIndex}
            disabled={quizShowFeedback}
          />
          {quizAnswered && (
            <button
              onClick={handleQuizNext}
              className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {quizIndex + 1 < quizScore.total ? 'Siguiente pregunta →' : 'Ver resultado →'}
            </button>
          )}
        </div>
      )}

      {/* Phase: Complete */}
      {phase === 'complete' && (
        <SessionSummary
          topicId={topicId}
          correctCount={quizScore.correct}
          totalAttempted={quizScore.total}
          onContinue={resetLesson}
          onFinish={() => router.push('/topics')}
        />
      )}
    </main>
  );
}

export default function SessionPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          <p className="text-neutral-500">Cargando sesión...</p>
        </main>
      }
    >
      <SessionContent />
    </Suspense>
  );
}
