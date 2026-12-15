# IronGuide — Gym Tracker & Workout Coach

A zero-server, **100% offline-first Progressive Web App** for logging gym workouts. It combines fast Strong/Hevy-style set logging with a guided beginner mode, a 347-exercise form-guide library, personal-record tracking, progress charts, and full English/Arabic (RTL) support — all in vanilla HTML, CSS, and JavaScript with **no runtime dependencies and no build step**.

Install it on Android or desktop from the browser, and it keeps working with no connection: every workout, routine, and measurement is stored locally in IndexedDB on your device. No account, no tracking, no server.

## Features

- **Workout logging** — start empty, from a routine, from a curated plan, or repeat a past workout; per-set weight/reps/time/distance entry for 7 tracking types (weight & reps, bodyweight, assisted, reps-only, time, distance & time, weight & distance), warm-up/drop/failure set types, supersets, RPE tracking (optional), exercise notes, and one-tap previous-session numbers.
- **Crash-proof active workout** — every change is persisted immediately (IndexedDB + emergency localStorage mirror), so closing the tab or switching apps never loses a set.
- **347 guided exercises** — searchable/filterable library (muscle, equipment, difficulty, favorites, custom) with step-by-step instructions, common mistakes, safety tips, beginner cues, and alternatives for every exercise. Create and edit your own custom exercises.
- **8 curated plans** — beginner machine circuits through push/pull/legs, dumbbell-only, and glute-focused plans; start in one tap or copy into your routines.
- **Routines** — build, reorder, duplicate, and edit your own training days; optionally update a routine template from a finished workout.
- **Rest timer** — wall-clock accurate (no drift when the screen locks), auto-starts after a completed set, per-exercise durations, synthesized chime (Web Audio, no audio files), vibration, and screen wake lock during workouts.
- **Progress & records** — estimated 1RM (Epley), automatic PR detection (heaviest weight, best 1RM, volume, reps, time, distance, least assistance), exercise progression charts, weekly volume/session trends, muscle balance, muscle-recovery heatmap, weekly summary vs. last week, streaks, and body measurements with trend charts. All charts are hand-built SVG.
- **History** — searchable workout log, monthly calendar with totals, workout detail/edit/repeat/delete, and shareable plain-text workout summaries.
- **Gym tools** — visual barbell plate calculator (IPF plate colors), progressive warm-up set calculator with one-tap insert, 1RM & training-percentage calculator, and a hold/plank stopwatch that logs the set for you.
- **Double-progression coach** — suggests when to add weight or a rep based on your last session, with one-tap apply.
- **Beginner mode** — first-launch setup wizard, plain-language gym glossary, first-workout coach tips, and beginner-first exercise filtering. Can be turned off anytime.
- **English & Arabic** — full RTL layout in Arabic, switchable anytime in Settings.
- **Themes & units** — dark, light, and system themes; kg/km or lb/mi with automatic conversion (data is stored canonically in metric).
- **Backup & export** — full JSON backup export/import (validated, with merge or replace modes) and CSV workout-history export.
- **Accessible** — WCAG AA contrast in both themes, 44px touch targets, focus-trapped dialogs, ARIA roles/states, keyboard navigation, and `prefers-reduced-motion` support.

## Tech Stack

| Layer | Choice |
|---|---|
| UI | Vanilla HTML5 + CSS custom properties (dark/light tokens, logical properties for RTL), mobile-first |
| Logic | Native ES modules (`type="module"`), zero external dependencies, no bundler |
| Storage | IndexedDB (`ironguide_db`) as the single source of truth, with versioned schema |
| Offline | Service Worker precaching the full app shell; stale-while-revalidate for code, cache-first for icons |
| Charts | Hand-built responsive SVG (line, bar, heatmap) |
| Audio | Web Audio API synthesized alerts + Vibration API |
| Tests | Node test scripts in `tests/` (data validation, unit tests, PWA precache check, performance benchmark) |

## How to Run

No install or build step is required. Serve the folder over HTTP (service workers and ES modules do not run from `file://`):

```bash
# Option 1: bundled dev server (Node.js)
npm start
# → http://127.0.0.1:4173

# Option 2: Python
python3 -m http.server 4173
# → http://localhost:4173
```

Then open the URL in a browser. On Android Chrome or desktop Chrome/Edge, use **Install app / Add to Home screen** to install it as a PWA; after the first load it works fully offline.

> **Note:** workout data is stored per browser/origin in IndexedDB. Use Settings → **Export Full Backup (JSON)** before switching devices or clearing site data.

## Tests

```bash
npm test
```

Runs the full verification suite: syntax checks for every module, exercise/plan data validation (347 exercises, 8 plans), 22 unit tests (units, PR engine, analytics, backup sanitization, i18n, calculators), PWA manifest/precache coverage, and a 500-workout performance benchmark.

## Project Structure

```
├── index.html              # App shell (header, main, bottom nav, modal/toast roots)
├── manifest.json           # PWA manifest (icons, shortcuts, standalone display)
├── sw.js                   # Service Worker (precache + offline strategies)
├── assets/                 # App icons (SVG, 192/512 PNG, maskable)
├── styles/
│   ├── tokens.css          # Design tokens: themes, spacing, radii, z-index
│   ├── base.css            # Layout shell, nav, buttons, forms, modals, toasts
│   └── views.css           # Workout logger, timer, calendar, charts, cards
├── src/
│   ├── main.js             # Bootstrap, hash router, header/nav, PWA lifecycle
│   ├── state/store.js      # Reactive store, IndexedDB hydration & persistence
│   ├── db/database.js      # IndexedDB wrapper, migrations, atomic import
│   ├── data/               # Taxonomy, 8 curated plans, 347 exercises (6 modules)
│   ├── services/           # Analytics/PRs, rest timer, backup, calculators, i18n, units, wake lock
│   ├── components/         # Modals, exercise picker/detail, charts, onboarding, toasts
│   └── views/              # Home, workout, routine editor, exercises, history, progress, settings
├── scripts/                # Dev server + icon generator
├── tests/                  # Data validation, unit tests, PWA check, perf benchmark
└── docs/                   # Original plan, progress log, and audit backlog
```

## Screenshots

Real screens from the app on a phone-sized viewport, with a few weeks of sample training history.

**Home** — this week's progress, streak, PR count, and the curated plans.

![IronGuide home screen](screenshots/home.png)

**Active Workout** — set-by-set logging with previous-session numbers, PR badges, rest timer, and the double-progression suggestion.

![IronGuide active workout screen](screenshots/active-workout.png)

**Exercise Guide** — one of the 347 exercises: step-by-step form, first-time tip, and common mistakes.

![IronGuide exercise guide](screenshots/exercise-guide.png)

**Progress** — this week vs last week, weekly training chart, and per-exercise progression.

![IronGuide progress screen](screenshots/progress.png)

## Known Limitations

- Exercise names and form-guide instructions are currently in English; the app interface itself is fully localized in English and Arabic.
- Data is local to one browser on one device — there is no cloud sync (by design). Use JSON backup export/import to move data.
- The rest-timer chime and vibration depend on browser support; vibration is Android-only, and iOS requires the PWA to be added to the Home Screen for full offline/install behavior.

## License

Personal project — all rights reserved.
