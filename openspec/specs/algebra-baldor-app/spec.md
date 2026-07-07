# Specification: Algebra de Baldor Mastery App

## Purpose

Full spec for a greenfield Next.js 15 PWA that teaches all 34 chapters of Álgebra de Baldor using Pomodoro sessions, SM-2 spaced repetition, and mastery gates. MVP covers 13 topics (Fundamentos 9 + Ecuaciones 4).

---

## Domain: exercise-engine

### Requirement: Exercise Bank Loading

The system MUST load all exercises for a topic from static JSON at build time. Each exercise MUST include: question text, up to 4 options, correct-answer index, KaTeX expressions where applicable, and an optional explanation.

#### Scenario: Load exercises for an available topic

- GIVEN a topic is in `available` or `in-progress` status
- WHEN the lesson view renders
- THEN 15 exercises for that topic are available in memory without a network request

#### Scenario: KaTeX expression renders offline

- GIVEN the user has loaded the app at least once (service worker active)
- WHEN an exercise contains a LaTeX string (e.g., `$x^2 + 2x + 1$`)
- THEN the expression renders as typeset math with no network dependency

#### Scenario: Invalid exercise JSON

- GIVEN a topic's JSON file is malformed or missing a required field
- WHEN the exercise engine initialises for that topic
- THEN the app renders a fallback error state and logs the error; it MUST NOT crash the entire session

### Requirement: Answer Validation and Feedback

The system MUST validate a selected answer immediately on submission and display feedback before advancing.

#### Scenario: Correct answer selected

- GIVEN an exercise is displayed with 4 options
- WHEN the user selects the correct option
- THEN the option highlights green and a brief success message appears within 300 ms
- AND the consecutive-correct counter increments by 1

#### Scenario: Incorrect answer selected

- GIVEN an exercise is displayed
- WHEN the user selects a wrong option
- THEN the option highlights red, the correct option is revealed, and an explanation (if present) is shown
- AND the consecutive-correct counter resets to 0

### Requirement: Mastery Gate

The system MUST mark a topic as `mastered` only after the user answers 4 consecutive exercises correctly within a single session.

#### Scenario: Mastery gate reached

- GIVEN the consecutive-correct counter for a topic is 3
- WHEN the user answers the next exercise correctly
- THEN the topic status transitions to `mastered`
- AND the next unlocked topic (if any) transitions from `locked` to `available`

#### Scenario: Streak broken before mastery

- GIVEN the consecutive-correct counter is 2
- WHEN the user answers incorrectly
- THEN the counter resets to 0 and the topic remains `in-progress`

---

## Domain: spaced-repetition

### Requirement: SM-2 Card Lifecycle

The system MUST create one SM-2 card per topic when that topic first enters `in-progress` status. Each card MUST track: repetition count, easiness factor, interval (days), and next-due date.

#### Scenario: Card created on first session start

- GIVEN a topic is `available`
- WHEN the user starts a Pomodoro session for it
- THEN an SM-2 card is persisted to IndexedDB with default values (EF=2.5, interval=1, repetitions=0)

#### Scenario: Card updated after session

- GIVEN an SM-2 card exists for a topic
- WHEN the session ends with a performance grade (0–5)
- THEN the system MUST recalculate EF, interval, and next-due date using the SM-2 algorithm
- AND persist the updated card to IndexedDB

### Requirement: Daily Review Queue

The system MUST surface all SM-2 cards whose next-due date is ≤ today's date as a review queue.

#### Scenario: Due cards surfaced on dashboard

- GIVEN 3 topics have SM-2 cards with next-due date ≤ today
- WHEN the user opens the dashboard
- THEN a "Review due" badge shows count 3
- AND a "Start Review" action is available

#### Scenario: No cards due

- GIVEN no SM-2 cards have next-due date ≤ today
- WHEN the user opens the dashboard
- THEN the review section shows "No reviews due today"

#### Scenario: Review queue works offline

- GIVEN the user has no network connection
- WHEN the user opens the review queue
- THEN all due cards load from IndexedDB without a network request

---

## Domain: session-flow

### Requirement: Pomodoro Session Structure

Each session MUST follow a fixed 25-minute Pomodoro structure: concept explanation → worked examples → exercises → quiz. The timer MUST be visible throughout the session.

#### Scenario: Session starts from topic browser

