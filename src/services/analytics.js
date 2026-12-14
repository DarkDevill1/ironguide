/**
 * Analytics, Personal Record (PR) engine, previous set lookup,
 * streak computation, progression time series, Muscle Recovery, and Weekly Summary.
 */

import {
  roundTo,
  toDateKey,
  formatWeight,
  formatDuration,
  formatDistance,
  formatShortDistance,
} from './units.js';

/**
 * Epley Estimated 1RM formula.
 * Reliable for 1–12 reps; capped gracefully for high reps to prevent distorted spikes.
 */
export function estimate1RM(weightKg, reps) {
  const w = Number(weightKg);
  const r = Number(reps);
  if (!w || w <= 0 || !r || r <= 0) return 0;
  if (r === 1) return roundTo(w, 2);
  const effectiveReps = Math.min(r, 15);
  return roundTo(w * (1 + effectiveReps / 30), 2);
}

/**
 * Computes set volume (weight * reps) for completed non-warmup sets.
 */
export function getSetVolume(set) {
  if (!set || !set.completed) return 0;
  const w = Number(set.weight) || 0;
  const r = Number(set.reps) || 0;
  if (w > 0 && r > 0) return w * r;
  return 0;
}

export function getWorkoutStats(workout) {
  let totalVolume = 0;
  let completedSets = 0;
  let totalReps = 0;
  let totalDistance = 0;
  let totalCardioSeconds = 0;

  for (const ex of workout.exercises || []) {
    for (const s of ex.sets || []) {
      if (!s.completed) continue;
      completedSets += 1;
      if (s.type !== 'warmup') {
        totalVolume += getSetVolume(s);
      }
      totalReps += Number(s.reps) || 0;
      totalDistance += Number(s.distance) || 0;
      totalCardioSeconds += Number(s.duration) || 0;
    }
  }

  const durationSec =
    workout.durationSeconds ??
    (workout.endedAt && workout.startedAt
      ? Math.max(0, Math.round((workout.endedAt - workout.startedAt) / 1000))
      : 0);

  return {
    totalVolume: roundTo(totalVolume, 1),
    completedSets,
    totalReps,
    totalDistance: roundTo(totalDistance, 2),
    totalCardioSeconds,
    durationSeconds: durationSec,
    exerciseCount: (workout.exercises || []).length,
  };
}

/**
 * Returns the most recent completed session's sets for a given exerciseId,
 * merging all entries of that exercise if it appeared more than once in that workout.
 */
export function getPreviousExercisePerformance(workouts, exerciseId, excludeWorkoutId = null) {
  const sorted = [...workouts].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
  for (const w of sorted) {
    if (excludeWorkoutId && w.id === excludeWorkoutId) continue;
    const matches = (w.exercises || []).filter((ex) => ex.exerciseId === exerciseId);
    if (matches.length > 0) {
      const completed = matches.flatMap((m) => (m.sets || []).filter((s) => s.completed));
      if (completed.length > 0) {
        return {
          workoutId: w.id,
          startedAt: w.startedAt,
          note: matches.find((m) => m.note)?.note || '',
          sets: completed,
        };
      }
    }
  }
  return null;
}

/**
 * Formats a compact "Previous" label for a set row (e.g. "60 kg × 10", "1:30", "30 m").
 */
