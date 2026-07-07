# Design: Algebra de Baldor Mastery App

## Technical Approach

Offline-first PWA using Next.js 15 App Router. RSC renders static content (topic lists, dashboard shell); client components handle all interactive state (exercises, timer, review queue). IndexedDB via Dexie.js is the single source of truth for user state -- no API layer, no backend. SM-2 scheduling delegated to `supermemo` npm; thin adapter maps multiple-choice results to quality grades. Serwist precaches the app shell and exercise JSON at install time.

## Architecture Decisions

| Decision | Choice | Alternatives Rejected | Rationale |
|----------|--------|----------------------|-----------|
| State location | Dexie.js (IndexedDB) only | localStorage; Zustand + localStorage | IndexedDB handles structured queries (due cards by date), survives large datasets, and Dexie provides reactive hooks (`useLiveQuery`) that eliminate manual sync |
| Exercise format | Static JSON in `src/data/exercises/` | MDX files; CMS-fetched | JSON is importable at build time, type-safe with TS, trivial to validate. No runtime fetch needed. MDX adds unnecessary rendering complexity for multiple-choice |
| KaTeX rendering | `react-katex` client component | Server-side KaTeX to HTML string | Exercises are interactive client components already -- rendering KaTeX on the client avoids hydration mismatch and keeps the dependency boundary clean |
| SM-2 quality mapping | Binary: correct=4, incorrect=1 | Full 0-5 scale from timing | MVP uses multiple-choice -- no partial credit or response-time signal. Binary mapping is honest about the data we have. Can refine in v2 with free-form input |
| Project structure | `src/` prefix (src/app, src/lib, etc.) | Root-level app/ | `src/` keeps config files (next.config, tailwind) at root, application code namespaced. Standard Next.js convention |
| Component organization | Atomic design (atoms/molecules/organisms) | Feature folders | Atomic design maps well to a UI-heavy app with reusable math rendering atoms and exercise card molecules across multiple routes |

## Data Flow

```
Exercise JSON (build-time import)
        |
        v
  [ExerciseCard]  <--  useLiveQuery(dexie)  <--  [Dexie IndexedDB]
        |                                              ^
        | answer event                                 |
        v                                              |
  [answerExercise()]                                   |
        |                                              |
        +-- update userProgress (consecutiveCorrect)---+
        |                                              |
        +-- supermemo(card, quality) -> new SM2 state--+
        |
        v
  [mastery check: consecutiveCorrect >= 4?]
        |
        +-- yes --> unlock next topic, show MasteryBadge
        +-- no  --> continue session
```

```
Daily Review Flow:
  [/review page load]
        |
        v
  useLiveQuery: sm2Cards.where('dueDate').belowOrEqual(today)
        |
        v
  [ReviewQueue component] --> [ExerciseCard] --> answerExercise() --> SM2 update
```

## Project Structure

```
src/
  app/
    layout.tsx              -- root layout, font loading, metadata
    page.tsx                -- dashboard (progress overview)
    onboarding/page.tsx     -- commitment + pace calculator
    topics/
      page.tsx              -- topic browser grid
      [topicId]/page.tsx    -- lesson view for a single topic
    session/page.tsx        -- active Pomodoro session
    review/page.tsx         -- SM-2 daily review queue
    manifest.ts             -- PWA manifest generation
  components/
    atoms/
      KatexBlock.tsx        -- wraps react-katex InlineMath/BlockMath
      MasteryBadge.tsx      -- status icon (locked/active/mastered)
      StreakCounter.tsx      -- current streak display
      TimerDisplay.tsx      -- mm:ss countdown
    molecules/
      ExerciseCard.tsx      -- question + options + feedback + KaTeX
      TopicCard.tsx          -- topic thumbnail with status badge
      SessionSummary.tsx    -- post-session stats
    organisms/
      PomodoroTimer.tsx     -- full timer with start/pause/reset + phase labels
      TopicGrid.tsx         -- grid of TopicCards with filtering
      ReviewQueue.tsx       -- card-by-card review with progress bar
  lib/
    db/
      schema.ts             -- Dexie database class + table definitions
      hooks.ts              -- useLiveQuery wrappers (useTopics, useDueCards, etc.)
      seed.ts               -- first-run seeding of topics + exercises from JSON
    sm2/
      adapter.ts            -- wraps supermemo: answerCard(card, correct) -> updated card
      quality.ts            -- maps boolean correct/incorrect to SM-2 quality grade
    pomodoro/
      engine.ts             -- timer state machine (focus/break/longBreak)
    mastery/
      gate.ts               -- checkMastery(progress) -> boolean
      unlock.ts             -- unlockNextTopic(currentTopicId, db)
  hooks/
    usePomodoro.ts          -- React hook wrapping pomodoro engine
    useSM2.ts               -- React hook: answer + update card in one call
    useDexie.ts             -- re-export of db/hooks for convenience
  data/
    topics.json             -- topic definitions (id, title, group, order)
    exercises/
      topic-01.json         -- exercises for topic 1
      ...
      topic-13.json         -- exercises for topic 13 (MVP)
  types/
    index.ts                -- all shared TypeScript interfaces
public/
  icons/                    -- PWA icons (192, 512)
  sw.ts                     -- Serwist service worker entry
```

