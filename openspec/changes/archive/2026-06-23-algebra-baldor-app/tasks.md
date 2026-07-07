# Tasks: Algebra de Baldor Mastery App

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 2 000 – 3 000 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 (scaffold + types + DB) → PR 2 (data bank) → PR 3 (core logic) → PR 4 (UI) → PR 5 (routes) → PR 6 (PWA) → PR 7 (tests) |
| Delivery strategy | exception-ok |
| Chain strategy | size-exception |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: size-exception
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Scaffold + all TS types + Dexie schema | PR 1 | foundation; everything else depends on this |
| 2 | Static data JSON (195 exercises) | PR 2 | data-only; no logic changes |
| 3 | Core logic hooks and adapters | PR 3 | depends on Unit 1 |
| 4 | Atomic UI components | PR 4 | depends on Units 1 + 3 |
| 5 | App routes and pages | PR 5 | depends on Units 3 + 4 |
| 6 | PWA / Serwist / manifest | PR 6 | depends on Unit 5 |
| 7 | Vitest setup and all unit + integration tests | PR 7 | depends on Units 1–6 |

---

## Phase 1 — Scaffold and Foundation

- [x] 1.1 (S) Run `npx create-next-app@latest` with TypeScript, App Router, Tailwind v4, `src/` dir, ESLint; verify `next dev` starts.
- [x] 1.2 (S) Install runtime deps: `katex react-katex dexie supermemo serwist @serwist/next`.
- [x] 1.3 (S) Install dev deps: `vitest @vitest/ui @testing-library/react fake-indexeddb`.
- [x] 1.4 (S) Create `src/types/index.ts` — export `Topic`, `Exercise`, `UserTopicProgress`, `SM2Card`, `PomodoroSession`, `StudyStreak` with exact field shapes from design doc.
- [x] 1.5 (M) Create `src/lib/db/schema.ts` — Dexie class `AlgebraDB` with five tables and all indexes: `topics (id, group, order)`, `exercises (id, topicId)`, `userProgress (topicId, status)`, `sm2Cards (exerciseId, topicId, dueDate)`, `pomodoroSessions (++id, topicId, startedAt)`.
- [x] 1.6 (S) Create `src/lib/db/hooks.ts` — re-export `useLiveQuery` wrappers: `useUserProgress(topicId)`, `useDueCards()`, `usePomodoroSessions(topicId)`.
- [x] 1.7 (S) Create `src/lib/db/seed.ts` — seed function that inserts all 13 topics into `topics` table on first run (idempotent via `bulkPut`).

## Phase 2 — Static Data Bank

- [x] 2.1 (S) Create `src/data/topics.ts` — 13 topic definitions (id, title, group: `fundamentos|ecuaciones`, order 1–13, description).
- [x] 2.2 (M) Create `src/data/exercises/fundamentos.ts` — 9 sets × 15 exercises each (135 total). Each exercise: `{ id, topicId, question, options[4], correctIndex, explanation?, katex? }`.
- [x] 2.3 (M) Create `src/data/exercises/ecuaciones.ts` — 4 sets × 15 exercises each (60 total). Same schema as 2.2.
- [x] 2.4 (S) Create `src/data/exercises/index.ts` — barrel that exports `getAllExercisesForTopic(topicId: string): Exercise[]`, validates schema at import time, throws descriptive error on malformed JSON.

## Phase 3 — Core Logic

- [x] 3.1 (S) Create `src/lib/sm2/quality.ts` — `mapAnswerToQuality(correct: boolean): number` returns 4 (correct) or 1 (incorrect).
- [x] 3.2 (S) Create `src/lib/sm2/adapter.ts` — `updateSM2Card(card: SM2Card, correct: boolean): SM2Card` calls `supermemo(cardState, quality)`, computes `dueDate = today + interval`, returns updated card.
- [x] 3.3 (S) Create `src/lib/mastery/gate.ts` — `checkMastery(consecutiveCorrect: number): boolean` returns `true` when `>= 4`.
- [x] 3.4 (S) Create `src/lib/mastery/unlock.ts` — `unlockNextTopic(db: AlgebraDB, masteredTopicId: string): Promise<void>` queries next `locked` topic in same group by order, sets it to `available`.
- [x] 3.5 (M) Create `src/lib/pomodoro/engine.ts` — pure timer logic: `PomodoroState` type, `tick(state): PomodoroState`, `pause/resume/reset` reducers; no side effects.
- [x] 3.6 (S) Create `src/hooks/usePomodoro.ts` — wraps `engine.ts` with `useReducer` + `useInterval`; exposes `{ timeLeft, phase, isRunning, start, pause, resume, reset }`.
- [x] 3.7 (S) Create `src/hooks/useSM2.ts` — `updateCard(exerciseId, correct)` reads card from Dexie, calls adapter, persists updated card.

## Phase 4 — UI Components (Atomic Design)