- GIVEN a topic is `available` or `in-progress`
- WHEN the user taps "Start session"
- THEN the 25-minute countdown timer starts and the concept explanation phase renders

#### Scenario: Session paused and resumed

- GIVEN a session is running with 12 minutes remaining
- WHEN the user taps "Pause"
- THEN the timer stops and a "Resume" button appears
- AND WHEN the user taps "Resume", the timer continues from 12 minutes

#### Scenario: Session completed within time

- GIVEN the user completes all exercises before the timer expires
- WHEN the final exercise is submitted
- THEN the session is marked complete, SM-2 grade is calculated, and the summary screen renders

#### Scenario: Timer expires before completion

- GIVEN the timer reaches 0:00 during the exercise phase
- WHEN time expires
- THEN the system saves progress up to the current exercise, marks the session as interrupted, and shows the summary screen with partial results

### Requirement: Topic Unlock Sequencing

Topics MUST unlock sequentially within a thematic group. A topic MUST remain `locked` until its predecessor is `mastered`.

#### Scenario: First topic in a group is always available

- GIVEN a new user with no progress
- WHEN the topic browser loads
- THEN topic 1 of the Fundamentos group has status `available` and all others are `locked`

#### Scenario: Mastery unlocks next topic

- GIVEN topic N is `mastered`
- WHEN the topic browser renders
- THEN topic N+1 status transitions to `available`

---

## Domain: progress-tracking

### Requirement: Topic Status Persistence

The system MUST persist topic status (`locked`, `available`, `in-progress`, `mastered`) and session history to IndexedDB. Data MUST survive page reloads and browser restarts.

#### Scenario: Progress survives reload

- GIVEN the user has mastered 3 topics
- WHEN the user closes and reopens the browser
- THEN the topic browser shows those 3 topics as `mastered` without any server call

### Requirement: Progress Dashboard

The system MUST display: overall topics mastered / total, weekly Pomodoro count, current streak (consecutive days with ≥1 session), and per-topic mastery status.

#### Scenario: Dashboard reflects current state

- GIVEN the user has completed 2 sessions today and mastered 5 topics
- WHEN the dashboard renders
- THEN it shows 5/13 mastered, today's Pomodoro count ≥ 2, and streak ≥ 1 day

#### Scenario: Streak resets after missed day

- GIVEN the user's last session was 2 days ago
- WHEN the dashboard renders
- THEN the streak counter displays 0

### Requirement: Onboarding Screen

The system MUST show an onboarding flow on first launch that displays the 3-month plan, pace calculator (sessions/week needed), and a commitment confirmation before entering the app.

#### Scenario: Onboarding shown only once

- GIVEN a brand-new user (no IndexedDB data)
- WHEN the app loads
- THEN the onboarding screen renders with the 3-month plan and commitment button

#### Scenario: Returning user skips onboarding

- GIVEN the user has previously completed onboarding (flag persisted in IndexedDB)
- WHEN the app loads
- THEN the dashboard renders directly, bypassing onboarding

---

## Domain: pwa-shell

### Requirement: Offline-First Caching

The service worker (Serwist) MUST cache all app shell assets, exercise JSON, and KaTeX fonts on first load. All app features MUST be fully functional without a network connection after first visit.

#### Scenario: Full offline operation

- GIVEN the user has visited the app at least once with network access
- WHEN the user opens the app with no network connection
- THEN the dashboard, topic browser, session flow, and review queue all function normally

#### Scenario: Cache update on new deploy

- GIVEN a new version of the app is deployed
- WHEN the user opens the app with network access
- THEN the service worker updates the cache in the background
- AND prompts the user to reload to get the new version

### Requirement: PWA Installability

The app MUST be installable as a PWA on Chrome (desktop and Android) and Safari (iOS). The web manifest MUST include name, short_name, icons (192px and 512px), theme_color, background_color, and display: standalone.

#### Scenario: Install prompt appears on eligible browser

- GIVEN the user is on Chrome and the app meets PWA installability criteria
- WHEN the browser fires the `beforeinstallprompt` event
- THEN the app displays an "Install app" banner or button

#### Scenario: App runs in standalone mode after install

- GIVEN the user has installed the PWA
- WHEN the user opens it from the home screen
- THEN it launches in standalone mode with no browser chrome
