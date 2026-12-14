# IronGuide Backlog (Ranked Audit Findings)

## Round 1 Audit — All P0, P1, P2 Items Resolved
- [x] **P0-1..11**: SW registration, draft crash-flush + emergency recovery, `db.onclose`, repeat-workout active guard, finish lock, safe backup merge + sanitization, WCAG AA contrast, modal focus trap & `inert`, in-place rest timer ticks, `weight_distance` meters/yards, target label bug.
- [x] **P1-1..10**: Set Type Picker + Delete Any Set, First Workout Coach + `+ Warm-up`, compact empty Previous column, 44px touch targets & visible focus outlines, full ARIA roles/states, visible Beginner picker chip, PR engine fixes (lb rounding, multi-set dedup, assisted minAssistance), local-date body measurements + strict validation, async AudioContext resume, custom exercise delete/edit refresh & safe Undo.
- [x] **P2-1..6**: Beginner CTA above fold, Onboarding settings preservation, `prefers-reduced-motion`, O(N) history PR map, dynamic progression charts per `trackingType`, exercise data accuracy fixes, pinned note clearing, `deepClone`.

## Round 2 Strict Audit — All P0, P1, P2 Items Resolved
- [x] **R2-P0-1**: Plate Calculator unbounded weight DoS freeze (`calculators.js`, `calculatorsModal.js`) — Clamped to 2000 + visual plates capped at 12 + `+N` overflow badge.
- [x] **R2-P0-2**: Service Worker non-2xx bypass, captive-portal cache poisoning, un-aborted fetches & Lie-Fi waterfall (`sw.js`) — Added `AbortController`, `isSafeCacheableResponse`, and stale-while-revalidate for JS/CSS modules.
- [x] **R2-P0-3**: Focus restoration `inert` race in Set Type Picker, Exercise Options, and Stopwatch (`workoutView.js`, `stopwatchModal.js`) — Called `close()` before view-mutating callbacks.
- [x] **R2-P0-4**: Editing a completed set wiped DOM on `change`/`blur`, swallowing next click (`workoutView.js`) — Replaced with in-place PR badge updates (`syncPRBadgesInPlace`).
- [x] **R2-P1-1**: Rest timer bar stale language labels when switching EN ↔ AR while mounted (`restTimerBar.js`) — Subscribed to `store` settings and live-refreshed text & ARIA labels.
- [x] **R2-P1-2**: Warm-up insertion misaligned Previous pills (`workoutView.js`) — Indexed previous sets by working-set ordinal (`getWorkingOrdinal`).
- [x] **R2-P1-3**: SVG chart Y-axis labels overlapped plot area in Arabic RTL & X-axis clipping/collisions (`charts.js`) — Added `direction="ltr"`, start/end X-anchors, and collision-free 8-bar label spacing.
- [x] **R2-P1-4**: Stacked modal `inert`, `.skip-link` inside `#app`, empty-focusables Tab escape, and `previousFocus` restore ordering (`modal.js`, `index.html`) — Fixed.
- [x] **R2-P1-5**: Warm-up generator light-weight & non-barbell barbell-floor bugs + inline `+ Warm-up` lb rounding & assisted/carry guard (`calculators.js`, `calculatorsModal.js`, `workoutView.js`) — Fixed.
- [x] **R2-P1-6**: Arabic-Indic digits (`٠-٩`) in Duration inputs (`units.js`) — Normalized to ASCII digits before parsing.
- [x] **R2-P1-7**: Hold Timer range target parsing (`"30-45 sec"` -> `"3045"`), 10×/sec `innerHTML` churn, and completed-set overwrite (`stopwatchModal.js`, `workoutView.js`) — Fixed.
- [x] **R2-P1-8**: `getWeeklySummary` DST off-by-1h & `nowTs` propagation (`analytics.js`) — Fixed with calendar `setDate(-7)`.
- [x] **R2-P1-9**: Recovery SVG missing `<title>` rects, dynamic `aria-label`, clock-skew negative hours, and 1-set fatigue curve (`analytics.js`, `progressView.js`) — Fixed.
- [x] **R2-P2-1..7**: RTL workout topbar centering, RTL calendar chevrons, barbell `dir="ltr"` + `safe center`, 360px rest-timer wrapping + preserving exerciseName on preset, memoized `prevCache` in `workoutView.js`, 5-decimal `weight_distance` progression precision, `wakeLock.js` concurrent race guard, and same-day body measurement timestamp preservation.

## Phase 2 High-Value Extras Shipped
- [x] **Extra-1**: Visual IPF-colored Barbell Plate Calculator
- [x] **Extra-2**: Progressive Warm-up Set Calculator with 1-tap Workout Insert
- [x] **Extra-3**: Muscle Recovery View & SVG Body Readiness Heatmap
- [x] **Extra-4**: Weekly Summary Card (This Week vs Last Week deltas, PRs, top muscle)
- [x] **Extra-5**: Arabic Language (العربية) with Full Right-to-Left (RTL) Layout & Onboarding selector
- [x] **Extra-6**: Live Hold / Plank Stopwatch Timer with target chime & 1-tap set logging
- [x] **Extra-7**: Estimated 1RM & Training Percentage Calculator linked to Plate Calculator
- [x] **Extra-8**: Screen Wake Lock support during active workouts
- [x] **Extra-9**: Double-Progression Smart Overload Coach ("Beat Last Time" 1-tap weight apply)
