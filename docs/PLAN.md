# IronGuide — Offline-First Gym Tracker PWA Plan

## Product Vision
**IronGuide** is a zero-server, 100% offline-first Progressive Web App (HTML, CSS, Vanilla ES Modules, IndexedDB) installable on Android and desktop. It combines the logging speed and analytical depth of **Strong** and **Hevy** with an approachable **Guided Beginner Mode** designed for first-time gym-goers.

## Architectural Decisions
1. **Zero external runtime dependencies**: Pure HTML5, modern CSS (custom properties, logical properties for future RTL support, mobile-first safe areas), and native ES Modules (`type="module"`). No CDN scripts or fonts required, ensuring instant offline reliability and fast cold starts on mid-range Android devices.
2. **IndexedDB as single source of truth** (`src/db/database.js`):
   - Database: `ironguide_db` (versioned schema with clean upgrade migrations).
   - Object stores:
     - `workouts` (completed workout logs, indexed by `startedAt`, `routineId`)
     - `routines` (user custom routines, indexed by `updatedAt`)
     - `customExercises` (user-created exercises)
     - `measurements` (body measurements, indexed by `date`)
     - `meta` (key-value store for `settings`, `activeWorkoutDraft`, `exercisePrefs` [custom rest times, pinned notes, favorites], `onboardingComplete`)
   - **Crash-proof active workout persistence**: Every mutation in an active workout debounces/writes immediately to `meta.activeWorkoutDraft`, so closing the tab, switching apps on Android, or refreshing never loses a single set.
3. **Canonical Exercise Taxonomy (`src/data/taxonomy.js` + `src/data/exercises/*.js`)**:
   - 320+ curated, distinct exercises split cleanly into 6 domain modules:
     - `chest_shoulders.js` (~55 exercises)
     - `back_arms.js` (~65 exercises)
     - `legs_glutes.js` (~65 exercises)
     - `core_bodyweight.js` (~45 exercises)
     - `cardio_conditioning.js` (~45 exercises)
     - `stretching_mobility.js` (~50 exercises)
   - Every exercise includes: `id`, `name`, `category`, `equipment`, `primaryMuscles`, `secondaryMuscles`, `trackingType`, `difficulty`, `defaultRestSeconds`, `steps`, `commonMistakes`, `safetyTips`, `alternatives` (validated IDs), and `beginnerTip`.
   - Automated Node test suite (`tests/validate-data.mjs`) verifies count >= 300, schema integrity, unique IDs/names, canonical muscle keys, and valid alternative cross-references.
4. **Wall-Clock Accurate Rest Timer (`src/services/timer.js`)**:
   - Tracks `endTimestamp = Date.now() + remainingMs` so screen lock or backgrounding on mobile never drifts.
   - Web Audio API synthesized multi-tone alert chime (zero audio asset fetches) + `navigator.vibrate` tactile alert pattern + optional sound/vibrate toggles.
   - Per-exercise adjustable rest duration persisted in `exercisePrefs`.
5. **Analytics, PR Engine & Custom SVG Charts (`src/services/analytics.js`, `src/components/charts.js`)**:
   - Epley estimated 1RM formula (`weight * (1 + reps / 30)` for reps > 1, else `weight`).
   - Real-time PR detection during logging (Best Weight, Best Est. 1RM, Best Set Volume, Best Reps, Best Time/Distance).
   - Responsive crisp SVG charts for exercise progression, weekly volume, muscle distribution, and body measurements.
6. **Guided Beginner Mode**:
   - Interactive first-launch onboarding (goal, experience level, kg/lb preference, starter plan shortcut — skippable).
   - Plain-language tooltips for gym terms (Set, Rep, Warm-up, Rest, Progressive Overload).
   - In-workout beginner coach tips, inline quick form-guide button, starter weight guidance, and beginner-prioritized exercise picker.
7. **PWA & Android Installability**:
   - `manifest.json` with standalone display, portrait orientation, theme colors, app shortcuts ("Start Workout", "Exercise Guide"), and crisp generated PNG icons (`192x192`, `512x512`, maskable).
   - `sw.js` precaching the entire app shell and exercise modules with cache-first strategy and clean version upgrades.
8. **Backup Export & Import (`src/services/backup.js`)**:
   - Versioned JSON export of all IndexedDB stores + CSV export of workout history.
   - Safe JSON import with schema validation, dry-run preview counts, and Merge vs Replace modes.

