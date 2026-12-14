/**
 * Pure calculation engines for Barbell Plate Calculator and Warm-up Set Generator.
 */

import { roundTo } from './units.js';

export const STANDARD_PLATES = {
  kg: [25, 20, 15, 10, 5, 2.5, 1.25],
  lb: [45, 35, 25, 10, 5, 2.5],
};

export const PLATE_COLORS = {
  // IPF-inspired standard competition plate colors (kg & lb)
  25: '#ef4444',
  45: '#3b82f6',
  20: '#3b82f6',
  35: '#eab308',
  15: '#eab308',
  10: '#22c55e',
  5: '#f8fafc',
  2.5: '#dc2626',
  1.25: '#94a3b8',
};

export const BAR_PRESETS = {
  kg: [
    { label: 'Olympic Bar (20 kg)', weight: 20 },
    { label: 'Women’s Bar (15 kg)', weight: 15 },
    { label: 'EZ / Curl Bar (10 kg)', weight: 10 },
    { label: 'No Bar / Sled (0 kg)', weight: 0 },
  ],
  lb: [
    { label: 'Olympic Bar (45 lb)', weight: 45 },
    { label: 'Women’s Bar (35 lb)', weight: 35 },
    { label: 'EZ / Curl Bar (25 lb)', weight: 25 },
    { label: 'No Bar / Sled (0 lb)', weight: 0 },
  ],
};

/**
 * Calculates optimal plates per side for a target weight in display units (kg or lb).
 */
export function calculatePlates(targetWeight, { barWeight = 20, availablePlates = STANDARD_PLATES.kg } = {}) {
  const target = Math.min(2000, Math.max(0, Number(targetWeight) || 0));
  const bar = Math.min(200, Math.max(0, Number(barWeight) || 0));

  if (target <= bar) {
    return {
      targetWeight: target,
      barWeight: bar,
      perSide: [],
      sideWeight: 0,
      achievedWeight: bar,
      remainder: roundTo(target - bar, 2),
      note: target < bar ? 'Target weight is less than the empty bar.' : 'Empty bar — no plates needed.',
    };
  }

  const platesSorted = [...availablePlates].filter((p) => p > 0).sort((a, b) => b - a);
  let remainingPerSide = (target - bar) / 2;
  const perSide = [];

  for (const plate of platesSorted) {
    // Small epsilon to handle floating point division cleanly
    const count = Math.floor((remainingPerSide + 1e-6) / plate);
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        perSide.push(plate);
      }
      remainingPerSide = Math.max(0, remainingPerSide - count * plate);
    }
  }

  const sideSum = perSide.reduce((s, p) => s + p, 0);
  const achievedWeight = roundTo(bar + sideSum * 2, 2);
  const remainder = roundTo(target - achievedWeight, 2);

  return {
    targetWeight: target,
    barWeight: bar,
    perSide,
    sideWeight: roundTo(sideSum, 2),
    achievedWeight,
    remainder,
    note: Math.abs(remainder) > 0.01 ? `Closest loadable weight (${remainder > 0 ? '-' : '+'}${Math.abs(remainder)} difference).` : 'Exact match!',
  };
}

/**
 * Generates a progressive warm-up set ramp leading up to a working weight.
 * All inputs and outputs are in display units (kg or lb), rounded to plate increments.
 */