export function formatSetCompact(set, trackingType = 'weight_reps', unit = 'kg') {
  if (!set) return '—';
  const hasW = set.weight !== null && set.weight !== undefined && set.weight !== '' && Number(set.weight) > 0;
  const hasR = set.reps !== null && set.reps !== undefined && set.reps !== '' && Number(set.reps) > 0;
  const hasD = set.distance !== null && set.distance !== undefined && set.distance !== '' && Number(set.distance) > 0;
  const hasT = set.duration !== null && set.duration !== undefined && set.duration !== '' && Number(set.duration) > 0;

  switch (trackingType) {
    case 'time':
      return hasT ? formatDuration(set.duration) : '—';
    case 'distance_time':
      if (hasD && hasT) return `${formatDistance(set.distance, unit)} · ${formatDuration(set.duration)}`;
      if (hasD) return formatDistance(set.distance, unit);
      if (hasT) return formatDuration(set.duration);
      return '—';
    case 'weight_distance':
      if (hasW && hasD) return `${formatWeight(set.weight, unit)} · ${formatShortDistance(set.distance, unit)}`;
      if (hasD) return formatShortDistance(set.distance, unit);
      if (hasW) return formatWeight(set.weight, unit);
      return '—';
    case 'reps_only':
      return hasR ? `${set.reps} reps` : '—';
    case 'bodyweight_reps':
      if (hasW && hasR) return `+${formatWeight(set.weight, unit)} × ${set.reps}`;
      if (hasR) return `BW × ${set.reps}`;
      return '—';
    case 'assisted_bodyweight':
      if (hasW && hasR) return `-${formatWeight(set.weight, unit)} × ${set.reps}`;
      if (hasR) return `BW × ${set.reps}`;
      return '—';
    default:
      if (hasW && hasR) return `${formatWeight(set.weight, unit)} × ${set.reps}`;
      if (hasR) return `${set.reps} reps`;
      if (hasW) return formatWeight(set.weight, unit);
      return '—';
  }
}

function createEmptyPRRecord(exerciseId) {
  return {
    exerciseId,
    maxWeight: null,
    minAssistance: null,
    max1RM: null,
    maxSetVolume: null,
    maxReps: null,
    maxDuration: null,
    maxDistance: null,
    bestSessionVolume: null,
    totalSessions: 0,
  };
}

function applyWorkoutToPRMap(prs, w, exerciseLookup = null) {
  const date = w.startedAt || Date.now();
  // Group entries by exerciseId within the same workout so duplicate cards don't double-count sessions
  const byEx = new Map();
  for (const ex of w.exercises || []) {
    if (!byEx.has(ex.exerciseId)) byEx.set(ex.exerciseId, []);
    byEx.get(ex.exerciseId).push(ex);
  }

  for (const [id, entries] of byEx.entries()) {
    if (!prs.has(id)) prs.set(id, createEmptyPRRecord(id));
    const rec = prs.get(id);
    const meta = exerciseLookup?.get(id);
    const trackingType = meta?.trackingType || entries[0]?.trackingType || 'weight_reps';
    const isAssisted = trackingType === 'assisted_bodyweight';

    let sessionVol = 0;
    let hadWorkingSet = false;

    for (const ex of entries) {
      for (const s of ex.sets || []) {
        if (!s.completed || s.type === 'warmup') continue;
        hadWorkingSet = true;

        const weight = Number(s.weight) || 0;
        const reps = Number(s.reps) || 0;
        const duration = Number(s.duration) || 0;
        const distance = Number(s.distance) || 0;

        if (isAssisted) {
          if (weight > 0 && reps > 0) {
            if (!rec.minAssistance || weight < rec.minAssistance.value) {
              rec.minAssistance = { value: weight, reps, date, workoutId: w.id };
            }
          }
          if (reps > 0 && (!rec.maxReps || reps > rec.maxReps.value)) {
            rec.maxReps = { value: reps, weight, date, workoutId: w.id };
          }
        } else {
          if (weight > 0) {
            if (!rec.maxWeight || weight > rec.maxWeight.value) {
              rec.maxWeight = { value: weight, reps, date, workoutId: w.id };
            }
          }
          if (weight > 0 && reps > 0) {
            const e1rm = estimate1RM(weight, reps);
            if (!rec.max1RM || e1rm > rec.max1RM.value) {
              rec.max1RM = { value: e1rm, weight, reps, date, workoutId: w.id };
            }
            const setVol = roundTo(weight * reps, 1);
            sessionVol += setVol;
            if (!rec.maxSetVolume || setVol > rec.maxSetVolume.value) {
              rec.maxSetVolume = { value: setVol, weight, reps, date, workoutId: w.id };
            }
          }
          if (reps > 0) {
            if (!rec.maxReps || reps > rec.maxReps.value) {
              rec.maxReps = { value: reps, weight, date, workoutId: w.id };
            }
          }
        }

        if (duration > 0) {
          if (!rec.maxDuration || duration > rec.maxDuration.value) {
            rec.maxDuration = { value: duration, distance, date, workoutId: w.id };
          }
        }
        if (distance > 0) {
          if (!rec.maxDistance || distance > rec.maxDistance.value) {
            rec.maxDistance = { value: distance, duration, date, workoutId: w.id };
          }
        }
      }
    }

    if (hadWorkingSet) {
      rec.totalSessions += 1;
      if (!isAssisted && sessionVol > 0 && (!rec.bestSessionVolume || sessionVol > rec.bestSessionVolume.value)) {
        rec.bestSessionVolume = { value: roundTo(sessionVol, 1), date, workoutId: w.id };
      }
    }
  }
}

