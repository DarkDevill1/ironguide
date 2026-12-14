import assert from 'node:assert/strict';
import {
  kgToDisplay,
  displayToKg,
  kmToDisplay,
  displayToKm,
  kmToShortDisplay,
  shortDisplayToKm,
  formatWeight,
  formatDuration,
  parseDurationInput,
} from '../src/services/units.js';
import {
  estimate1RM,
  getWorkoutStats,
  getPreviousExercisePerformance,
  computeAllPersonalRecords,
  computeAllWorkoutsPRMap,
  computeWorkoutSetPRBadges,
  detectSetPRs,
  getExerciseProgression,
  getMuscleRecovery,
  getWeeklySummary,
  getProgressiveOverloadCue,
  getStreakInfo,
} from '../src/services/analytics.js';
import { buildBackupPayload, validateBackupJson, buildWorkoutsCSV, buildWorkoutSummaryText } from '../src/services/backup.js';
import { calculatePlates, generateWarmupSets, calculateRepMaxTable, STANDARD_PLATES } from '../src/services/calculators.js';
import { setLanguage, t, localizeMuscle, localizeRecoveryGroup, getWeekdays } from '../src/services/i18n.js';
import { buildExerciseLookup, filterExercises, BUILTIN_EXERCISES } from '../src/data/exercises/index.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS: ${name}`);
}

console.log('Running IronGuide unit tests...');

test('unit conversions round-trip kg <-> lb accurately', () => {
  const lbs = kgToDisplay(100, 'lb');
  assert.ok(Math.abs(lbs - 220.5) < 0.2);
  const backKg = displayToKg(lbs, 'lb');
  assert.ok(Math.abs(backKg - 100) < 0.1);
  assert.equal(displayToKg(-10, 'kg'), 0);
});

test('distance conversions round-trip km <-> mi accurately', () => {
  const mi = kmToDisplay(5, 'lb');
  assert.ok(Math.abs(mi - 3.11) < 0.05);
  const backKm = displayToKm(mi, 'lb');
  assert.ok(Math.abs(backKm - 5) < 0.05);
});

test('duration format & parse handle mm:ss, hh:mm:ss, and plain seconds', () => {
  assert.equal(formatDuration(90), '1:30');
  assert.equal(formatDuration(3665), '1:01:05');
  assert.equal(parseDurationInput('1:30'), 90);
  assert.equal(parseDurationInput('45'), 45);
  assert.equal(parseDurationInput('1:05:10'), 3910);
  assert.equal(parseDurationInput('bad'), null);
});

test('estimate1RM calculates Epley formula properly', () => {
  assert.equal(estimate1RM(100, 1), 100);
  assert.equal(estimate1RM(100, 10), 133.33);
  assert.equal(estimate1RM(0, 10), 0);
});

test('workout stats exclude warmup volume and uncompleted sets', () => {
  const wk = {
    id: 'w1',
    startedAt: 1000,
    endedAt: 61000,
    exercises: [
      {
        exerciseId: 'barbell-bench-press',
        sets: [
          { type: 'warmup', weight: 40, reps: 10, completed: true },
          { type: 'normal', weight: 80, reps: 8, completed: true },
          { type: 'normal', weight: 80, reps: 8, completed: false },
        ],
      },
    ],
  };
  const stats = getWorkoutStats(wk);
  assert.equal(stats.totalVolume, 640);
  assert.equal(stats.completedSets, 2);
  assert.equal(stats.durationSeconds, 60);
});

test('PR detection & previous performance lookup work across sessions', () => {
  const w1 = {
    id: 'w1',
    startedAt: Date.now() - 86400000 * 5,
    exercises: [
      {
        exerciseId: 'barbell-back-squat',
        note: 'Keep chest up',
        sets: [
          { type: 'normal', weight: 100, reps: 5, completed: true },
          { type: 'normal', weight: 100, reps: 5, completed: true },
        ],
      },
    ],
  };
  const prev = getPreviousExercisePerformance([w1], 'barbell-back-squat');
  assert.equal(prev.sets.length, 2);
  assert.equal(prev.note, 'Keep chest up');

  const prMap = computeAllPersonalRecords([w1]);
  assert.equal(prMap.get('barbell-back-squat').maxWeight.value, 100);

  const badges = detectSetPRs(
    { type: 'normal', weight: 105, reps: 5, completed: true },
    'barbell-back-squat',
    prMap,
    'weight_reps'
  );
  assert.ok(badges.some((b) => b.type === 'weight'));
  assert.ok(badges.some((b) => b.type === '1rm'));

  const prog = getExerciseProgression([w1], 'barbell-back-squat', '1rm');
  assert.equal(prog.length, 1);
  assert.ok(prog[0].value > 115);
});

