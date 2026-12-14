/**
 * Backup Export (JSON + CSV) and Validated Import (Merge / Replace).
 */

import { kgToDisplay, kmToDisplay, weightLabel, distanceLabel, toDateKey, formatDurationHuman, formatVolume } from './units.js';
import { getWorkoutStats, formatSetCompact } from './analytics.js';

export const BACKUP_SCHEMA_VERSION = 1;

export function buildBackupPayload({ workouts, routines, customExercises, measurements, settings, exercisePrefs }) {
  return {
    app: 'IronGuide',
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      workouts: workouts || [],
      routines: routines || [],
      customExercises: customExercises || [],
      measurements: measurements || [],
      meta: {
        settings: settings || {},
        exercisePrefs: exercisePrefs || {},
        onboardingComplete: true,
      },
    },
  };
}

export function validateBackupJson(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { valid: false, error: 'The selected file is not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { valid: false, error: 'Invalid backup structure.' };
  }

  if (parsed.schemaVersion !== undefined && Number(parsed.schemaVersion) > BACKUP_SCHEMA_VERSION) {
    return {
      valid: false,
      error: `This backup was created by a newer version of IronGuide (schema v${parsed.schemaVersion}). Please update the app first.`,
    };
  }

  const data = parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data) ? parsed.data : parsed;
  const workouts = Array.isArray(data.workouts) ? data.workouts : [];
  const routines = Array.isArray(data.routines) ? data.routines : [];
  const customExercises = Array.isArray(data.customExercises) ? data.customExercises : [];
  const measurements = Array.isArray(data.measurements) ? data.measurements : [];
  const rawMeta = data.meta && typeof data.meta === 'object' && !Array.isArray(data.meta) ? data.meta : {};

  const validSetTypes = new Set(['normal', 'warmup', 'dropset', 'failure']);
  const validSupersets = new Set(['A', 'B', 'C']);

  // Sanitize & verify record integrity to prevent malformed payloads from crashing the app
  const validWorkouts = workouts
    .filter((w) => w && typeof w.id === 'string' && w.id.trim().length > 0 && Array.isArray(w.exercises))
    .map((w) => ({
      ...w,
      name: typeof w.name === 'string' && w.name.trim() ? w.name : 'Workout',
      startedAt: Number.isFinite(Number(w.startedAt)) ? Number(w.startedAt) : Date.now(),
      exercises: w.exercises
        .filter((ex) => ex && typeof ex.exerciseId === 'string')
        .map((ex, eIdx) => ({
          ...ex,
          supersetGroup: validSupersets.has(ex.supersetGroup) ? ex.supersetGroup : null,
          sets: Array.isArray(ex.sets)
            ? ex.sets.map((s, sIdx) => ({
                ...s,
                id: typeof s?.id === 'string' && s.id.trim() ? s.id : `imp-${w.id}-${eIdx}-${sIdx}`,
                type: validSetTypes.has(s?.type) ? s.type : 'normal',
              }))
            : [],
        })),
    }));

  const validRoutines = routines
    .filter((r) => r && typeof r.id === 'string' && r.id.trim().length > 0 && typeof r.name === 'string' && r.name.trim().length > 0)
    .map((r) => ({
      ...r,
      exercises: Array.isArray(r.exercises) ? r.exercises : [],
      updatedAt: Number.isFinite(Number(r.updatedAt)) ? Number(r.updatedAt) : Date.now(),
    }));

  const validCustom = customExercises
    .filter((e) => e && typeof e.id === 'string' && e.id.trim().length > 0 && typeof e.name === 'string' && e.name.trim().length > 0)
    .map((e) => ({
      ...e,
      primaryMuscles: Array.isArray(e.primaryMuscles) && e.primaryMuscles.length > 0 ? e.primaryMuscles : ['full_body'],
      secondaryMuscles: Array.isArray(e.secondaryMuscles) ? e.secondaryMuscles : [],
      steps: Array.isArray(e.steps) ? e.steps : [],
      commonMistakes: Array.isArray(e.commonMistakes) ? e.commonMistakes : [],
      safetyTips: Array.isArray(e.safetyTips) ? e.safetyTips : [],
      alternatives: Array.isArray(e.alternatives) ? e.alternatives : [],
      isCustom: true,
    }));

  const validMeasurements = measurements
    .filter((m) => m && typeof m.id === 'string' && m.id.trim().length > 0 && Number.isFinite(Number(m.date)))
    .map((m) => ({ ...m, date: Number(m.date) }));

  const meta = {};
  if (rawMeta.settings && typeof rawMeta.settings === 'object' && !Array.isArray(rawMeta.settings)) {
    meta.settings = rawMeta.settings;
  }
  if (rawMeta.exercisePrefs && typeof rawMeta.exercisePrefs === 'object' && !Array.isArray(rawMeta.exercisePrefs)) {
    meta.exercisePrefs = rawMeta.exercisePrefs;
  }
  if (typeof rawMeta.onboardingComplete === 'boolean') {
    meta.onboardingComplete = rawMeta.onboardingComplete;
  }

  if (
    parsed.app !== 'IronGuide' &&
    validWorkouts.length === 0 &&
    validRoutines.length === 0 &&
    validCustom.length === 0 &&
    validMeasurements.length === 0
  ) {
    return { valid: false, error: 'This JSON file does not appear to contain IronGuide backup data.' };
  }

  return {
    valid: true,
    summary: {
      exportedAt: parsed.exportedAt || null,
      workouts: validWorkouts.length,
      routines: validRoutines.length,
      customExercises: validCustom.length,
      measurements: validMeasurements.length,
    },
    payload: {
      workouts: validWorkouts,
      routines: validRoutines,
      customExercises: validCustom,
      measurements: validMeasurements,
      meta,
    },
  };
}