## Interfaces / Contracts

```typescript
// src/types/index.ts

interface Topic {
  id: string;                    // "topic-01"
  title: string;                 // "Suma algebraica"
  group: 'fundamentos' | 'ecuaciones';
  order: number;                 // sequential, drives unlock order
  totalExercises: number;
}

interface Exercise {
  id: string;                    // "topic-01-ex-03"
  topicId: string;
  question: string;              // plain text or KaTeX string
  katex?: string;                // optional standalone KaTeX expression
  options: string[];             // 4 choices (may contain KaTeX)
  correctIndex: number;          // 0-3
}

interface UserTopicProgress {
  topicId: string;               // PK
  status: 'locked' | 'available' | 'in_progress' | 'mastered';
  consecutiveCorrect: number;    // resets on wrong answer
  totalAttempts: number;
  totalCorrect: number;
  lastStudied?: Date;
}

interface SM2Card {
  exerciseId: string;            // PK
  topicId: string;               // index for topic-scoped queries
  interval: number;              // days
  repetitions: number;
  easeFactor: number;
  dueDate: string;               // ISO date string for indexing
}

interface PomodoroSession {
  id?: number;                   // auto-increment
  topicId: string;
  startedAt: Date;
  completedAt?: Date;
  exercisesAttempted: number;
  correctCount: number;
  phase: 'focus' | 'break' | 'longBreak';
}

interface StudyStreak {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string;         // ISO date
}
```

## Dexie Schema (v1)

```typescript
// src/lib/db/schema.ts
import Dexie, { type Table } from 'dexie';

class AlgebraDB extends Dexie {
  topics!: Table<Topic>;
  exercises!: Table<Exercise>;
  userProgress!: Table<UserTopicProgress>;
  sm2Cards!: Table<SM2Card>;
  pomodoroSessions!: Table<PomodoroSession>;

  constructor() {
    super('algebra-baldor');
    this.version(1).stores({
      topics: 'id, group, order',
      exercises: 'id, topicId',
      userProgress: 'topicId, status',
      sm2Cards: 'exerciseId, topicId, dueDate',
      pomodoroSessions: '++id, topicId, startedAt',
    });
  }
}

export const db = new AlgebraDB();
```

Key index choices: `sm2Cards.dueDate` enables `where('dueDate').belowOrEqual(today)` for the review queue. `userProgress.status` enables quick dashboard counts. `topics.order` drives unlock sequence.

## SM-2 Integration

```
1. First attempt on exercise -> create SM2Card with supermemo defaults
2. Answer submitted -> map to quality: correct=4, incorrect=1
3. Call supermemo(cardState, quality) -> new { interval, repetitions, easeFactor }
4. Update dueDate = today + interval days
5. Save to Dexie sm2Cards table
6. /review page: query sm2Cards.where('dueDate').belowOrEqual(today)
```

The `supermemo` package expects `{ interval, repetitions, efactor }` and a quality grade 0-5. Our adapter normalizes the field names (efactor vs easeFactor) and ensures new cards start with the package's default initial state.

## Offline Strategy (Serwist)

| Resource | Strategy | Rationale |
|----------|----------|-----------|
| App shell (HTML, JS, CSS) | Precache at install | Core navigation must work offline immediately |
| Exercise JSON files | Precache at install | Small (~50KB total MVP), must be available offline |
| KaTeX CSS + fonts | Precache at install | Math rendering breaks without these assets |
| Next.js RSC payloads | StaleWhileRevalidate | Dashboard data comes from IndexedDB anyway; RSC payload is just the shell |
| Images/icons | CacheFirst | Static assets, rarely change |

Service worker entry at `public/sw.ts` using `@serwist/next` plugin. `next.config.ts` integrates via `withSerwist()` wrapper.

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | SM-2 adapter (quality mapping, card state transitions) | Vitest, mock supermemo |
| Unit | Mastery gate logic (consecutive correct threshold) | Vitest, pure functions |
| Unit | Pomodoro engine (state transitions, timer math) | Vitest, pure functions |
| Integration | Dexie CRUD + query (seed, read, update progress) | Vitest + fake-indexeddb |
| Component | ExerciseCard renders KaTeX, handles answer selection | Vitest + Testing Library |
| E2E | Full session flow: pick topic -> answer exercises -> mastery unlock | Playwright |

## Migration / Rollout

No migration required. Greenfield project. Dexie schema versioning (starting at v1) will handle future migrations when schema evolves.

## Open Questions

- [ ] KaTeX string escaping convention for exercise JSON -- need to validate that backslashes survive JSON parse correctly (test with first topic batch)
- [ ] `supermemo` npm last published 2021 -- verify it works with current Node/TS; fallback is reimplementing the 20-line SM-2 algorithm directly