/**
 * Computes all-time Personal Records per exercise across completed workouts.
 */
export function computeAllPersonalRecords(workouts, excludeWorkoutId = null, exerciseLookup = null) {
  const prs = new Map();
  const chronological = [...workouts]
    .filter((w) => !excludeWorkoutId || w.id !== excludeWorkoutId)
    .sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));

  for (const w of chronological) {
    applyWorkoutToPRMap(prs, w, exerciseLookup);
  }
  return prs;
}

/**
 * Checks whether a completed set beats historical PRs (and optional running in-workout bests).
 */
export function detectSetPRs(set, exerciseId, historicalPRMap, trackingType = 'weight_reps', runningBest = null) {
  if (!set || !set.completed || set.type === 'warmup') return [];
  const prev = historicalPRMap.get(exerciseId);
  if (!prev || prev.totalSessions === 0) return [];

  const badges = [];
  const weight = Number(set.weight) || 0;
  const reps = Number(set.reps) || 0;
  const duration = Number(set.duration) || 0;
  const distance = Number(set.distance) || 0;

  const beatMax = (val, histVal, runKey) => {
    if (val <= 0) return false;
    const floor = Math.max(histVal || 0, runningBest?.[runKey] || 0);
    return val > floor;
  };

  if (trackingType === 'assisted_bodyweight') {
    if (weight > 0 && reps > 0 && prev.minAssistance) {
      const currentMin = runningBest?.minAssistance !== undefined
        ? Math.min(prev.minAssistance.value, runningBest.minAssistance)
        : prev.minAssistance.value;
      if (weight < currentMin) {
        badges.push({ type: 'assistance', label: 'Least Assistance PR' });
      }
    }
  } else if (trackingType === 'weight_reps' || trackingType === 'bodyweight_reps') {
    if (weight > 0 && (prev.maxWeight || trackingType === 'bodyweight_reps')) {
      if (beatMax(weight, prev.maxWeight?.value, 'maxWeight')) {
        badges.push({ type: 'weight', label: 'Weight PR' });
      }
    }
    if (weight > 0 && reps > 0 && prev.max1RM) {
      const e1rm = estimate1RM(weight, reps);
      if (beatMax(e1rm, prev.max1RM.value, 'max1RM')) {
        badges.push({ type: '1rm', label: 'Est. 1RM PR' });
      }
    }
    if (weight > 0 && reps > 0 && prev.maxSetVolume) {
      const setVol = roundTo(weight * reps, 1);
      if (beatMax(setVol, prev.maxSetVolume.value, 'maxSetVolume')) {
        badges.push({ type: 'volume', label: 'Volume PR' });
      }
    }
    if (trackingType === 'bodyweight_reps' && weight === 0 && reps > 0 && prev.maxReps) {
      if (beatMax(reps, prev.maxReps.value, 'maxReps')) {
        badges.push({ type: 'reps', label: 'Reps PR' });
      }
    }
  } else if (trackingType === 'reps_only') {
    if (reps > 0 && prev.maxReps && beatMax(reps, prev.maxReps.value, 'maxReps')) {
      badges.push({ type: 'reps', label: 'Reps PR' });
    }
  } else if (trackingType === 'time') {
    if (duration > 0 && prev.maxDuration && beatMax(duration, prev.maxDuration.value, 'maxDuration')) {
      badges.push({ type: 'duration', label: 'Time PR' });
    }
  } else if (trackingType === 'distance_time') {
    if (distance > 0 && prev.maxDistance && beatMax(distance, prev.maxDistance.value, 'maxDistance')) {
      badges.push({ type: 'distance', label: 'Distance PR' });
    }
    if (duration > 0 && prev.maxDuration && beatMax(duration, prev.maxDuration.value, 'maxDuration')) {
      badges.push({ type: 'duration', label: 'Time PR' });
    }
  } else if (trackingType === 'weight_distance') {
    if (weight > 0 && prev.maxWeight && beatMax(weight, prev.maxWeight.value, 'maxWeight')) {
      badges.push({ type: 'weight', label: 'Weight PR' });
    }
    if (distance > 0 && prev.maxDistance && beatMax(distance, prev.maxDistance.value, 'maxDistance')) {
      badges.push({ type: 'distance', label: 'Distance PR' });
    }
  }

  return badges;
}

