import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { BUILTIN_EXERCISES, buildExerciseLookup, filterExercises } from '../src/data/exercises/index.js';
import {
  computeAllPersonalRecords,
  computeAllWorkoutsPRMap,
  getMuscleRecovery,
  getWeeklySummary,
  getWeeklyTrend,
  getMuscleDistribution,
} from '../src/services/analytics.js';
import { buildWorkoutsCSV } from '../src/services/backup.js';

const lookup = buildExerciseLookup();
const now = Date.now();
const sampleIds = [
  'barbell-bench-press',
  'barbell-back-squat',
  'conventional-deadlift',
  'wide-grip-lat-pulldown',
  'dumbbell-lateral-raise',
  'leg-press-45-degree',
  'seated-cable-row',
  'forearm-plank',
];

// Generate 500 synthetic workouts over 2 years (4 exercises x 3 sets = 6,000 sets)
const workouts = [];
for (let i = 0; i < 500; i++) {
  const startedAt = now - i * 86400000 * 1.4;
  const exercises = [];
  for (let e = 0; e < 4; e++) {
    const exId = sampleIds[(i + e) % sampleIds.length];
    exercises.push({
      exerciseId: exId,
      name: lookup.get(exId).name,
      sets: [
        { id: `s-${i}-${e}-1`, type: 'normal', weight: 60 + (500 - i) * 0.1, reps: 10, completed: true },
        { id: `s-${i}-${e}-2`, type: 'normal', weight: 62.5 + (500 - i) * 0.1, reps: 8, completed: true },
        { id: `s-${i}-${e}-3`, type: 'normal', weight: 65 + (500 - i) * 0.1, reps: 8, completed: true },
      ],
    });
  }
  workouts.push({
    id: `wk-${i}`,
    name: `Session ${i}`,
    startedAt,
    endedAt: startedAt + 3200000,
    durationSeconds: 3200,
    exercises,
  });
}

function bench(name, maxMs, fn) {
  const t0 = performance.now();
  const res = fn();
  const ms = performance.now() - t0;
  console.log(`  ${name}: ${ms.toFixed(2)} ms (budget <= ${maxMs} ms)`);
  assert.ok(ms <= maxMs, `${name} exceeded budget (${ms.toFixed(2)} ms > ${maxMs} ms)`);
  return res;
}

console.log(`Running IronGuide Performance Benchmark (347 exercises, ${workouts.length} workouts / 6,000 sets)...`);
bench('filterExercises (query + category + muscle)', 15, () =>
  filterExercises(BUILTIN_EXERCISES, { query: 'dumbbell press', category: 'free_weights', muscleGroup: 'chest' })
);
bench('computeAllPersonalRecords (500 workouts)', 40, () => computeAllPersonalRecords(workouts, null, lookup));
bench('computeAllWorkoutsPRMap O(N) (500 workouts)', 60, () => computeAllWorkoutsPRMap(workouts, lookup));
bench('getMuscleRecovery (500 workouts)', 15, () => getMuscleRecovery(workouts, lookup, now));
bench('getWeeklySummary (500 workouts)', 60, () => getWeeklySummary(workouts, lookup, 3, now));
bench('getWeeklyTrend 8w (500 workouts)', 25, () => getWeeklyTrend(workouts, 8));
bench('getMuscleDistribution 30d (500 workouts)', 15, () => getMuscleDistribution(workouts, lookup, 30));
bench('buildWorkoutsCSV (6,000 sets)', 80, () => buildWorkoutsCSV(workouts, lookup, 'kg'));

console.log('ALL PERFORMANCE BENCHMARKS PASSED WELL WITHIN MOBILE BUDGETS!');
