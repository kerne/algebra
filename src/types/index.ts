// Topic
export interface Topic {
  id: string;
  title: string;
  group: TopicGroup;
  prerequisiteIds: string[];
  totalExercises: number;
  order: number;
}

export type TopicGroup =
  | 'fundamentos'
  | 'ecuaciones'
  | 'potencias-raices'
  | 'funciones-progresiones'
  | 'combinatoria'
  | 'algebra-avanzada'
  | 'geometria-analitica';

export type TopicStatus = 'locked' | 'available' | 'in_progress' | 'mastered';

// Exercise
export interface Exercise {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  katexExpression?: string;
  explanation: string;
  conceptRef?: string; // short stable label matching a key point, e.g. "Propiedad conmutativa"
}

// User Progress
export interface UserTopicProgress {
  topicId: string;
  status: TopicStatus;
  consecutiveCorrect: number;
  totalAttempted: number;
  totalCorrect: number;
  lastStudiedAt?: Date;
  masteredAt?: Date;
}

// SM-2 Card
export interface SM2Card {
  id?: number;
  exerciseId: string;
  topicId: string;
  interval: number;
  repetitions: number;
  efactor: number;
  dueDate: string; // ISO date string for Dexie indexing
}

// Pomodoro Session
export interface PomodoroSession {
  id?: number;
  topicId: string;
  startedAt: Date;
  completedAt?: Date;
  durationMinutes: number;
  exercisesAttempted: number;
  correctCount: number;
  status: 'active' | 'completed' | 'abandoned';
}

// Study Streak
export interface StudyStreak {
  id?: number;
  date: string; // ISO date string
  sessionsCompleted: number;
  exercisesAttempted: number;
  correctCount: number;
}

// SM-2 quality score (0-5)
export type SM2Quality = 0 | 1 | 2 | 3 | 4 | 5;

// Worked example (step-by-step solution shown to user)
export interface WorkedExample {
  id: string;
  topicId: string;
  problem: string;
  katexExpression?: string;
  steps: {
    explanation: string;
    expression?: string; // KaTeX for this step
    conceptRef?: string; // short stable label, e.g. "Distributividad"
  }[];
  conclusion: string; // final answer
}

// Lesson concept card (brief explanation before examples)
export interface LessonConcept {
  topicId: string;
  summary: string;          // 2-3 sentences explaining the concept
  keyPoints: string[];      // 3-5 bullet points
  formula?: string;         // main KaTeX formula if any
  extendedExplanation?: string;  // 2-3 paragraphs; deeper explanation for "Leer más"
  commonErrors?: string[];       // 2-3 common student mistakes

  // ── Mastery layers: turn "remembering" into "mastering" ──
  intuition?: string;       // The deep "why": the mental model an expert has. 1-2 paragraphs or a powerful analogy.
  strategy?: string[];      // Decision tree / attack plan: WHEN to use WHICH technique. Ordered steps.
  connections?: string[];   // How this topic links to others — builds a knowledge network, not islands.
  masteryCheck?: string[];  // Self-assessment questions probing deep understanding, not calculation.
}

// Session phases for the Example-Problem Pairs flow
export type SessionPhase =
  | 'concept'
  | 'example-1'
  | 'practice-1'
  | 'example-2'
  | 'practice-2'
  | 'quiz'
  | 'complete';