/**
 * Evaluates all sets in an active/current workout sequentially against historical PRs
 * AND earlier sets in the SAME workout so duplicate/lighter sets never earn bogus PR badges.
 * Returns Map<setId, Array<{type, label}>>.
 */
export function computeWorkoutSetPRBadges(workout, historicalPRMap, exerciseLookup) {
  const badgeMap = new Map();
  const runningByEx = new Map();

  for (const ex of workout.exercises || []) {
    const meta = exerciseLookup?.get(ex.exerciseId);
    const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
    if (!runningByEx.has(ex.exerciseId)) runningByEx.set(ex.exerciseId, {});
    const run = runningByEx.get(ex.exerciseId);

    for (const s of ex.sets || []) {
      if (!s.completed || s.type === 'warmup') continue;
      const badges = detectSetPRs(s, ex.exerciseId, historicalPRMap, trackingType, run);
      if (badges.length > 0 && s.id) {
        badgeMap.set(s.id, badges);
      }
      // Advance running bests for subsequent sets in the same workout
      const w = Number(s.weight) || 0;
      const r = Number(s.reps) || 0;
      const d = Number(s.distance) || 0;
      const t = Number(s.duration) || 0;
      if (trackingType === 'assisted_bodyweight') {
        if (w > 0 && r > 0) {
          run.minAssistance = run.minAssistance !== undefined ? Math.min(run.minAssistance, w) : w;
        }
      } else {
        if (w > 0) run.maxWeight = Math.max(run.maxWeight || 0, w);
        if (w > 0 && r > 0) {
          run.max1RM = Math.max(run.max1RM || 0, estimate1RM(w, r));
          run.maxSetVolume = Math.max(run.maxSetVolume || 0, roundTo(w * r, 1));
        }
        if (r > 0) run.maxReps = Math.max(run.maxReps || 0, r);
      }
      if (d > 0) run.maxDistance = Math.max(run.maxDistance || 0, d);
      if (t > 0) run.maxDuration = Math.max(run.maxDuration || 0, t);
    }
  }

  return badgeMap;
}

/**
 * O(N) single-pass PR computation across all workouts.
 * Returns Map<workoutId, Array<{ exerciseId, exerciseName, type, label }>>.
 */