export function generateWarmupSets(workingWeight, { workingReps = 8, unit = 'kg', barWeight = null, intensity = 'standard' } = {}) {
  const target = Math.min(2000, Math.max(0, Number(workingWeight) || 0));
  const increment = unit === 'lb' ? 5 : 2.5;
  const minBar = barWeight !== null ? Math.max(0, Number(barWeight) || 0) : unit === 'lb' ? 45 : 20;

  if (target <= 0) return [];

  const roundToInc = (val) => Math.max(increment, Math.round(val / increment) * increment);

  // Light working weights or non-barbell exercises (dumbbells / cables / machines where minBar === 0)
  if (minBar === 0 || target <= minBar * 1.15) {
    const pcts =
      intensity === 'heavy'
        ? [
            { pct: 0.45, reps: 10, rest: 45, label: 'Light groove warm-up' },
            { pct: 0.65, reps: 6, rest: 60, label: 'Controlled rhythm' },
            { pct: 0.82, reps: 3, rest: 75, label: 'Prime working weight' },
          ]
        : [
            { pct: 0.5, reps: Math.min(12, Math.max(8, workingReps)), rest: 45, label: 'Light groove warm-up' },
            { pct: 0.75, reps: Math.min(8, Math.max(4, Math.round(workingReps * 0.6))), rest: 60, label: 'Feel the weight' },
          ];
    const lightSets = [];
    let prevW = -1;
    for (const step of pcts) {
      const w = roundToInc(target * step.pct);
      if (w >= target || w === prevW) continue;
      prevW = w;
      lightSets.push({
        weight: w,
        reps: step.reps,
        percent: Math.round((w / target) * 100),
        restSeconds: step.rest,
        label: step.label,
      });
    }
    return lightSets;
  }

  const scheme =
    intensity === 'heavy'
      ? [
          { pct: 0, reps: 10, rest: 45, label: 'Empty bar — mobilize joints', useBar: true },
          { pct: 0.5, reps: 6, rest: 60, label: '50% — dial in bar path' },
          { pct: 0.7, reps: 4, rest: 75, label: '70% — crisp, fast reps' },
          { pct: 0.85, reps: 2, rest: 90, label: '85% — prime nervous system' },
          { pct: 0.92, reps: 1, rest: 120, label: '92% — single potentiation rep' },
        ]
      : intensity === 'quick'
      ? [
          { pct: 0.5, reps: 8, rest: 45, label: '50% — wake up target muscles' },
          { pct: 0.75, reps: 4, rest: 60, label: '75% — bridge to working set' },
        ]
      : [
          { pct: 0, reps: 10, rest: 45, label: 'Empty bar — smooth range of motion', useBar: true },
          { pct: 0.55, reps: 6, rest: 60, label: '55% — build rhythm' },
          { pct: 0.75, reps: 4, rest: 75, label: '75% — controlled strength prep' },
          { pct: 0.88, reps: 2, rest: 90, label: '88% — feel heavy weight without fatigue' },
        ];

  const sets = [];
  let lastWeight = -1;

  for (const step of scheme) {
    const rawW = step.useBar ? minBar : Math.max(minBar, roundToInc(target * step.pct));
    if (rawW >= target) continue;
    if (rawW === lastWeight) continue;
    lastWeight = rawW;
    sets.push({
      weight: rawW,
      reps: step.reps,
      percent: Math.round((rawW / target) * 100),
      restSeconds: step.rest,
      label: step.label,
    });
  }

  return sets;
}

/**
 * Computes Estimated 1RM (Epley) and a clean training load percentage table (100% down to 65%).
 */
export function calculateRepMaxTable(weight, reps, unit = 'kg') {
  const w = Number(weight) || 0;
  const r = Math.max(1, Math.min(20, Math.round(Number(reps) || 1)));
  if (w <= 0) return null;

  const epley = r === 1 ? w : w * (1 + r / 30);
  const brzycki = r === 1 ? w : r < 37 ? w * (36 / (37 - r)) : epley;
  const est1RM = roundTo(r <= 10 ? (epley + brzycki) / 2 : epley, 1);
  const inc = unit === 'lb' ? 2.5 : 1.25;
  const snap = (v) => roundTo(Math.round(v / inc) * inc, 2);

  const zones = [
    { pct: 100, estReps: '1', zone: 'Max Strength' },
    { pct: 95, estReps: '2', zone: 'Peak Strength' },
    { pct: 90, estReps: '3–4', zone: 'Heavy Strength' },
    { pct: 85, estReps: '5–6', zone: 'Strength' },
    { pct: 80, estReps: '7–8', zone: 'Strength / Hypertrophy' },
    { pct: 75, estReps: '9–10', zone: 'Hypertrophy' },
    { pct: 70, estReps: '11–12', zone: 'Hypertrophy' },
    { pct: 65, estReps: '14–16', zone: 'Muscular Endurance' },
  ].map((row) => ({
    ...row,
    weight: snap((est1RM * row.pct) / 100),
  }));

  return { est1RM, zones };
}
