/**
 * Aggregates all built-in exercise modules (330+ exercises) and exposes fast
 * lookup, search, and filtering helpers merged seamlessly with custom exercises.
 */

import { CHEST_SHOULDERS_EXERCISES } from './chest_shoulders.js';
import { BACK_ARMS_EXERCISES } from './back_arms.js';
import { LEGS_GLUTES_EXERCISES } from './legs_glutes.js';
import { CORE_BODYWEIGHT_EXERCISES } from './core_bodyweight.js';
import { CARDIO_CONDITIONING_EXERCISES } from './cardio_conditioning.js';
import { STRETCHING_MOBILITY_EXERCISES } from './stretching_mobility.js';
import { MUSCLE_FILTER_GROUPS, MUSCLE_MAP, CATEGORY_MAP } from '../taxonomy.js';
import { EXERCISE_NAMES_AR } from './names_ar.js';

export const BUILTIN_EXERCISES = [
  ...CHEST_SHOULDERS_EXERCISES,
  ...BACK_ARMS_EXERCISES,
  ...LEGS_GLUTES_EXERCISES,
  ...CORE_BODYWEIGHT_EXERCISES,
  ...CARDIO_CONDITIONING_EXERCISES,
  ...STRETCHING_MOBILITY_EXERCISES,
];

export function buildExerciseLookup(customExercises = []) {
  const map = new Map();
  for (const ex of BUILTIN_EXERCISES) {
    map.set(ex.id, ex);
  }
  for (const ex of customExercises) {
    map.set(ex.id, { ...ex, isCustom: true });
  }
  return map;
}

export function getAllExercises(customExercises = []) {
  return [...customExercises.map((e) => ({ ...e, isCustom: true })), ...BUILTIN_EXERCISES];
}

export function filterExercises(
  exercises,
  {
    query = '',
    category = 'all',
    muscleGroup = 'all',
    difficulty = 'all',
    customOnly = false,
    favoritesOnly = false,
    favoriteIds = new Set(),
  } = {}
) {
  const q = query.trim().toLowerCase();
  const qTokens = q ? q.split(/\s+/).filter(Boolean) : [];
  const targetMuscles =
    muscleGroup !== 'all'
      ? MUSCLE_FILTER_GROUPS.find((g) => g.id === muscleGroup)?.muscles || [muscleGroup]
      : null;

  return exercises.filter((ex) => {
    if (customOnly && !ex.isCustom) return false;
    if (favoritesOnly && !favoriteIds.has(ex.id)) return false;
    if (category !== 'all' && ex.category !== category) return false;
    if (difficulty !== 'all' && ex.difficulty !== difficulty) return false;
    if (targetMuscles) {
      const allMuscles = [...(ex.primaryMuscles || []), ...(ex.secondaryMuscles || [])];
      if (!allMuscles.some((m) => targetMuscles.includes(m))) return false;
    }
    if (qTokens.length > 0) {
      const haystack = [
        ex.name,
        EXERCISE_NAMES_AR[ex.id] || '',
        ex.equipment,
        CATEGORY_MAP[ex.category]?.label || ex.category,
        ...(ex.primaryMuscles || []).map((m) => MUSCLE_MAP[m]?.label || m),
        ...(ex.secondaryMuscles || []).map((m) => MUSCLE_MAP[m]?.label || m),
      ]
        .join(' ')
        .toLowerCase();
      if (!qTokens.every((tok) => haystack.includes(tok))) return false;
    }
    return true;
  });
}