export function computeAllWorkoutsPRMap(allWorkouts, exerciseLookup) {
  const chronological = [...allWorkouts].sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
  const runningPRs = new Map();
  const result = new Map();

  for (const w of chronological) {
    const achieved = [];
    const seenKeys = new Set();

    for (const ex of w.exercises || []) {
      const meta = exerciseLookup?.get(ex.exerciseId);
      const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
      for (const s of ex.sets || []) {
        const badges = detectSetPRs(s, ex.exerciseId, runningPRs, trackingType);
        for (const b of badges) {
          const dedupKey = `${ex.exerciseId}::${b.type}`;
          if (!seenKeys.has(dedupKey)) {
            seenKeys.add(dedupKey);
            achieved.push({
              exerciseId: ex.exerciseId,
              exerciseName: meta?.name || ex.name || ex.exerciseId,
              ...b,
            });
          }
        }
      }
    }

    result.set(w.id, achieved);
    applyWorkoutToPRMap(runningPRs, w, exerciseLookup);
  }

  return result;
}

/**
 * Counts PRs achieved in a specific workout compared to all prior workouts.
 */
export function countWorkoutPRs(workout, allWorkouts, exerciseLookup) {
  const prior = allWorkouts.filter((w) => w.id !== workout.id && (w.startedAt || 0) < (workout.startedAt || 0));
  const historicalPRs = computeAllPersonalRecords(prior, null, exerciseLookup);
  const achieved = [];
  const seenKeys = new Set();

  for (const ex of workout.exercises || []) {
    const meta = exerciseLookup?.get(ex.exerciseId);
    const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
    for (const s of ex.sets || []) {
      const badges = detectSetPRs(s, ex.exerciseId, historicalPRs, trackingType);
      for (const b of badges) {
        const dedupKey = `${ex.exerciseId}::${b.type}`;
        if (!seenKeys.has(dedupKey)) {
          seenKeys.add(dedupKey);
          achieved.push({
            exerciseId: ex.exerciseId,
            exerciseName: meta?.name || ex.name || ex.exerciseId,
            ...b,
          });
        }
      }
    }
  }
  return achieved;
}

/**
 * Builds progression chart points for a single exercise over time (merges duplicate cards in same workout).
 */
export function getExerciseProgression(workouts, exerciseId, metric = '1rm') {
  const chronological = [...workouts].sort((a, b) => (a.startedAt || 0) - (b.startedAt || 0));
  const points = [];

  for (const w of chronological) {
    const matches = (w.exercises || []).filter((e) => e.exerciseId === exerciseId);
    if (matches.length === 0) continue;
    const validSets = matches.flatMap((m) => (m.sets || []).filter((s) => s.completed && s.type !== 'warmup'));
    if (validSets.length === 0) continue;

    let value = 0;
    if (metric === '1rm') {
      value = Math.max(...validSets.map((s) => estimate1RM(s.weight, s.reps)));
    } else if (metric === 'maxWeight') {
      value = Math.max(...validSets.map((s) => Number(s.weight) || 0));
    } else if (metric === 'minAssistance') {
      const weights = validSets.map((s) => Number(s.weight) || 0).filter((v) => v > 0);
      value = weights.length ? Math.min(...weights) : 0;
    } else if (metric === 'volume') {
      value = roundTo(validSets.reduce((sum, s) => sum + getSetVolume(s), 0), 1);
    } else if (metric === 'maxReps') {
      value = Math.max(...validSets.map((s) => Number(s.reps) || 0));
    } else if (metric === 'duration') {
      value = Math.max(...validSets.map((s) => Number(s.duration) || 0));
    } else if (metric === 'distance') {
      value = roundTo(validSets.reduce((sum, s) => sum + (Number(s.distance) || 0), 0), 5);
    }

    if (value > 0) {
      points.push({
        date: w.startedAt,
        value,
        workoutId: w.id,
      });
    }
  }
  return points;
}

