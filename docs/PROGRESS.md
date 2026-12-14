# IronGuide Progress Log

## Phase 1 — Complete Offline-First PWA Build (Done)
- Built 347 verified exercises across 6 domain modules (`free_weights: 100`, `machines: 49`, `cables: 39`, `bodyweight: 58`, `cardio: 49`, `stretching: 52`), 6 curated plans, IndexedDB persistence, Service Worker, custom SVG charts, rest timer with Web Audio & Vibration, and all 7 views.

## Phase 2 — Continuous Audit, Fix & Feature Loops
- **Cycle 1 (Bugs, Data Loss & Offline PWA)**: Fixed SW registration race, active draft flush on `visibilitychange`/`pagehide` + emergency recovery, live duration input, hash/popstate Android hardware back, and automated PWA precache verification (`tests/verify-pwa.mjs`).
- **Cycle 2A–2D (Data Safety, WCAG AA Accessibility, PR Engine, & Extras 1–4)**:
  - Hardened IndexedDB (`db.onclose`), safe backup merge & schema sanitization, async AudioContext resume, finish re-entrancy lock, and pinned note clearing.
  - Enforced WCAG AA contrast across Dark & Light themes, modal focus trap & `#app.inert`, in-place rest timer DOM ticks, 44px touch targets, and `prefers-reduced-motion`.
  - Fixed PR engine (`lb` rounding, multi-set dedup, `assisted_bodyweight` Least Assistance PRs, O(N) single-pass History PR map), local-date Body Measurements, meters/yards carries, Set Type Picker, and First Workout Coach.
  - Shipped Barbell Plate Calculator, Warm-up Set Calculator, Muscle Recovery View & SVG Body Heatmap, and Weekly Summary Card.
- **Cycle 3 (Exercise Accuracy)**: Corrected `conventional-deadlift` & `sumo-deadlift` muscles/alternatives, switched `jacobs-ladder` to `time`, added metric/imperial dual cues, normalized equipment labels, and polished Recovery heatmap header.
- **Cycle 4 (Arabic & Full RTL Layout)**: Built zero-dependency i18n engine (`src/services/i18n.js`) supporting English (LTR) and Arabic (العربية, RTL) across nav, headers, Home, Active Workout, Exercises, History/Calendar, Progress/Recovery, Settings, Rest Timer, and Onboarding, with localized muscle names & RTL-aware arrow-key tab navigation.
- **Cycle 5 (Performance & Extra Tools)**:
  - Added 500-workout / 6,000-set stress benchmark (`tests/perf-benchmark.mjs`) and optimized `getWeeklyTrend` **277× faster** (`80.5ms -> 0.3ms`, every benchmark < 11ms).
  - Shipped **Live Hold / Plank Stopwatch Timer**, **Estimated 1RM & Percentage Calculator**, **Screen Wake Lock** for active workouts, and **Double-Progression Smart Overload Coach** with 1-tap weight apply.
- **Cycle 6 & Round 2 Strict Audit (Zero Open P0/P1/P2 Issues)**:
  - Fixed Plate Calculator DoS cap, SW `AbortController` + captive-portal guard + stale-while-revalidate, stacked modal `inert` & focus restoration ordering, in-place PR updates on completed set edits (no click swallowing!), warm-up `Previous` ordinal alignment, RTL SVG chart `direction="ltr"`, Arabic-Indic duration numerals (`٠-٩`), Hold Timer range parsing & non-churn ticks, DST-safe weekly summary, smooth 1-set recovery curve, memoized `prevCache`, and `wakeLock` concurrency guard.
- **Cycle 7–10 (Round 3 Polish, Security, 8 Curated Plans, & Unified Test Suite)**:
  - Added 1-tap Share/Copy Workout Summary (plain-text formatted with PRs & volume), completed full Arabic localization across dates/form guides/calculators/recovery/history, hardened backup JSON sanitization (`supersetGroup` & `set.type` allowlists) after full XSS scan, added Dumbbell-Only & Glutes curated plans (8 plans total), 7d/30d Muscle Balance volume target zones, Monthly Calendar totals strip, RTL `.stat-value` numeral isolation, and unified `tests/run-all.mjs`.
  - All verification suites green: 38 JS modules syntax-checked, 347 exercises & 8 curated plans validated, 22/22 unit tests, 47/46 PWA precache assets, 8/8 500-workout perf benchmarks (< 9ms), and verified live on `360x740` & `390x844` viewports (Dark, Light, and Arabic RTL) with 0 console errors & 0 horizontal overflow.

## Final Audit & Polish Pass (v1.7.0)
- Independent audit: all 38 JS modules syntax-checked, full test suite green, and the app driven end-to-end in a jsdom + fake-IndexedDB harness (onboarding, routine creation, workout logging, rest timer, finish/summary, history/calendar, progress/recovery/records/body measurements, custom exercises, calculators, theme + Arabic RTL switching) with 0 runtime errors.
- Onboarding is now fully localized: choosing العربية re-renders the setup sheet in Arabic RTL in place (previously it stayed in English), Skip now persists the chosen language, and a Main Goal question (General / Muscle / Strength / Fat Loss) completes the previously unused `userGoal` setting — also editable in Settings.
- Localized the exercise picker, routine editor, exercises list count/empty state, and Settings import/reset/stored-data strings and toasts (EN + AR, ~70 new i18n keys); exercise/muscle/difficulty labels in lists now follow the selected language.
- Workout summary gained a **Done** (Home) button alongside View History; fixed "1 sets / 1 exercises" pluralization in History and Home.
- No more theme/language flash: saved theme + language are mirrored to localStorage and restored before first paint; added an initial loading state in `index.html`.
- Manifest gained `id`/`lang`/`dir` and an accurate 347-exercise description; Service Worker cache bumped to `ironguide-v1.7.0`.
- Added professional `README.md`, `package.json` (`npm start` / `npm test`, zero dependencies), expanded `.gitignore`, and moved planning docs into `docs/`.