test('streak info counts current week and consecutive weeks', () => {
  const now = Date.now();
  const info = getStreakInfo([{ id: '1', startedAt: now }, { id: '2', startedAt: now - 86400000 * 7 }], 3);
  assert.ok(info.thisWeekCount >= 1);
  assert.ok(info.weekStreak >= 2);
});

test('backup export/import validation and CSV export work cleanly', () => {
  const payload = buildBackupPayload({
    workouts: [
      {
        id: 'w-test',
        name: 'Push Day',
        startedAt: Date.now(),
        durationSeconds: 2400,
        exercises: [
          {
            exerciseId: 'barbell-bench-press',
            sets: [{ type: 'normal', weight: 60, reps: 10, completed: true }],
          },
        ],
      },
    ],
    routines: [{ id: 'r1', name: 'My Routine', exercises: [] }],
    customExercises: [],
    measurements: [{ id: 'm1', date: Date.now(), weight: 75 }],
    settings: { unit: 'kg' },
    exercisePrefs: {},
  });
  const text = JSON.stringify(payload);
  const res = validateBackupJson(text);
  assert.equal(res.valid, true);
  assert.equal(res.summary.workouts, 1);
  assert.equal(res.summary.routines, 1);
  assert.equal(res.summary.measurements, 1);

  assert.equal(validateBackupJson('not json').valid, false);

  const csv = buildWorkoutsCSV(payload.data.workouts, buildExerciseLookup(), 'kg');
  assert.ok(csv.includes('Barbell Bench Press'));
  assert.ok(csv.includes('60'));
});

test('exercise search and multi-facet filtering work', () => {
  const res = filterExercises(BUILTIN_EXERCISES, { query: 'bench press', category: 'free_weights' });
  assert.ok(res.length >= 3);
  const stretchRes = filterExercises(BUILTIN_EXERCISES, { category: 'stretching', difficulty: 'beginner' });
  assert.ok(stretchRes.length >= 20);
});

test('plate calculator computes exact kg and lb loads cleanly', () => {
  const kg100 = calculatePlates(100, { barWeight: 20, availablePlates: STANDARD_PLATES.kg });
  assert.equal(kg100.achievedWeight, 100);
  assert.equal(kg100.remainder, 0);
  assert.deepEqual(kg100.perSide, [25, 15]);

  const lb225 = calculatePlates(225, { barWeight: 45, availablePlates: STANDARD_PLATES.lb });
  assert.equal(lb225.achievedWeight, 225);
  assert.deepEqual(lb225.perSide, [45, 45]);

  const empty = calculatePlates(20, { barWeight: 20 });
  assert.deepEqual(empty.perSide, []);
});

test('warm-up generator creates ascending sub-working sets', () => {
  const warmups = generateWarmupSets(100, { workingReps: 8, unit: 'kg', intensity: 'standard' });
  assert.ok(warmups.length >= 3);
  for (let i = 0; i < warmups.length; i++) {
    assert.ok(warmups[i].weight < 100);
    if (i > 0) assert.ok(warmups[i].weight > warmups[i - 1].weight);
  }
});

test('strict duration parsing & empty weight formatting & short meters conversion', () => {
  assert.equal(parseDurationInput('1:'), null);
  assert.equal(parseDurationInput('::'), null);
  assert.equal(parseDurationInput('2:05'), 125);
  assert.equal(formatWeight('', 'kg'), '—');
  const km = shortDisplayToKm(40, 'kg');
  assert.equal(km, 0.04);
  assert.equal(kmToShortDisplay(km, 'kg'), 40);
});