/**
 * Computes weekly workout count and volume for the last N weeks (Monday-start).
 */
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function getWeeklyTrend(workouts, numWeeks = 8) {
  const now = new Date();
  const monday = getStartOfWeek(now);
  const buckets = [];

  for (let i = numWeeks - 1; i >= 0; i--) {
    const start = new Date(monday);
    start.setDate(monday.getDate() - i * 7);
    const end = new Date(start);
    end.setDate(start.getDate() + 7);
    buckets.push({
      startTs: start.getTime(),
      endTs: end.getTime(),
      label: `${MONTHS_SHORT[start.getMonth()]} ${start.getDate()}`,
      workouts: 0,
      volume: 0,
      sets: 0,
    });
  }

  const minTs = buckets[0]?.startTs || 0;
  const maxTs = buckets[buckets.length - 1]?.endTs || Infinity;

  for (const w of workouts) {
    const ts = w.startedAt || 0;
    if (ts < minTs || ts >= maxTs) continue;
    const idx = Math.floor((ts - minTs) / (7 * 86400000));
    let bucket = buckets[idx];
    if (!bucket || ts < bucket.startTs || ts >= bucket.endTs) {
      bucket = buckets.find((b) => ts >= b.startTs && ts < b.endTs);
    }
    if (bucket) {
      const stats = w.stats || getWorkoutStats(w);
      bucket.workouts += 1;
      bucket.volume = roundTo(bucket.volume + stats.totalVolume, 1);
      bucket.sets += stats.completedSets;
    }
  }

  return buckets;
}

/**
 * Counts working sets per muscle over the past `days` days.
 */
export function getMuscleDistribution(workouts, exerciseLookup, days = 30, nowTs = Date.now()) {
  const cutoff = Number.isFinite(days) ? nowTs - days * 86400000 : -Infinity;
  const counts = new Map();

  for (const w of workouts) {
    if ((w.startedAt || 0) < cutoff) continue;
    for (const ex of w.exercises || []) {
      const workingSets = (ex.sets || []).filter((s) => s.completed && s.type !== 'warmup').length;
      if (workingSets === 0) continue;
      const meta = exerciseLookup.get(ex.exerciseId);
      const primaries = meta?.primaryMuscles || [];
      const secondaries = meta?.secondaryMuscles || [];
      for (const m of primaries) {
        counts.set(m, (counts.get(m) || 0) + workingSets);
      }
      for (const m of secondaries) {
        counts.set(m, (counts.get(m) || 0) + workingSets * 0.5);
      }
    }
  }

  return [...counts.entries()]
    .map(([muscleId, sets]) => ({ muscleId, sets: roundTo(sets, 1) }))
    .sort((a, b) => b.sets - a.sets);
}

/**
 * Muscle Recovery Engine:
 * Estimates current recovery percentage (0..100%) per major muscle group based on
 * workouts in the past 7 days, volume load, and physiological recovery windows (48–72h).
 */
export const RECOVERY_GROUPS = [
  { id: 'chest', label: 'Chest', muscles: ['chest'], baseHours: 54 },
  { id: 'back', label: 'Back & Lats', muscles: ['lats', 'upper_back', 'traps'], baseHours: 54 },
  { id: 'shoulders', label: 'Shoulders', muscles: ['front_delts', 'side_delts', 'rear_delts'], baseHours: 48 },
  { id: 'biceps', label: 'Biceps', muscles: ['biceps', 'forearms'], baseHours: 42 },
  { id: 'triceps', label: 'Triceps', muscles: ['triceps'], baseHours: 42 },
  { id: 'quads', label: 'Quads', muscles: ['quads', 'adductors'], baseHours: 66 },
  { id: 'hamstrings', label: 'Hamstrings', muscles: ['hamstrings'], baseHours: 66 },
  { id: 'glutes', label: 'Glutes', muscles: ['glutes', 'abductors'], baseHours: 60 },
  { id: 'calves', label: 'Calves', muscles: ['calves'], baseHours: 36 },
  { id: 'core', label: 'Core & Lower Back', muscles: ['abs', 'obliques', 'lower_back'], baseHours: 36 },
];

