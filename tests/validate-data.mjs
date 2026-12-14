import assert from 'node:assert/strict';
import { BUILTIN_EXERCISES } from '../src/data/exercises/index.js';
import { CURATED_PLANS } from '../src/data/plans.js';
import { CATEGORY_MAP, MUSCLE_MAP, DIFFICULTY_MAP, TRACKING_TYPE_MAP } from '../src/data/taxonomy.js';

const errors = [];
const idSet = new Set();
const nameSet = new Set();

console.log(`Validating ${BUILTIN_EXERCISES.length} built-in exercises...`);
assert.ok(BUILTIN_EXERCISES.length >= 300, `Expected >= 300 exercises, got ${BUILTIN_EXERCISES.length}`);

for (const ex of BUILTIN_EXERCISES) {
  const tag = ex?.id || ex?.name || '<unknown>';
  if (!ex.id || !/^[a-z0-9-]+$/.test(ex.id)) errors.push(`${tag}: invalid kebab-case id`);
  if (idSet.has(ex.id)) errors.push(`${tag}: duplicate id across modules`);
  idSet.add(ex.id);

  const normName = (ex.name || '').trim().toLowerCase();
  if (!normName) errors.push(`${tag}: missing name`);
  if (nameSet.has(normName)) errors.push(`${tag}: duplicate name "${ex.name}"`);
  nameSet.add(normName);

  if (!CATEGORY_MAP[ex.category]) errors.push(`${tag}: invalid category "${ex.category}"`);
  if (!ex.equipment || typeof ex.equipment !== 'string') errors.push(`${tag}: missing equipment`);
  if (!DIFFICULTY_MAP[ex.difficulty]) errors.push(`${tag}: invalid difficulty "${ex.difficulty}"`);
  if (!TRACKING_TYPE_MAP[ex.trackingType]) errors.push(`${tag}: invalid trackingType "${ex.trackingType}"`);
  if (!Number.isInteger(ex.defaultRestSeconds) || ex.defaultRestSeconds < 15 || ex.defaultRestSeconds > 300) {
    errors.push(`${tag}: invalid defaultRestSeconds ${ex.defaultRestSeconds}`);
  }

  if (!Array.isArray(ex.primaryMuscles) || ex.primaryMuscles.length === 0) {
    errors.push(`${tag}: missing primaryMuscles`);
  } else {
    for (const m of ex.primaryMuscles) {
      if (!MUSCLE_MAP[m]) errors.push(`${tag}: unknown primaryMuscle "${m}"`);
    }
  }
  if (!Array.isArray(ex.secondaryMuscles)) {
    errors.push(`${tag}: secondaryMuscles must be array`);
  } else {
    for (const m of ex.secondaryMuscles) {
      if (!MUSCLE_MAP[m]) errors.push(`${tag}: unknown secondaryMuscle "${m}"`);
      if (ex.primaryMuscles?.includes(m)) errors.push(`${tag}: muscle "${m}" in both primary and secondary`);
    }
  }

  if (!Array.isArray(ex.steps) || ex.steps.length < 3) errors.push(`${tag}: needs >= 3 steps`);
  if (!Array.isArray(ex.commonMistakes) || ex.commonMistakes.length < 2) errors.push(`${tag}: needs >= 2 commonMistakes`);
  if (!Array.isArray(ex.safetyTips) || ex.safetyTips.length < 2) errors.push(`${tag}: needs >= 2 safetyTips`);
  if (!ex.beginnerTip || ex.beginnerTip.trim().length < 10) errors.push(`${tag}: missing beginnerTip`);
}

// Validate all alternatives cross-references
for (const ex of BUILTIN_EXERCISES) {
  if (!Array.isArray(ex.alternatives) || ex.alternatives.length < 1) {
    errors.push(`${ex.id}: missing alternatives`);
    continue;
  }
  for (const altId of ex.alternatives) {
    if (altId === ex.id) errors.push(`${ex.id}: self-referencing alternative`);
    if (!idSet.has(altId)) errors.push(`${ex.id}: unresolved alternative "${altId}"`);
  }
}

// Validate all curated plans reference real exercise IDs
for (const plan of CURATED_PLANS) {
  for (const wk of plan.workouts) {
    for (const item of wk.exercises) {
      if (!idSet.has(item.exerciseId)) {
        errors.push(`Plan ${plan.id}/${wk.id}: unresolved exerciseId "${item.exerciseId}"`);
      }
    }
  }
}

const byCategory = {};
for (const ex of BUILTIN_EXERCISES) {
  byCategory[ex.category] = (byCategory[ex.category] || 0) + 1;
}

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} errors:`);
  for (const err of errors.slice(0, 30)) console.error(' -', err);
  process.exit(1);
}

console.log('Category counts:', byCategory);
console.log(`ALL CHECKS PASSED: ${BUILTIN_EXERCISES.length} valid unique exercises, ${CURATED_PLANS.length} curated plans.`);