test('PR engine fixes: no lb rounding false-PR, no same-workout duplicate PR, assisted minAssistance', () => {
  const lookup = buildExerciseLookup();
  // Repeating exact lb lift (115 lb x 7 -> 52.1631 kg) must NOT trigger a false volume PR
  const wKg = displayToKg(115, 'lb');
  const prevW = {
    id: 'w-prev',
    startedAt: Date.now() - 86400000 * 3,
    exercises: [
      { exerciseId: 'barbell-bench-press', sets: [{ id: 's0', type: 'normal', weight: wKg, reps: 7, completed: true }] },
      { exerciseId: 'assisted-pull-up-machine', sets: [{ id: 'a0', type: 'normal', weight: 30, reps: 8, completed: true }] },
    ],
  };
  const hist = computeAllPersonalRecords([prevW], null, lookup);
  const repeatBadges = detectSetPRs({ type: 'normal', weight: wKg, reps: 7, completed: true }, 'barbell-bench-press', hist, 'weight_reps');
  assert.equal(repeatBadges.length, 0, 'Exact repeat in lb should not trigger bogus PR');

  // Assisted pull-up: dropping from 30kg assistance to 20kg assistance IS a PR; raising to 40kg is NOT
  assert.equal(hist.get('assisted-pull-up-machine').minAssistance.value, 30);
  const betterAssist = detectSetPRs({ type: 'normal', weight: 20, reps: 8, completed: true }, 'assisted-pull-up-machine', hist, 'assisted_bodyweight');
  assert.ok(betterAssist.some((b) => b.type === 'assistance'));
  const worseAssist = detectSetPRs({ type: 'normal', weight: 40, reps: 8, completed: true }, 'assisted-pull-up-machine', hist, 'assisted_bodyweight');
  assert.equal(worseAssist.length, 0);

  // Same-workout multi-set dedup: Set 1 (60kg) beats 52kg -> PR; Set 2 (60kg identical) -> NO duplicate PR
  const activeWk = {
    id: 'w-now',
    exercises: [
      {
        exerciseId: 'barbell-bench-press',
        sets: [
          { id: 's1', type: 'normal', weight: 60, reps: 7, completed: true },
          { id: 's2', type: 'normal', weight: 60, reps: 7, completed: true },
        ],
      },
    ],
  };
  const badgeMap = computeWorkoutSetPRBadges(activeWk, hist, lookup);
  assert.ok(badgeMap.has('s1'));
  assert.equal(badgeMap.has('s2'), false);
});

test('Muscle Recovery & Weekly Summary & O(N) PR map compute accurately', () => {
  const lookup = buildExerciseLookup();
  const now = Date.now();
  const wk = {
    id: 'w-today',
    startedAt: now - 3600000 * 2, // 2 hours ago
    endedAt: now - 3600000,
    durationSeconds: 3600,
    exercises: [
      {
        exerciseId: 'barbell-bench-press',
        sets: [
          { type: 'normal', weight: 80, reps: 8, completed: true },
          { type: 'normal', weight: 80, reps: 8, completed: true },
          { type: 'normal', weight: 80, reps: 8, completed: true },
          { type: 'normal', weight: 80, reps: 8, completed: true },
        ],
      },
    ],
  };
  const rec = getMuscleRecovery([wk], lookup, now);
  const chest = rec.find((g) => g.id === 'chest');
  const quads = rec.find((g) => g.id === 'quads');
  assert.ok(chest.recoveryPct < 60, 'Chest trained 2h ago should be fatigued');
  assert.equal(quads.recoveryPct, 100, 'Untrained quads should be 100% fresh');

  const summary = getWeeklySummary([wk], lookup, 3, now);
  assert.equal(summary.current.count, 1);
  assert.equal(summary.current.sets, 4);
  assert.equal(summary.topMuscleId, 'chest');

  const prMap = computeAllWorkoutsPRMap([wk], lookup);
  assert.equal(prMap.get('w-today').length, 0); // first ever session has 0 prior sessions
});

test('backup validation rejects future schemaVersion and malformed arrays', () => {
  const future = validateBackupJson(JSON.stringify({ app: 'IronGuide', schemaVersion: 99, data: {} }));
  assert.equal(future.valid, false);
  const arrayPayload = validateBackupJson('[]');
  assert.equal(arrayPayload.valid, false);
});

test('i18n switches cleanly between English and Arabic with muscle localization', () => {
  setLanguage('ar');
  assert.equal(t('navWorkout'), 'التمرين');
  assert.equal(t('setsLogged', { n: 5 }), 'تم تسجيل 5 مجموعات');
  assert.equal(localizeMuscle('quads', 'Quads'), 'الفخذ الأمامي');
  assert.equal(localizeRecoveryGroup('chest', 'Chest'), 'الصدر');
  assert.equal(getWeekdays().length, 7);
  setLanguage('en');
  assert.equal(t('navWorkout'), 'Workout');
});

test('1RM & percentage calculator returns monotonic training zones', () => {
  const res = calculateRepMaxTable(100, 5, 'kg');
  assert.ok(res.est1RM > 110 && res.est1RM < 120);
  assert.equal(res.zones.length, 8);
  assert.ok(res.zones[0].weight > res.zones[res.zones.length - 1].weight);
});