export function getMuscleRecovery(workouts, exerciseLookup, nowTs = Date.now()) {
  const cutoff = nowTs - 7 * 86400000;
  const recent = workouts.filter((w) => (w.startedAt || 0) >= cutoff && (w.startedAt || 0) <= nowTs);

  return RECOVERY_GROUPS.map((group) => {
    let remainingFatigue = 0;
    let lastTrainedAt = null;
    let setsLast7d = 0;

    for (const w of recent) {
      let workoutEffectiveSets = 0;
      for (const ex of w.exercises || []) {
        const workingSets = (ex.sets || []).filter((s) => s.completed && s.type !== 'warmup').length;
        if (workingSets === 0) continue;
        const meta = exerciseLookup.get(ex.exerciseId);
        if (!meta) continue;
        if (meta.category === 'stretching' || meta.category === 'cardio') continue;
        const hitsPrimary = (meta.primaryMuscles || []).some((m) => group.muscles.includes(m));
        const hitsSecondary = (meta.secondaryMuscles || []).some((m) => group.muscles.includes(m));
        const hitsFullBody = (meta.primaryMuscles || []).includes('full_body');
        if (hitsPrimary) workoutEffectiveSets += workingSets;
        else if (hitsSecondary) workoutEffectiveSets += workingSets * 0.45;
        else if (hitsFullBody) workoutEffectiveSets += workingSets * 0.35;
      }

      if (workoutEffectiveSets > 0) {
        setsLast7d += workoutEffectiveSets;
        const wTime = w.endedAt || w.startedAt || nowTs;
        if (!lastTrainedAt || wTime > lastTrainedAt) lastTrainedAt = wTime;
        const hoursAgo = Math.max(0, (nowTs - wTime) / 3600000);
        // Scale recovery window smoothly with volume so 1 light set doesn't look red/fatigued, while 4+ sets show real fatigue
        const volumeFactor = Math.min(1.35, Math.max(0.6, 0.5 + workoutEffectiveSets * 0.085));
        const recoveryWindow = group.baseHours * volumeFactor;
        const loadIntensity = Math.min(1, 0.14 + workoutEffectiveSets * 0.14);
        const fatigue = Math.max(0, 1 - hoursAgo / recoveryWindow) * loadIntensity;
        remainingFatigue = Math.min(1, remainingFatigue + fatigue);
      }
    }

    const recoveryPct = Math.round((1 - remainingFatigue) * 100);
    const status = recoveryPct >= 88 ? 'fresh' : recoveryPct >= 55 ? 'recovering' : 'fatigued';
    const hoursSince = lastTrainedAt ? Math.max(0, Math.round((nowTs - lastTrainedAt) / 3600000)) : null;

    return {
      ...group,
      recoveryPct,
      status,
      hoursSince,
      setsLast7d: roundTo(setsLast7d, 1),
    };
  });
}

/**
 * Weekly Summary comparing This Week vs Last Week (Monday-start).
 */
export function getWeeklySummary(workouts, exerciseLookup, weeklyGoal = 3, nowTs = Date.now()) {
  const thisMonDate = getStartOfWeek(new Date(nowTs));
  const thisMon = thisMonDate.getTime();
  const lastMonDate = new Date(thisMonDate);
  lastMonDate.setDate(lastMonDate.getDate() - 7);
  const lastMon = lastMonDate.getTime();

  const thisWeek = workouts.filter((w) => (w.startedAt || 0) >= thisMon);
  const lastWeek = workouts.filter((w) => (w.startedAt || 0) >= lastMon && (w.startedAt || 0) < thisMon);

  const agg = (list) => {
    let volume = 0;
    let sets = 0;
    let durationSeconds = 0;
    for (const w of list) {
      const s = w.stats || getWorkoutStats(w);
      volume += s.totalVolume;
      sets += s.completedSets;
      durationSeconds += s.durationSeconds;
    }
    return { count: list.length, volume: roundTo(volume, 1), sets, durationSeconds };
  };

  const cur = agg(thisWeek);
  const prev = agg(lastWeek);

  const pctDelta = (c, p) => {
    if (p === 0) return c > 0 ? 100 : 0;
    return Math.round(((c - p) / p) * 100);
  };

  const prMap = computeAllWorkoutsPRMap(workouts, exerciseLookup);
  const prsThisWeek = thisWeek.reduce((sum, w) => sum + (prMap.get(w.id)?.length || 0), 0);

  const muscleCounts = getMuscleDistribution(thisWeek, exerciseLookup, Infinity, nowTs);
  const topMuscleId = muscleCounts[0]?.muscleId || null;

  return {
    current: cur,
    previous: prev,
    volumeDeltaPct: pctDelta(cur.volume, prev.volume),
    setsDeltaPct: pctDelta(cur.sets, prev.sets),
    prsThisWeek,
    topMuscleId,
    goalMet: cur.count >= weeklyGoal,
    remainingForGoal: Math.max(0, weeklyGoal - cur.count),
  };
}