export function buildWorkoutsCSV(workouts, exerciseLookup, unit = 'kg') {
  const headers = [
    'Date',
    'Workout Name',
    'Duration (min)',
    'Exercise',
    'Set Order',
    'Set Type',
    `Weight (${weightLabel(unit)})`,
    'Reps',
    `Distance (${distanceLabel(unit)})`,
    'Duration (sec)',
    'RPE',
    'Completed',
    'Exercise Note',
    'Workout Note',
  ];

  const rows = [headers];
  const sorted = [...workouts].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));

  for (const w of sorted) {
    const d = new Date(w.startedAt || Date.now());
    const dateStr = `${toDateKey(d.getTime())} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const durMin = Math.round((w.durationSeconds || 0) / 60);
    for (const ex of w.exercises || []) {
      const exMeta = exerciseLookup.get(ex.exerciseId);
      const exName = exMeta?.name || ex.name || ex.exerciseId;
      (ex.sets || []).forEach((s, idx) => {
        rows.push([
          dateStr,
          w.name || 'Workout',
          durMin,
          exName,
          idx + 1,
          s.type || 'normal',
          s.weight !== null && s.weight !== undefined && s.weight !== '' ? kgToDisplay(s.weight, unit) : '',
          s.reps ?? '',
          s.distance !== null && s.distance !== undefined && s.distance !== '' ? kmToDisplay(s.distance, unit) : '',
          s.duration ?? '',
          s.rpe ?? '',
          s.completed ? 'Yes' : 'No',
          ex.note || '',
          w.note || '',
        ]);
      });
    }
  }

  return rows.map((row) => row.map(csvEscape).join(',')).join('\r\n');
}

function csvEscape(val) {
  const str = String(val ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function triggerFileDownload(content, filename, mimeType = 'application/json') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 500);
}

/**
 * Formats a clean, shareable plain-text workout summary (Strong/Hevy style)
 * ready to copy to clipboard for WhatsApp, Telegram, or training notes.
 */
export function buildWorkoutSummaryText(workout, exerciseLookup, prs = [], unit = 'kg') {
  const stats = workout.stats || getWorkoutStats(workout);
  const dateStr = toDateKey(workout.startedAt || Date.now());
  const lines = [
    `🏋️ ${workout.name || 'Workout'} (${dateStr})`,
    `⏱ ${formatDurationHuman(stats.durationSeconds)} · 📊 ${formatVolume(stats.totalVolume, unit)} · ✅ ${stats.completedSets} sets`,
  ];

  if (prs.length > 0) {
    lines.push(`🏆 ${prs.length} PR${prs.length > 1 ? 's' : ''}: ${prs.map((p) => `${p.exerciseName} (${p.label})`).join(', ')}`);
  }

  lines.push('');
  for (const ex of workout.exercises || []) {
    const meta = exerciseLookup?.get(ex.exerciseId);
    const name = meta?.name || ex.name || ex.exerciseId;
    const trackingType = meta?.trackingType || ex.trackingType || 'weight_reps';
    const doneSets = (ex.sets || []).filter((s) => s.completed);
    if (doneSets.length === 0) continue;
    lines.push(`• ${name}`);
    doneSets.forEach((s, i) => {
      const prefix = s.type === 'warmup' ? 'W' : s.type === 'dropset' ? 'D' : s.type === 'failure' ? 'F' : `${i + 1}`;
      const rpeStr = s.rpe ? ` @ RPE ${s.rpe}` : '';
      lines.push(`   ${prefix}. ${formatSetCompact(s, trackingType, unit)}${rpeStr}`);
    });
  }

  if (workout.note) {
    lines.push('', `📝 ${workout.note}`);
  }
  lines.push('', 'Tracked with IronGuide');
  return lines.join('\n');
}