test('progressive overload coach suggests adding weight when top of rep range hit, else +1 rep', () => {
  const ready = getProgressiveOverloadCue(
    {
      sets: [
        { type: 'normal', weight: 50, reps: 12, completed: true },
        { type: 'normal', weight: 50, reps: 12, completed: true },
      ],
    },
    '8–12',
    'weight_reps',
    'kg'
  );
  assert.equal(ready.type, 'increase_weight');
  assert.equal(ready.suggestedWeightKg, 52.5);

  const buildReps = getProgressiveOverloadCue(
    {
      sets: [
        { type: 'normal', weight: 50, reps: 9, completed: true },
        { type: 'normal', weight: 50, reps: 8, completed: true },
      ],
    },
    '8–12',
    'weight_reps',
    'kg'
  );
  assert.equal(buildReps.type, 'add_rep');
  assert.equal(buildReps.targetNextReps, 10);
});

test('CSV export properly escapes quotes, commas, and newlines in notes', () => {
  const lookup = buildExerciseLookup();
  const csv = buildWorkoutsCSV(
    [
      {
        id: 'w-csv',
        name: 'Push, Pull & "Legs"',
        startedAt: Date.now(),
        durationSeconds: 1800,
        note: 'Felt great,\nnew PR!',
        exercises: [
          {
            exerciseId: 'barbell-bench-press',
            note: 'Paused 1s, "clean"',
            sets: [{ type: 'normal', weight: 80, reps: 8, completed: true }],
          },
        ],
      },
    ],
    lookup,
    'kg'
  );
  assert.ok(csv.includes('"Push, Pull & ""Legs"""'));
  assert.ok(csv.includes('"Paused 1s, ""clean"""'));
});

test('Round 2 regressions: Arabic-Indic duration digits, Plate DoS clamp, light/non-barbell warmups', () => {
  assert.equal(parseDurationInput('١:٣٠'), 90);
  assert.equal(parseDurationInput('٤٥'), 45);

  const huge = calculatePlates(1000000, { barWeight: 20, availablePlates: STANDARD_PLATES.kg });
  assert.ok(huge.achievedWeight <= 2000, 'Plate calculator must clamp extreme target weights');
  assert.ok(huge.perSide.length <= 50, 'Plate array must stay bounded');

  const empty = calculatePlates(15, { barWeight: 20 });
  assert.equal(empty.sideWeight, 0);

  const dbWarmup = generateWarmupSets(20, { workingReps: 10, unit: 'kg', barWeight: 0, intensity: 'standard' });
  assert.ok(dbWarmup.length >= 1 && dbWarmup.every((s) => s.weight < 20));
});

test('shareable workout summary formats exercises, volume, and PRs cleanly', () => {
  const lookup = buildExerciseLookup();
  const txt = buildWorkoutSummaryText(
    {
      name: 'Upper Power',
      startedAt: Date.now(),
      durationSeconds: 2700,
      exercises: [
        {
          exerciseId: 'barbell-bench-press',
          sets: [{ type: 'normal', weight: 80, reps: 8, rpe: 8.5, completed: true }],
        },
      ],
    },
    lookup,
    [{ exerciseName: 'Barbell Bench Press', label: 'Weight PR' }],
    'kg'
  );
  assert.ok(txt.includes('Upper Power'));
  assert.ok(txt.includes('Barbell Bench Press'));
  assert.ok(txt.includes('80 kg × 8 @ RPE 8.5'));
  assert.ok(txt.includes('Weight PR'));
});

test('backup sanitization strips invalid set types and crafted supersetGroup values', () => {
  const crafted = JSON.stringify({
    app: 'IronGuide',
    schemaVersion: 1,
    data: {
      workouts: [
        {
          id: 'w-sec',
          name: 'Crafted',
          startedAt: Date.now(),
          exercises: [
            {
              exerciseId: 'push-up',
              supersetGroup: '" onclick="alert(1)',
              sets: [{ type: 'evil" onmouseover="x()', reps: 10, completed: true }],
            },
          ],
        },
      ],
    },
  });
  const res = validateBackupJson(crafted);
  assert.equal(res.valid, true);
  const ex = res.payload.workouts[0].exercises[0];
  assert.equal(ex.supersetGroup, null);
  assert.equal(ex.sets[0].type, 'normal');
  assert.ok(ex.sets[0].id.startsWith('imp-w-sec-'));
});

console.log(`ALL ${passed} UNIT TESTS PASSED!`);
