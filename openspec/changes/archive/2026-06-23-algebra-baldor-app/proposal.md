# Proposal: Algebra de Baldor Mastery App

## Intent

A solo learner needs to master all 34 chapters of Algebra de Baldor within 3 months using evidence-based techniques (Pomodoro sessions, SM-2 spaced repetition, mastery gates). No existing tool combines this specific curriculum with adaptive review scheduling and offline-first local storage. This app fills that gap as a PWA deployable to Vercel with zero backend for MVP.

## Scope

### In Scope
- Next.js 15 PWA (App Router) with offline support via Serwist
- Curated exercise bank: ~15 multiple-choice exercises per topic (JSON)
- SM-2 spaced repetition engine (`supermemo` npm) with Dexie.js persistence
- KaTeX math rendering (server + client)
- Pomodoro session flow: concept -> guided practice -> independent exercises -> quiz
- Mastery gate: 4 consecutive correct answers unlocks next topic
- Progress dashboard: streaks, due cards, topic status (locked/active/mastered)
- MVP: first 13 topics (Fundamentos + Ecuaciones)
- 12-week curriculum with weekly topic targets

### Out of Scope
- Backend/cloud sync (v2 — Supabase adapter)
- Procedural exercise generation (v2 — template-based)
- Math input keyboard for free-form answers (v2 — mathfield web component)
- Push notifications (iOS PWA limitation)
- Prerequisite dependency graph (v2)
- App Store distribution (v2 — Capacitor wrapper)

## Capabilities

### New Capabilities
- `exercise-engine`: JSON exercise bank loading, answer validation, KaTeX rendering
- `spaced-repetition`: SM-2 card state machine, due-queue scheduling, Dexie.js persistence
- `session-flow`: Pomodoro-structured learning sessions with mastery gates
- `progress-tracking`: Topic status, streaks, session history, dashboard visualization
- `pwa-shell`: Service worker (Serwist), offline caching, install prompt

### Modified Capabilities
None (greenfield)

## Approach

Next.js 15 App Router with RSC for content pages, client components for interactive exercises. All user state in IndexedDB (Dexie.js) — no backend. SM-2 via `supermemo` npm calculates review intervals. Serwist handles offline caching. Tailwind CSS v4 for styling. Exercise bank as static JSON imported at build time. Three-phase delivery: MVP (13 topics) -> v1 (34 topics) -> v2 (sync + advanced input).

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/app/` | New | App Router pages: dashboard, topics, session, review |
| `src/lib/sm2/` | New | SM-2 engine wrapper around supermemo |
| `src/lib/db/` | New | Dexie.js schema and hooks |
| `src/components/` | New | Exercise cards, KaTeX blocks, progress widgets |
| `content/exercises/` | New | JSON exercise bank (~195 exercises for MVP) |
| `public/` | New | PWA manifest, icons |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Content authoring volume (195 exercises MVP, 510 full) | High | MVP-first: ship 13 topics, validate format before scaling |
| SM-2 ease factor drift on dependent topics | Med | Track per-topic accuracy; prerequisite graph in v2 |
| iOS PWA no background notifications | Med | In-app "cards due" badge; accept limitation for MVP |
| 3-month pace requires 1-2 daily sessions consistently | Med | Streak system + onboarding shows commitment math |

## Rollback Plan

Greenfield project — rollback is delete and restart. No existing systems affected. Exercise JSON is portable to any future framework.

## Dependencies

- `supermemo` npm (SM-2 implementation, MIT, actively maintained)
- `dexie` npm (IndexedDB wrapper, Apache-2.0)
- `react-katex` + `katex` npm (math rendering, MIT)
- `serwist` npm (service worker, MIT)

## Success Criteria

- [ ] 13 MVP topics playable end-to-end with mastery gates
- [ ] SM-2 review queue surfaces due cards correctly
- [ ] App works offline after first load
- [ ] Installable as PWA on Chrome and Safari
- [ ] Average session completion under 25 minutes (1 Pomodoro)