/**
 * Computes current weekly streak and workouts completed this week.
 */
export function getStreakInfo(workouts, weeklyGoal = 3) {
  const now = new Date();
  const thisWeekStart = getStartOfWeek(now).getTime();
  const thisWeekCount = workouts.filter((w) => (w.startedAt || 0) >= thisWeekStart).length;

  const weekSet = new Set(workouts.map((w) => toDateKey(getStartOfWeek(new Date(w.startedAt || 0)).getTime())));
  let weekStreak = 0;
  const cursor = getStartOfWeek(now);

  if (!weekSet.has(toDateKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 7);
  }
  while (weekSet.has(toDateKey(cursor.getTime()))) {
    weekStreak += 1;
    cursor.setDate(cursor.getDate() - 7);
  }

  return {
    thisWeekCount,
    weeklyGoal,
    weekStreak,
    totalWorkouts: workouts.length,
  };
}

export function getStartOfWeek(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay(); // 0=Sun, 1=Mon
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

/**
 * Double-Progression Smart Overload Coach:
 * Analyzes the user's previous session and target rep range (e.g. "8–12") to suggest
 * either adding weight (+2.5 kg / +5 lb) or adding +1 rep with clean form.
 */
export function getProgressiveOverloadCue(prevPerf, targetReps = '', trackingType = 'weight_reps', unit = 'kg') {
  if (!prevPerf || !Array.isArray(prevPerf.sets)) return null;
  if (trackingType !== 'weight_reps') return null;

  const working = prevPerf.sets.filter((s) => s.completed && s.type !== 'warmup' && Number(s.weight) > 0 && Number(s.reps) > 0);
  if (working.length === 0) return null;

  // Parse target rep range like "8-12", "8–12", "10"
  const rangeMatch = String(targetReps || '').match(/(\d+)\s*[–-]\s*(\d+)/);
  const singleMatch = !rangeMatch ? String(targetReps || '').match(/\b(\d+)\b/) : null;
  const maxTarget = rangeMatch ? Number(rangeMatch[2]) : singleMatch ? Number(singleMatch[1]) : 12;

  const topWeightKg = Math.max(...working.map((s) => Number(s.weight)));
  const minReps = Math.min(...working.map((s) => Number(s.reps)));
  const avgReps = Math.round(working.reduce((sum, s) => sum + Number(s.reps), 0) / working.length);

  const stepKg = unit === 'lb' ? 2.268 : topWeightKg >= 60 ? 2.5 : 2.5;
  const stepDisplay = unit === 'lb' ? 5 : 2.5;

  if (minReps >= maxTarget) {
    return {
      type: 'increase_weight',
      suggestedWeightKg: roundTo(topWeightKg + stepKg, 2),
      stepDisplay,
      lastWeightKg: topWeightKg,
      minReps,
      maxTarget,
    };
  }

  return {
    type: 'add_rep',
    targetNextReps: Math.min(maxTarget, avgReps + 1),
    lastWeightKg: topWeightKg,
    avgReps,
  };
}