## File Structure
```
/
├── index.html
├── manifest.json
├── sw.js
├── PLAN.md
├── BACKLOG.md
├── PROGRESS.md
├── assets/
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   └── icon.svg
├── styles/
│   ├── tokens.css          # Theme tokens (dark/light), spacing, typography, RTL-ready logical vars
│   ├── base.css            # Reset, layout shell, bottom nav, buttons, forms, modals, toasts
│   └── views.css           # Feature-specific styles (workout logger, timer, calendar, charts, cards)
├── src/
│   ├── main.js             # App bootstrap, router, PWA registration, onboarding trigger
│   ├── state/
│   │   └── store.js        # Reactive app state, event bus, IndexedDB hydration & persistence
│   ├── db/
│   │   └── database.js     # IndexedDB wrapper with migrations & transaction helpers
│   ├── data/
│   │   ├── taxonomy.js     # Categories, equipment, muscles, tracking types, glossary terms
│   │   ├── plans.js        # Curated beginner & intermediate training plans
│   │   └── exercises/
│   │       ├── index.js
│   │       ├── chest_shoulders.js
│   │       ├── back_arms.js
│   │       ├── legs_glutes.js
│   │       ├── core_bodyweight.js
│   │       ├── cardio_conditioning.js
│   │       └── stretching_mobility.js
│   ├── services/
│   │   ├── analytics.js    # PR engine, previous set lookup, streaks, volume, muscle balance
│   │   ├── timer.js        # Wall-clock rest timer + Web Audio API chime + Vibration API
│   │   ├── backup.js       # JSON export/import with validation + CSV workout export
│   │   └── units.js        # kg/lb, km/mi, cm/in conversion & formatting helpers
│   ├── components/
│   │   ├── modal.js        # Reusable accessible bottom-sheet & dialog system
│   │   ├── toast.js        # Non-blocking toast & undo notifications
│   │   ├── charts.js       # Crisp responsive SVG line, bar, and donut/horizontal bar charts
│   │   ├── exerciseDetail.js # Full exercise guide sheet (steps, mistakes, safety, alternatives, history)
│   │   ├── exercisePicker.js # Fast search + multi-filter exercise selector modal
│   │   ├── customExerciseModal.js # Create/edit custom exercise form
│   │   ├── restTimerBar.js # Floating persistent rest timer bar + quick controls
│   │   └── onboarding.js   # Guided beginner onboarding modal
│   └── views/
│       ├── homeView.js     # Dashboard: quick start, active workout resume, beginner plans, my routines
│       ├── workoutView.js  # Active workout logger (Strong/Hevy grade) + summary celebration
│       ├── routineEditorView.js # Routine builder & editor
│       ├── exercisesView.js # 300+ Exercise library with search, filters, favorites, custom creation
│       ├── historyView.js  # Workout history list, detail view, edit/repeat, monthly calendar heatmap
│       ├── progressView.js # Charts, Personal Records board, Body Measurements tracker
│       └── settingsView.js # Beginner mode, theme, units, rest defaults, backup/restore, glossary
├── scripts/
│   ├── generate-icons.py   # Generates crisp PNG PWA icons
│   └── dev-server.mjs      # Lightweight local HTTP server for testing
└── tests/
    ├── validate-data.mjs   # Automated validation of 300+ exercises & plans
    └── unit-tests.mjs      # Automated unit tests for analytics, PRs, units, backup
```

## Phase 1 Execution Order
1. Taxonomy, icons, and parallel generation of 320+ exercises + validation tests.
2. IndexedDB layer, units/analytics/timer/backup services, unit tests.
3. Styling system (dark & light mode, mobile-first, accessible contrast) + `index.html`, `manifest.json`, `sw.js`.
4. Shared UI components (modals, toasts, SVG charts, exercise detail, picker, custom exercise modal, rest timer bar, onboarding).
5. All 7 views (`home`, `workout`, `routineEditor`, `exercises`, `history`, `progress`, `settings`) + `main.js` router.
6. End-to-end headless browser verification on phone viewport (`390x844`) + commit Phase 1.

## Phase 2 Continuous Improvement Loop
Systematically audit and refine:
1. Core workout logging bugs, crash/data-loss resilience, edge cases
2. Beginner usability & onboarding clarity
3. Exercise data accuracy & instruction quality
4. Accessibility (ARIA, keyboard nav, touch targets, color contrast)
5. Performance & offline PWA behavior (SW cache, startup speed, list rendering)
6. Visual design & mobile micro-interactions
7. Automated test coverage (unit + browser E2E)
8. High-value extras: Plate Calculator, Warm-up Set Calculator, Muscle Recovery / Heatmap View, Weekly Summaries, Arabic + full RTL layout.