- [x] 4.1 (S) Create `src/components/atoms/KatexBlock.tsx` — `'use client'`; renders `InlineMath` or `BlockMath` from `react-katex`; catches render errors and shows fallback `<code>` tag.
- [x] 4.2 (S) Create `src/components/atoms/MasteryBadge.tsx` — displays `locked | available | in_progress | mastered` status with distinct icon/color per state.
- [x] 4.3 (S) Create `src/components/atoms/TimerDisplay.tsx` — formats seconds as `MM:SS`; colour changes to red when `timeLeft < 60`.
- [x] 4.4 (S) Create `src/components/atoms/ProgressBar.tsx` — accessible `<progress>` wrapper with numeric label; accepts `value` and `max` props.
- [x] 4.5 (M) Create `src/components/molecules/ExerciseCard.tsx` — `'use client'`; renders question (with `KatexBlock`), 4 option buttons, handles selection, shows green/red feedback + explanation within 300 ms, emits `onAnswer(correct: boolean)`.
- [x] 4.6 (S) Create `src/components/molecules/TopicCard.tsx` — renders topic title, `MasteryBadge`, and `ProgressBar` for `consecutiveCorrect / 4`.
- [x] 4.7 (M) Create `src/components/organisms/PomodoroTimer.tsx` — `'use client'`; composes `usePomodoro` + `TimerDisplay`; shows phase label (concept / examples / exercises / quiz); handles pause/resume UI.
- [x] 4.8 (M) Create `src/components/organisms/TopicGrid.tsx` — maps over 13 topics, renders `TopicCard` per topic with live status from `useLiveQuery`; locked topics are non-interactive.
- [x] 4.9 (M) Create `src/components/organisms/ReviewQueue.tsx` — `'use client'`; renders due SM-2 cards as a deck; each card shows exercise question via `ExerciseCard`; advances queue on answer.
- [x] 4.10 (S) Create `src/components/molecules/SessionSummary.tsx` — end-of-session screen: mastery result, exercises completed, time spent, SM-2 next due date.

## Phase 5 — Routes and Pages

- [x] 5.1 (S) Create `src/app/layout.tsx` — root layout with Tailwind globals, `<html lang="es">`, PWA meta tags, font setup.
- [x] 5.2 (M) Create `src/app/onboarding/page.tsx` — checks Dexie for `onboardingComplete` flag; if absent, shows 3-month plan + pace calculator + "Comprometerme" button that sets flag and redirects to `/`; if present, redirects immediately.
- [x] 5.3 (M) Create `src/app/page.tsx` (dashboard) — RSC shell; `useLiveQuery` for: topics mastered count, weekly Pomodoro count, streak, due cards count; renders "Review due" badge when `dueCards > 0`.
- [x] 5.4 (S) Create `src/app/topics/page.tsx` — server component; renders `TopicGrid` with all 13 topics.
- [x] 5.5 (M) Create `src/app/topics/[topicId]/page.tsx` — async params; validates `topicId`; renders concept explanation, worked examples (static markdown or JSX), and link to start session; calls `seed.ts` on first access.
- [x] 5.6 (M) Create `src/app/session/page.tsx` — `'use client'`; reads `topicId` from search params (async); orchestrates `PomodoroTimer` + `ExerciseCard` sequence; on completion writes `PomodoroSession` to Dexie and calls `useSM2.updateCard`.
- [x] 5.7 (M) Create `src/app/review/page.tsx` — `'use client'`; renders `ReviewQueue` with all due cards; on empty queue shows "No reviews due today".
- [x] 5.8 (S) Create `src/app/manifest.ts` — Next.js `MetadataRoute.Manifest`; `name`, `short_name`, icons 192 + 512, `theme_color`, `background_color`, `display: standalone`.

## Phase 6 — PWA and Offline

- [x] 6.1 (S) Create `next.config.ts` with `@serwist/next` plugin; set `swSrc: 'src/app/sw.ts'`, `swDest: 'public/sw.js'`.
- [x] 6.2 (M) Create `src/app/sw.ts` — Serwist service worker: precache app shell + all exercise JSON files + KaTeX CSS + KaTeX fonts; `StaleWhileRevalidate` for RSC payloads; `CacheFirst` for icons; cache-update listener that posts `sw-updated` message.
- [x] 6.3 (S) Add icons `public/icons/icon-192.png` and `public/icons/icon-512.png` (placeholder PNGs acceptable for MVP).
- [x] 6.4 (S) Create `src/hooks/useSWUpdate.ts` — listens for `sw-updated` message and triggers a banner prompting the user to reload.

## Phase 7 — Testing

- [x] 7.1 (S) Create `vitest.config.ts` — configure jsdom environment, `@testing-library/jest-dom` setup file, path alias `@/ → src/`.
- [x] 7.2 (S) Write `src/lib/sm2/adapter.test.ts` — unit tests: correct answer increases interval, incorrect resets repetitions, `dueDate` is always in the future.
- [x] 7.3 (S) Write `src/lib/mastery/gate.test.ts` — unit tests: 3 correct → false, 4 correct → true, streak broken → resets.
- [x] 7.4 (S) Write `src/lib/pomodoro/engine.test.ts` — unit tests: `tick` decrements, pause stops ticks, reset returns to 25:00.
- [x] 7.5 (M) Write `src/lib/db/schema.test.ts` — integration tests using `fake-indexeddb`: insert topic, insert progress, query due cards, verify `dueDate` index, verify `unlockNextTopic` side effect.
- [x] 7.6 (S) Write `src/data/index.test.ts` — unit test: `getAllExercisesForTopic` returns exactly 15 exercises for a valid topic, throws on unknown topicId.
